"""Install one checked static export. The SSM document fixes the site name."""

import fcntl
import hashlib
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile

RELEASE = re.compile(r"web-([0-9]{1,18})[.]([0-9]{1,6})")
STATIC = re.compile(
    r"_next/static/(?:[a-zA-Z0-9_-]+/)+[a-zA-Z0-9_.-]+\.(?:js|css|woff2)"
)
LIMIT = 24 * 1024 * 1024


def require(condition, message):
    if not condition:
        raise ValueError(message)


def order(name):
    return tuple(map(int, RELEASE.fullmatch(name).groups()))


def unpack(archive, sha256, destination, tenant, commit):
    require(archive.stat().st_size <= LIMIT, "Archive too large")
    require(hashlib.sha256(archive.read_bytes()).hexdigest() == sha256, "Wrong digest")
    portrait = f"figures/{tenant}.webp"
    pages = {
        "index.html",
        "404.html",
        "icon.svg",
        "release.txt",
        "robots.txt",
        "sitemap.xml",
        portrait,
    }
    seen = set()
    size = 0
    with tarfile.open(archive, "r:gz") as source:
        for i, entry in enumerate(source):
            name = entry.name
            require(i < 1000 and len(name) < 256, "Too many members or long filename")
            if entry.isdir():
                require(
                    name == "figures"
                    or re.fullmatch(r"_next(?:/[a-zA-Z0-9_-]+)*", name),
                    "Unexpected directory",
                )
                continue
            require(
                entry.isfile() and (name in pages or STATIC.fullmatch(name)),
                "Unexpected file",
            )
            size += entry.size
            require(
                name not in seen and 0 < entry.size <= LIMIT and size <= LIMIT,
                "Invalid member size or duplicate",
            )
            seen.add(name)
            target = destination / name
            target.parent.mkdir(parents=True, exist_ok=True)
            # Never apply archive ownership, links or permission bits.
            with source.extractfile(entry) as src, target.open("xb") as out:
                shutil.copyfileobj(src, out)
    require(pages <= seen and seen - pages, "Incomplete site")
    require((destination / "release.txt").read_text().strip() == commit, "Wrong commit")
    html = (destination / "index.html").read_text(encoding="utf-8")
    require(
        f"https://{tenant}.harav.fans/" in html and "/" + portrait in html, "Wrong site"
    )
    for path in re.findall(r'(?:src|href)="/(_next/static/[^"]+)"', html):
        require(path in seen, "Missing static file")
    return seen - pages


def install(root, tenant, release, commit, archive, sha256, probe):
    require(
        tenant in ("barhaim", "lior")
        and RELEASE.fullmatch(release)
        and re.fullmatch("[0-9a-f]{40}", commit),
        "Invalid destination",
    )
    releases = root / "releases"
    live = root / "current"
    require(
        releases.resolve() == releases and live.is_symlink(), "Unexpected site layout"
    )
    with (root / ".deploy.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        previous = live.resolve(strict=True)
        require(
            previous.parent == releases and previous.is_dir(), "Unexpected live root"
        )
        if previous.name == release:
            require(
                (previous / "release.txt").read_text().strip() == commit
                and (previous / "deployment.txt").read_text().strip() == release
                and probe(),
                "Already installed but not healthy",
            )
            return
        if RELEASE.fullmatch(previous.name):
            require(order(release) > order(previous.name), "Stale deployment")
        require(
            shutil.disk_usage(root).free >= 512 * 1024 * 1024, "Insufficient free space"
        )
        new = releases / release
        with tempfile.TemporaryDirectory(dir=releases, prefix=".stage-") as folder:
            staging = Path(folder)
            site = staging / "www"
            site.mkdir()
            assets = unpack(archive, sha256, site, tenant, commit)
            # Keep only the preceding build's original hashes for open tabs.
            (site / ".assets").write_text("\n".join(sorted(assets)))
            manifest = previous / ".assets"
            if manifest.is_file():
                for path in manifest.read_text().splitlines():
                    require(STATIC.fullmatch(path), "Invalid previous asset")
                    if path not in assets:
                        (site / path).parent.mkdir(parents=True, exist_ok=True)
                        os.link(previous / path, site / path)

            def switch(target):
                link = staging / "next"
                link.symlink_to(target, target_is_directory=True)
                link.replace(live)

            site.rename(new)
            switch(new)
            try:
                require(probe(), "Site did not pass the HTTPS check")
                # The commit is unchanged on a rerun. Publish the attempt ID
                # only after the server has validated this particular archive.
                receipt = staging / "deployment.txt"
                receipt.write_text(release + "\n", encoding="ascii")
                receipt.replace(new / "deployment.txt")
            except BaseException:
                switch(previous)
                shutil.rmtree(new)
                raise
        for old in releases.iterdir():
            if (
                old not in (new, previous)
                and RELEASE.fullmatch(old.name)
                and not old.is_symlink()
                and old.is_dir()
                and order(old.name) < order(release)
            ):
                shutil.rmtree(old)
        print(f"{tenant} serving {commit} ({release})")


def publish(tenant, release, commit, sha256):
    os.umask(0o022)
    root = Path("/var/www/rabbis") / tenant
    require(root.resolve() == root, "Unexpected root")
    host = f"{tenant}.harav.fans"
    args = [
        "curl",
        "-q",
        "-fsS",
        "--proto",
        "=https",
        "--max-time",
        "10",
        "--resolve",
        f"{host}:443:127.0.0.1",
    ]

    def healthy():
        for path, file in [
            ("release.txt", "release.txt"),
            ("", "index.html"),
            (f"figures/{tenant}.webp", f"figures/{tenant}.webp"),
        ]:
            data = subprocess.check_output(args + [f"https://{host}/{path}"])
            if data != (root / "current" / file).read_bytes():
                return False
        return True

    with tempfile.TemporaryDirectory(dir=root) as tmp:
        archive = Path(tmp) / "site.tar.gz"
        subprocess.run(
            [
                "curl",
                "-q",
                "-fsSL",
                "--proto",
                "=https",
                "--max-time",
                "60",
                "--retry",
                "3",
                "--max-filesize",
                str(LIMIT),
                "-o",
                str(archive),
                f"https://github.com/doradsoft/{host}/releases/download/{release}/site.tar.gz",
            ],
            check=True,
        )
        install(root, tenant, release, commit, archive, sha256, healthy)


if __name__ == "__main__":
    publish(*sys.argv[1:])
