import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import manifest from "../../../infra/nginx/tenants.json" with { type: "json" };

export const sites = [
  { id: "_hub", host: manifest.rootDomain },
  ...manifest.tenants,
];

export function checkExport(site, root = "out") {
  const hub = site.id === "_hub";
  const tenants = hub ? manifest.tenants : [site];
  const slug = root === "out" && !hub ? site.id : "";
  const domains = root !== "out" || process.env.RABBI_DOMAINS === "1";
  const file = join(root, slug, "index.html");
  const html = readFileSync(file, "utf8");
  const tag = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
  assert(
    tag.includes('lang="he"') && tag.includes('dir="rtl"'),
    `${file}: wrong language or direction`,
  );
  assert(
    !existsSync(join(root, slug, "en")),
    `${file}: unexpected English route`,
  );
  assert.doesNotMatch(
    html,
    /\shreflang=|\shref="(?:https?:\/\/[^/"]+)?\/en(?:\/|")/i,
    file,
  );

  // Ignore metadata and hydration payloads. Names must appear before JS runs.
  const body = (html.split(/<body\b[^>]*>/i)[1] ?? "").replace(
    /<script\b[^>]*>[\s\S]*?<\/script>/gi,
    "",
  );
  const text = body.replace(/<[^>]*>/g, "");
  const normalize = (value) => value.replace(/&nbsp;|[\s־-]/g, "");
  for (const { displayName } of tenants) {
    const name = displayName.he.replace(/^הרב /, "");
    assert(
      normalize(text).includes(normalize(name)),
      `${file}: missing ${name}`,
    );
  }
  assert.doesNotMatch(
    html,
    /(?:zoom\.(?:us|com)\/(?:j|s|wc|my)\/|media\.harav\.fans\/|\.(?:vtt|m3u8)\b|example\.com\b|lorem ipsum)/i,
    file,
  );

  const links = Array.from(
    body.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi),
    (match) => match[1],
  );
  const search = /<input\b[^>]*\s(?:role="searchbox"|type="search")/i;
  const scenes = { barhaim: "study", lior: "hills" };
  for (const { id } of tenants) {
    assert(
      body.includes(`class="${scenes[id]}"`),
      `${file}: missing ${id} scene`,
    );
  }
  if (hub) {
    assert.doesNotMatch(body, /\/figures\//, file);
    assert.doesNotMatch(
      body,
      /<(?:button|input|search)\b|role="search(?:box)?"/i,
      file,
    );
    for (const { id, host } of tenants) {
      const href = domains ? `https://${host}/` : `/${id}/`;
      assert(links.includes(href), `${file}: missing link to ${href}`);
    }
  } else {
    assert.match(body, search, `${file}: missing library search`);
    assert(
      body.includes(`href="/figures/${site.id}.webp"`),
      `${file}: missing portrait`,
    );
    const main = body.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] ?? "";
    const finder =
      body.match(/<dialog\b[^>]*rk-search[^>]*>[\s\S]*?<\/dialog>/)?.[0] ?? "";
    const resources = Array.from(
      finder.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi),
    );
    assert(resources.length, `${file}: empty catalog`);
    for (const [, href] of resources)
      assert(
        main.includes(`href="${href}"`),
        `${file}: only accessible via search: ${href}`,
      );
    assert.doesNotMatch(main, /rk-results|type="search"/, file);
    assert(
      !links.some(
        (link) => link === "/" || link === `https://${manifest.rootDomain}/`,
      ),
      `${file}: unexpected link to hub`,
    );
    assert.doesNotMatch(body, /לכל הרבנים/, file);
  }

  assert(
    html.includes(`rel="canonical" href="https://${site.host}/"`),
    `${file}: wrong canonical URL`,
  );
  if (root !== "out") {
    for (const { id } of manifest.tenants)
      assert(
        !existsSync(join(root, id, "index.html")),
        `${file}: unexpected tenant route ${id}`,
      );
  }
  assert(!/<iframe\b/i.test(body), `${file}: player must load on demand`);
  for (const [, url] of html.matchAll(
    /\s(?:href|src|srcset)="(\/(?!\/)[^"]*)"/gi,
  )) {
    const path = new URL(url, "https://localhost").pathname;
    const target = join(root, path, path.endsWith("/") ? "index.html" : "");
    assert(existsSync(target), `${file}: missing target ${url}`);
  }
}

if (import.meta.main) {
  for (const site of sites) checkExport(site);
  console.log("Verified Hebrew static pages for all sites.");
}
