import hashlib
import io
from pathlib import Path
import tarfile
import tempfile
import unittest
from unittest.mock import Mock

from install import install


class InstallTest(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.root = Path(work.name) / "barhaim"
        self.archive = Path(work.name) / "site.tar.gz"
        self.init_site(self.root)
        self.initial = self.root / "releases/init"
        self.current = self.root / "current"

    @staticmethod
    def init_site(root):
        initial = root / "releases/init"
        initial.mkdir(parents=True)
        (initial / "index.html").write_text("original")
        (root / "current").symlink_to(initial, target_is_directory=True)

    def pack(self, commit="a" * 40, tenant="barhaim", extra=None, link=None):
        origin = f"https://{tenant}.harav.fans/"
        files = {
            "index.html": (
                f'<link rel="canonical" href="{origin}">'
                f'<img src="/figures/{tenant}.webp">'
                '<script src="/_next/static/chunks/example.js"></script>'
            ),
            "icon.svg": "<svg/>",
            "404.html": "Not found",
            "robots.txt": f"Sitemap: {origin}sitemap.xml\n",
            "sitemap.xml": f"<urlset><url><loc>{origin}</loc></url></urlset>",
            "release.txt": commit + "\n",
            f"figures/{tenant}.webp": "portrait",
            "_next/static/chunks/example.js": f"// {commit}",
            **(extra or {}),
        }
        with tarfile.open(self.archive, "w:gz") as tar:
            for path, body in files.items():
                member = tarfile.TarInfo(path)
                data = body.encode()
                member.size = len(data)
                tar.addfile(member, io.BytesIO(data))
            if link:
                member = tarfile.TarInfo("_next/static/chunks/link.js")
                member.type = link
                member.linkname = "index.html"
                tar.addfile(member)
        return hashlib.sha256(self.archive.read_bytes()).hexdigest()

    def deploy(
        self, release="web-1234.1", commit="a" * 40, probe=lambda: True, **files
    ):
        digest = self.pack(commit, **files)
        install(self.root, "barhaim", release, commit, self.archive, digest, probe)

    def reject(self, digest):
        probe = Mock(return_value=True)
        with self.assertRaises(ValueError):
            install(
                self.root,
                "barhaim",
                "web-1234.1",
                "a" * 40,
                self.archive,
                digest,
                probe,
            )
        probe.assert_not_called()
        self.assertTrue(self.current.is_symlink())
        self.assertEqual(self.current.resolve(), self.initial)
        self.assertEqual((self.current / "index.html").read_text(), "original")

    def test_invalid_checksum_commit_and_tenant(self):
        self.pack()
        self.reject("0" * 64)
        self.reject(self.pack(commit="b" * 40))
        self.reject(self.pack(tenant="lior"))
        self.reject(
            self.pack(
                extra={
                    "index.html": (
                        'https://lior.harav.fans/ <img src="/figures/barhaim.webp">'
                    )
                }
            )
        )

    def test_no_other_sites_or_unrelated_files(self):
        for path in ("cover/index.html", "figures/lior.webp", ".env", "unrelated.txt"):
            with self.subTest(path=path):
                self.reject(self.pack(extra={path: "not part of this site"}))

    def test_missing_static_reference(self):
        html = (
            '<link rel="canonical" href="https://barhaim.harav.fans/">'
            '<img src="/figures/barhaim.webp">'
            '<script src="/_next/static/chunks/missing.js"></script>'
        )
        self.reject(self.pack(extra={"index.html": html}))

    def test_unsafe_archive_paths_and_links(self):
        for path in ("../escape.js", "_next/static/../../../escape.js"):
            with self.subTest(path=path):
                self.reject(self.pack(extra={path: "escaped"}))
                self.assertFalse(list(self.root.parent.rglob("escape.js")))
        for kind in (tarfile.SYMTYPE, tarfile.LNKTYPE):
            with self.subTest(kind=kind):
                self.reject(self.pack(link=kind))

    def test_switches_link_before_probe_and_keeps_previous_release(self):
        seen = []

        def probe():
            self.assertTrue(self.current.is_symlink())
            self.assertEqual(
                (self.current / "release.txt").read_text(), "a" * 40 + "\n"
            )
            self.assertTrue((self.current / "figures/barhaim.webp").is_file())
            self.assertFalse((self.current / "deployment.txt").exists())
            seen.append(self.current.resolve())
            return True

        self.deploy(probe=probe)
        expected = self.root / "releases/web-1234.1"
        self.assertEqual(self.current.resolve(), expected)
        self.assertIn(expected, seen)
        self.assertEqual((self.initial / "index.html").read_text(), "original")

    def test_same_commit_republished_requires_new_verified_receipt(self):
        self.deploy("web-1234.1")
        marker = self.current / "deployment.txt"
        self.assertEqual(marker.read_text(), "web-1234.1\n")
        with self.assertRaises(ValueError):
            self.deploy("web-1234.2", probe=lambda: False)
        self.assertEqual(marker.read_text(), "web-1234.1\n")
        self.deploy("web-1234.3")
        self.assertEqual(marker.read_text(), "web-1234.3\n")

    def test_lior_release(self):
        root = self.root.with_name("lior")
        self.init_site(root)
        current = root / "current"
        digest = self.pack(tenant="lior")
        install(root, "lior", "web-1.1", "a" * 40, self.archive, digest, lambda: True)
        self.assertTrue((current / "figures/lior.webp").is_file())
        self.assertNotIn("barhaim", (current / "index.html").read_text())
        self.assertEqual(self.current.resolve(), self.initial)

    def test_carries_only_the_prior_build_static_files(self):
        chunks = self.current / "_next/static/chunks"
        for number, name in enumerate(("a", "b", "c"), start=1):
            self.deploy(
                f"web-{number}.1",
                name * 40,
                extra={f"_next/static/chunks/{name}.js": name},
            )
        self.assertFalse((chunks / "a.js").exists())
        self.assertEqual((chunks / "b.js").read_text(), "b")
        self.assertEqual((chunks / "c.js").read_text(), "c")
        self.assertEqual((chunks / "example.js").read_text(), "// " + "c" * 40)

    def test_idempotent_retry_and_stale_release_rejection(self):
        self.deploy("web-9999.1")
        self.deploy("web-9999.1")
        with self.assertRaises(ValueError):
            self.deploy("web-9999.1", "b" * 40)
        self.deploy("web-10000.1", "b" * 40)
        self.deploy("web-10000.2", "b" * 40)
        for stale in ("web-9999.3", "web-10000.1"):
            with self.subTest(stale=stale):
                with self.assertRaises(ValueError):
                    self.deploy(stale)
                self.assertEqual(self.current.resolve().name, "web-10000.2")
                self.assertEqual(
                    (self.current / "release.txt").read_text(), "b" * 40 + "\n"
                )

    def test_failed_probe_restores_last_good_site_and_allows_retry(self):
        self.deploy()
        previous = self.current.resolve()
        seen = []

        def unhealthy():
            seen.append(self.current.resolve().name)
            return False

        with self.assertRaises(ValueError):
            self.deploy("web-1235.1", "b" * 40, unhealthy)
        self.assertIn("web-1235.1", seen)
        self.assertEqual(self.current.resolve(), previous)
        self.assertEqual((self.current / "release.txt").read_text(), "a" * 40 + "\n")
        self.deploy("web-1235.1", "b" * 40)
        self.assertEqual(self.current.resolve().name, "web-1235.1")

    def test_probe_exception_also_rolls_back(self):
        probe = Mock(side_effect=TimeoutError("site unavailable"))
        with self.assertRaises(TimeoutError):
            self.deploy(probe=probe)
        probe.assert_called_once_with()
        self.assertEqual(self.current.resolve(), self.initial)


if __name__ == "__main__":
    unittest.main()
