import assert from "node:assert/strict";
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import manifest from "../../../infra/nginx/tenants.json" with { type: "json" };
import { checkExport, hub } from "./check-export.mjs";

const app = resolve(import.meta.dirname, "..");
assert.equal(process.cwd(), app, "Run from apps/site");
const sites = resolve(process.env.SITES_ROOT || join(app, "../../.."));
const staticPath = "/_next/static/";

// Only read the single server-rendered Cover. No Next runtime or hydration
// payload from an individual host belongs on the directory page.
function readCover({ id, host }) {
  assert.match(id, /^[a-z0-9-]+$/);
  assert.equal(host, `${id}.${manifest.rootDomain}`);
  const source = join(sites, host, "out");
  const file = join(source, "cover/index.html");
  assert(existsSync(file), `Build ${host} first. Missing ${file}`);
  const html = readFileSync(file, "utf8").replace(
    /<script\b[^>]*>[\s\S]*?<\/script>/gi,
    "",
  );
  const covers = [
    ...html.matchAll(
      /<main class="rk spread" dir="rtl">\s*(<a class="cover" [^>]*>[\s\S]*?<\/a>)\s*<\/main>/g,
    ),
  ];
  assert.equal(covers.length, 1, `${file}: expected a single cover`);
  const href = `https://${host}/`;
  const cover = covers[0][1];
  const opening = cover.slice(0, cover.indexOf(">"));
  assert(opening.includes(` href="${href}"`), `${file}: wrong destination`);
  assert.doesNotMatch(cover, /<iframe\b|<script\b|\son\w+=|javascript:/i, file);
  const name = opening.match(/\saria-label="([^"]+)"/)?.[1];
  assert(name, `${file}: missing cover label`);
  const css = [
    ...html.matchAll(
      /<link\b(?=[^>]*\brel="stylesheet")[^>]*\bhref="([^"]+)"/g,
    ),
  ].map(([, url]) => url);
  assert(css.length, `${file}: no stylesheets`);
  for (const url of css)
    assert.match(url, /^\/_next\/static\/(?:[\w-]+\/)+[\w.-]+\.css$/, file);

  // useId is unique within a React root, but two independent builds can
  // generate exactly the same IDs for gradients, glyphs and clip paths.
  const anchor = cover
    .replace(/(\sid="|url\(#|href="#)([^")]+)/g, `$1${id}-$2`)
    .replace(
      /(aria-(?:labelledby|describedby)=")([^"]+)/g,
      (_, key, ids) =>
        key +
        ids
          .split(" ")
          .map((value) => `${id}-${value}`)
          .join(" "),
    );
  return { id, source, href, name, css, anchor };
}

function copySite({ id, source }, preview, release) {
  const standalone = join(release, id);
  cpSync(source, standalone, {
    recursive: true,
    filter(path) {
      assert(!lstatSync(path).isSymbolicLink(), `Unexpected symlink: ${path}`);
      return path !== join(source, "cover");
    },
  });
  const local = join(preview, id);
  cpSync(standalone, local, {
    recursive: true,
    filter: (path) => path !== join(standalone, "figures"),
  });
  const portrait = `figures/${id}.webp`;
  cpSync(join(standalone, portrait), join(preview, portrait));

  // Keep each preview's Next chunks in its own namespace, even when two
  // builds reuse a filename. The runtime also resolves chunks dynamically.
  const page = join(local, "index.html");
  const base = `/${id}/_next/`;
  const markup = readFileSync(page, "utf8")
    .replaceAll("/_next/", base)
    .replaceAll("/icon.svg", `/${id}/icon.svg`)
    .replace(
      "<head>",
      `<head><script>self.TURBOPACK_CHUNK_BASE_PATH="${base}"</script>`,
    );
  writeFileSync(page, markup);
}

function writeHub(covers, root, preview) {
  const base = `https://${hub.host}/`;
  const styles = [],
    anchors = [];
  mkdirSync(root, { recursive: true });
  for (const { id, href, anchor, css, source } of covers) {
    const prefix = preview ? `/${id}${staticPath}` : `${staticPath}${id}/`;
    const media = join(source, staticPath, "media");
    if (!preview && existsSync(media))
      cpSync(media, join(root, prefix, "media"), { recursive: true });
    for (const url of css) {
      const target = url.replace(staticPath, prefix);
      if (!preview) cpSync(join(source, url), join(root, target));
      const cssFile = join(root, target);
      const content = readFileSync(cssFile, "utf8");
      if (content.includes(staticPath))
        writeFileSync(cssFile, content.replaceAll(staticPath, prefix));
      styles.push(`<link rel="stylesheet" href="${target}">`);
    }
    anchors.push(preview ? anchor.replace(href, `/${id}/`) : anchor);
  }
  cpSync(join(app, "public/icon.svg"), join(root, "icon.svg"));
  writeFileSync(
    join(root, "index.html"),
    `<!DOCTYPE html>
<html lang="he" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>אתרי הרבנים | ${hub.host}</title>
<meta name="description" content="שיעורים, מאמרים ושו״ת מאת ${covers.map((c) => c.name).join(" ו")}">
<link rel="canonical" href="${base}"><link rel="icon" href="/icon.svg">
${styles.join("\n")}
</head><body style="margin:0"><main class="rk spread" dir="rtl"><h1 class="visually-hidden">אתרי הרבנים</h1>${anchors.join("")}</main></body></html>
`,
  );
  writeFileSync(
    join(root, "robots.txt"),
    `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Sitemap: ${base}sitemap.xml
`,
  );
  writeFileSync(
    join(root, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}</loc></url>
</urlset>
`,
  );
}

// Verify both exports before replacing the last working preview or release.
const covers = manifest.tenants.map(readCover);
const stage = mkdtempSync(join(app, ".assemble-"));
try {
  const preview = join(stage, "out"),
    release = join(stage, "dist");
  for (const cover of covers) copySite(cover, preview, release);
  writeHub(covers, preview, true);
  writeHub(covers, join(release, hub.id), false);
  for (const site of [hub, ...manifest.tenants]) {
    checkExport(site, preview, true);
    checkExport(site, join(release, site.id), false);
    console.log(`Verified ${site.host}`);
  }
  for (const target of ["out", "dist"]) {
    const root = join(app, target);
    rmSync(root, { recursive: true, force: true });
    renameSync(join(stage, target), root);
  }
} finally {
  rmSync(stage, { recursive: true, force: true });
}
