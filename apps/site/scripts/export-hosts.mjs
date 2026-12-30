import assert from "node:assert/strict";
import { cpSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { checkExport, sites } from "./check-export.mjs";

// Retain Next's per-route payloads alongside their HTML. Native links already
// point at the destination hosts when built with RABBI_DOMAINS=1.
const routes = new Set(["en", ...sites.map(({ id }) => id)]);
assert.equal(
  process.cwd(),
  join(import.meta.dirname, ".."),
  "Run from apps/site",
);
for (const site of sites) {
  const { id, host } = site;
  assert.match(id, /^(?:_hub|[a-z0-9-]+)$/);
  const slug = id === "_hub" ? "" : id;
  const root = join(import.meta.dirname, "..", "dist", id);
  assert(
    existsSync(join("out", slug, "index.html")),
    `Missing build for ${host}`,
  );
  rmSync(root, { recursive: true, force: true });

  for (const prefix of ["", "en"]) {
    const source = join("out", prefix);
    const target = join(root, prefix);
    cpSync(source, target, {
      recursive: true,
      filter(path) {
        const name = relative(source, path);
        if (routes.has(name)) return false;
        return !slug || !/^(?:index\.|__next)/.test(name);
      },
    });
    if (slug) cpSync(join(source, slug), target, { recursive: true });
  }

  const base = `https://${host}`;
  writeFileSync(
    join(root, "robots.txt"),
    `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Sitemap: ${base}/sitemap.xml
`,
  );
  writeFileSync(
    join(root, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc></url>
  <url><loc>${base}/en/</loc></url>
</urlset>
`,
  );
  checkExport(site, root);
  console.log(`Verified ${host} in ${root}`);
}
