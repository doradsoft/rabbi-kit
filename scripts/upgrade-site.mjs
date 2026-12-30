import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import {
  appendFileSync,
  lstatSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const kit = "@rabbi-kit/react";
const repository = "doradsoft/rabbi-kit";
const stable = /^\d+\.\d+\.\d+$/;
const archive = (version) => `rabbi-kit-react-${version}.tgz`;
const url = (version) =>
  `https://github.com/${repository}/releases/download/v${version}/${archive(version)}`;

export function releaseVersion(release) {
  assert(!release.draft && !release.prerelease, "Expected a stable release");
  const version = release.tag_name.match(/^v(\d+\.\d+\.\d+)$/)?.[1];
  assert(version, "Expected a vX.Y.Z release tag");
  const asset = release.assets.find((a) => a.name === archive(version));
  assert(
    asset?.state === "uploaded" && asset.size > 0,
    "Missing package asset",
  );
  assert.equal(asset.browser_download_url, url(version));
  return version;
}

async function latest() {
  const response = await fetch(
    `https://api.github.com/repos/${repository}/releases/latest`,
    { headers: { Authorization: `Bearer ${process.env.GH_TOKEN}` } },
  );
  assert(response.ok, `Release lookup failed with HTTP ${response.status}`);
  return releaseVersion(await response.json());
}

function resolveLockfile(cwd) {
  execSync(
    "pnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts --ignore-pnpmfile",
    {
      cwd,
      stdio: "inherit",
      env: { PATH: process.env.PATH, HOME: cwd, CI: "true" },
    },
  );
}

export function upgradeSite(directory, version, resolve = resolveLockfile) {
  assert.match(version, stable);
  const manifestPath = join(directory, "package.json");
  const lockPath = join(directory, "pnpm-lock.yaml");
  assert(lstatSync(directory).isDirectory());
  const pkg = lstatSync(manifestPath, { throwIfNoEntry: false });
  const lockfile = lstatSync(lockPath, { throwIfNoEntry: false });
  if (!pkg && !lockfile) {
    console.log(
      "Skipping the site until its initial package and lockfile are on main.",
    );
    return false;
  }
  assert(
    pkg?.isFile() && lockfile?.isFile(),
    "Expected regular package and lock files",
  );
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const current = manifest.dependencies[kit];
  const previous = current.match(/\/v(\d+\.\d+\.\d+)\//)?.[1];
  assert(previous && current === url(previous), "Unexpected kit dependency");
  if (version.localeCompare(previous, "en", { numeric: true }) <= 0)
    return false;

  // Never run pnpm in a site checkout. Pass only registry dependencies, the
  // verified tarball pin and the lockfile, without site scripts or config.
  const { dependencies, devDependencies = {} } = manifest;
  assert(!Object.hasOwn(devDependencies, kit));
  for (const group of [dependencies, devDependencies]) {
    for (const [name, specifier] of Object.entries(group)) {
      if (name !== kit)
        assert.match(
          specifier,
          /^[~^]?\d+\.\d+\.\d+$/,
          `Unexpected source for ${name}`,
        );
    }
  }
  dependencies[kit] = url(version);
  const stage = mkdtempSync(join(tmpdir(), "rabbi-kit-upgrade-"));
  try {
    writeFileSync(
      join(stage, "package.json"),
      JSON.stringify({ private: true, dependencies, devDependencies }),
    );
    writeFileSync(join(stage, "pnpm-lock.yaml"), readFileSync(lockPath));
    writeFileSync(
      join(stage, "pnpm-workspace.yaml"),
      "minimumReleaseAgeExclude:\n  - lucide-react@1.97.0\n",
    );
    resolve(stage);
    const lock = readFileSync(join(stage, "pnpm-lock.yaml"), "utf8");
    assert(
      lock.includes(`specifier: ${url(version)}`) &&
        lock.includes(`tarball: ${url(version)}`) &&
        !lock.includes(current),
      "Kit pin missing from new lockfile",
    );
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
    writeFileSync(lockPath, lock);
    return true;
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

if (import.meta.main) {
  const command = process.argv[2];
  assert(command === "latest" || command === "update");
  const output =
    command === "latest"
      ? `version=${await latest()}`
      : `changed=${upgradeSite("consumer", process.env.KIT_VERSION)}`;
  appendFileSync(process.env.GITHUB_OUTPUT, output + "\n");
}
