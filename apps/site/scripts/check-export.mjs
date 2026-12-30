import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import manifest from "../../../infra/nginx/tenants.json" with { type: "json" };

export const hub = { id: "_hub", host: manifest.rootDomain };

export function checkExport(site, root, preview) {
  const directory = site.id === hub.id;
  const tenants = directory ? manifest.tenants : [site];
  const slug = preview && !directory ? site.id : "";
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
  if (directory) {
    assert.doesNotMatch(html, /<script\b/i, file);
    assert.equal(links.length, tenants.length, file);
    assert.equal(
      body.match(/class="cover-art"/g)?.length,
      tenants.length,
      file,
    );
    const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length, `${file}: duplicate SVG IDs`);
    for (const [, ref] of body.matchAll(/(?:url\(#|href="#)([^")]+)/g))
      assert(ids.includes(ref), `${file}: missing SVG ID ${ref}`);
    assert.doesNotMatch(body, /\/figures\//, file);
    if (preview) {
      const portraits = tenants.map(({ id }) =>
        readFileSync(join(root, "figures", id + ".webp")),
      );
      for (const [i, photo] of portraits.entries()) {
        assert(photo.length, `${file}: empty portrait for ${tenants[i].id}`);
        assert(
          !portraits.slice(0, i).some((other) => photo.equals(other)),
          `${file}: duplicate portrait for ${tenants[i].id}`,
        );
      }
    }
    assert.doesNotMatch(
      body,
      /<(?:button|input|search)\b|role="search(?:box)?"/i,
      file,
    );
    for (const { id, host } of tenants) {
      const href = preview ? `/${id}/` : `https://${host}/`;
      assert(links.includes(href), `${file}: missing link to ${href}`);
    }
  } else {
    assert.match(body, /class="scene"/, `${file}: missing scene`);

    assert(
      body.includes(`href="/figures/${site.id}.webp"`),
      `${file}: missing portrait`,
    );
    assert(!existsSync(join(root, slug, "cover")), `${file}: exposed cover`);
    const portrait = site.id + ".webp";
    if (!preview)
      assert.deepEqual(readdirSync(join(root, "figures")), [portrait], file);
    for (const [, image] of html.matchAll(/\/figures\/([\w.-]+)/g))
      assert.equal(image, portrait, `${file}: foreign portrait`);
    const main = body.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] ?? "";
    const finder =
      body.match(/<dialog\b[^>]*rk-search[^>]*>[\s\S]*?<\/dialog>/)?.[0] ?? "";
    const resources = Array.from(
      finder.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi),
    );
    if (finder || search.test(body) || main.includes('id="library"')) {
      assert.match(finder, search, `${file}: missing library search`);
      assert(resources.length, `${file}: empty catalog`);
    }
    for (const link of links.filter((url) => url.startsWith("#"))) {
      assert(
        body.includes(`id="${link.slice(1)}"`),
        `${file}: missing ${link}`,
      );
    }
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
  if (!preview) {
    assert(
      readFileSync(join(root, "robots.txt"), "utf8").includes(
        `https://${site.host}/sitemap.xml`,
      ),
      file,
    );
    assert(
      readFileSync(join(root, "sitemap.xml"), "utf8").includes(
        `https://${site.host}/`,
      ),
      file,
    );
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
    if (directory && path.endsWith(".css")) {
      const css = readFileSync(target, "utf8");
      for (const [, asset] of css.matchAll(/url\(["']?([^'")\s]+)/g)) {
        if (asset.startsWith("#") || asset.startsWith("data:")) continue;
        const resource = new URL(asset, `https://localhost${path}`);
        assert.equal(resource.origin, "https://localhost", target);
        assert(
          existsSync(join(root, resource.pathname)),
          `${target}: missing ${asset}`,
        );
      }
    }
  }
}

if (import.meta.main) {
  for (const site of [hub, ...manifest.tenants]) {
    checkExport(site, "out", true);
    checkExport(site, join("dist", site.id), false);
  }
  console.log("Verified Hebrew static pages for all sites.");
}
