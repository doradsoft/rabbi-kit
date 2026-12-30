import assert from "node:assert/strict";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { releaseVersion, upgradeSite } from "./upgrade-site.mjs";

const pin = (v) =>
  `https://github.com/doradsoft/rabbi-kit/releases/download/v${v}/rabbi-kit-react-${v}.tgz`;
const lock = (v) => `specifier: ${pin(v)}\nresolution: {tarball: ${pin(v)}}\n`;
const original = {
  name: "lior.harav.fans",
  packageManager: "pnpm@11.25.0",
  scripts: { preinstall: "exit 1" },
  dependencies: { "@rabbi-kit/react": pin("0.9.0"), react: "19.3.1" },
  devDependencies: { typescript: "6.0.3" },
};

function checkout(t) {
  const dir = mkdtempSync(join(tmpdir(), "kit-consumer-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("select only a published stable release with the expected uploaded asset", () => {
  const asset = {
    name: "rabbi-kit-react-0.10.0.tgz",
    browser_download_url: pin("0.10.0"),
    size: 2000,
    state: "uploaded",
  };
  const release = {
    tag_name: "v0.10.0",
    assets: [asset],
    prerelease: false,
    draft: false,
  };
  assert.equal(releaseVersion(release), "0.10.0");
  for (const change of [
    { draft: true },
    { prerelease: true },
    { tag_name: "v0.10.0-rc.1" },
    { assets: [] },
    { assets: [{ ...asset, state: "starter" }] },
    { assets: [{ ...asset, browser_download_url: pin("0.9.0") }] },
  ]) {
    assert.throws(() => releaseVersion({ ...release, ...change }));
  }
});

test("skip a README-only main but fail on an incomplete package", (t) => {
  const dir = checkout(t);
  writeFileSync(join(dir, "README.md"), "# New site");
  assert.equal(upgradeSite(dir, "0.10.0", assert.fail), false);
  writeFileSync(join(dir, "package.json"), JSON.stringify(original));
  assert.throws(
    () => upgradeSite(dir, "0.10.0", assert.fail),
    /regular package/,
  );
});

test("upgrade in isolation, preserve unrelated fields and skip retries or downgrades", (t) => {
  const dir = checkout(t);
  const pkg = join(dir, "package.json"),
    file = join(dir, "pnpm-lock.yaml");
  writeFileSync(pkg, JSON.stringify(original));
  writeFileSync(file, lock("0.9.0"));
  writeFileSync(join(dir, ".pnpmfile.cjs"), 'throw Error("must never run")');
  const next = {
    ...original,
    dependencies: {
      ...original.dependencies,
      "@rabbi-kit/react": pin("0.10.0"),
    },
  };
  let stage;
  const changed = upgradeSite(dir, "0.10.0", (cwd) => {
    stage = cwd;
    assert(!existsSync(join(cwd, ".pnpmfile.cjs")));
    assert.deepEqual(
      JSON.parse(readFileSync(join(cwd, "package.json"), "utf8")),
      {
        private: true,
        dependencies: next.dependencies,
        devDependencies: next.devDependencies,
      },
    );
    writeFileSync(join(cwd, "pnpm-lock.yaml"), lock("0.10.0"));
  });
  assert(changed);
  assert(!existsSync(stage));
  assert.deepEqual(JSON.parse(readFileSync(pkg, "utf8")), next);
  assert.equal(readFileSync(file, "utf8"), lock("0.10.0"));
  for (const version of ["0.10.0", "0.9.0"])
    assert.equal(upgradeSite(dir, version, assert.fail), false);
});

test("leave the checkout untouched when lockfile resolution fails", (t) => {
  const dir = checkout(t);
  const pkg = join(dir, "package.json"),
    file = join(dir, "pnpm-lock.yaml");
  writeFileSync(pkg, JSON.stringify(original));
  writeFileSync(file, lock("0.9.0"));
  assert.throws(() => upgradeSite(dir, "0.10.0", () => {}), /Kit pin missing/);
  assert.equal(readFileSync(pkg, "utf8"), JSON.stringify(original));
  assert.equal(readFileSync(file, "utf8"), lock("0.9.0"));
});
