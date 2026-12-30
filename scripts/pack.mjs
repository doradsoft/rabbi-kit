import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, posix } from "node:path";
import core from "../packages/core/package.json" with { type: "json" };
import react from "../packages/react/package.json" with { type: "json" };

const root = join(import.meta.dirname, "..");
const ts = createRequire(join(root, "packages/react/package.json"))(
  "typescript",
);
const { name, version, type, exports, peerDependencies } = react;
assert.equal(name, "@rabbi-kit/react");
assert(version, "Set the version in packages/react/package.json");
const dependencies = { ...core.dependencies, ...react.dependencies };
delete dependencies[core.name];
const manifest = {
  name,
  version,
  type,
  exports,
  peerDependencies,
  dependencies,
};
const json = JSON.stringify(manifest, null, 2) + "\n";
assert.doesNotMatch(json, /"(?:workspace|file|link|portal):/);

// Traverse only public entry points. Unrelated sources, fixtures, local
// configuration and tenant assets must never enter the staging directory.
const sources = {
  src: join(root, "packages/react/src"),
  core: join(root, "packages/core/src"),
};
const files = new Map();
function collect(file) {
  const [folder, ...parts] = posix.normalize(file).split("/");
  assert(
    Object.hasOwn(sources, folder) && !file.includes("\\"),
    `Outside kit sources: ${file}`,
  );
  const base = join(sources[folder], ...parts);
  const extension = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"].find(
    (ext) => /\.(tsx?|css)$/.test(base + ext) && existsSync(base + ext),
  );
  assert(extension !== undefined, `Missing package source: ${file}`);
  const target = posix.normalize(file + extension);
  if (files.has(target)) return;

  const dir = posix.dirname(target);
  const source = readFileSync(base + extension, "utf8");
  const code = source.replace(
    /(["'])@rabbi-kit\/core\1/g,
    JSON.stringify(posix.relative(dir, "core/index")),
  );
  files.set(target, code);
  const imports = target.endsWith(".css")
    ? Array.from(
        code.matchAll(/@import\s+(?:url\()?["']([^"']+)["']/g),
        (m) => m[1],
      )
    : ts.preProcessFile(code, true, true).importedFiles.map((f) => f.fileName);
  for (const specifier of imports) {
    if (specifier.startsWith(".")) {
      collect(posix.join(dir, specifier));
    } else {
      const dep = specifier
        .split("/")
        .slice(0, specifier.startsWith("@") ? 2 : 1)
        .join("/");
      assert(
        Object.hasOwn(dependencies, dep) ||
          Object.hasOwn(peerDependencies, dep),
        `Undeclared package import in ${target}: ${specifier}`,
      );
    }
  }
}
collect(exports["."]);
collect(exports["./styles.css"]);
files.set("package.json", json);

// Inspect the staged barrel, where workspace imports are no longer available.
function checkExports(entry) {
  const program = ts.createProgram([entry], {
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.Preserve,
    noLib: true,
    types: [],
  });
  const checker = program.getTypeChecker();
  const symbol = checker.getSymbolAtLocation(program.getSourceFile(entry));
  const api = checker.getExportsOfModule(symbol).map((s) => s.name);
  for (const key of ["Site", "Rabbi", "Resource", "rabbiSchema", "matches"]) {
    assert(api.includes(key), `Missing kit export: ${key}`);
  }
}

const stage = mkdtempSync(join(tmpdir(), "rabbi-kit-"));
try {
  for (const [file, content] of files) {
    const target = join(stage, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
  checkExports(join(stage, exports["."]));
  // A fixed command also resolves npm.cmd on Windows.
  const [packed] = JSON.parse(
    execSync("npm pack --json --offline --ignore-scripts", {
      cwd: stage,
      encoding: "utf8",
    }),
  );
  assert.equal(packed.filename, `rabbi-kit-react-${version}.tgz`);
  assert.deepEqual(
    packed.files.map(({ path }) => path).sort(),
    [...files.keys()].sort(),
  );
  mkdirSync(join(root, "dist"), { recursive: true });
  copyFileSync(
    join(stage, packed.filename),
    join(root, "dist", packed.filename),
  );
  console.log(`Packed ${name}@${version} into dist/${packed.filename}`);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
