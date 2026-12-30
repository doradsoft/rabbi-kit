import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import manifest from "../../../infra/nginx/tenants.json" with { type: "json" };

export const sites = [
  { id: "_hub", host: manifest.rootDomain },
  ...manifest.tenants,
];

const artwork = {
  barhaim: { theme: "orchard", illustrations: "triptych" },
  lior: { theme: "woodcut", illustrations: "marks" },
};

export function checkExport(site, root = "out") {
  const hub = site.id === "_hub";
  const tenants = hub ? manifest.tenants : [site];
  const slug = root === "out" && !hub ? site.id : "";
  const domains = root !== "out" || process.env.RABBI_DOMAINS === "1";
  for (const [lang, dir, prefix] of [
    ["he", "rtl", ""],
    ["en", "ltr", "en"],
  ]) {
    const file = join(root, prefix, slug, "index.html");
    const html = readFileSync(file, "utf8");
    const tag = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
    assert(
      tag.includes(`lang="${lang}"`) && tag.includes(`dir="${dir}"`),
      `${file}: wrong language or direction`,
    );

    // Ignore metadata and hydration payloads. Names must appear before JS runs.
    const body = (html.split(/<body\b[^>]*>/i)[1] ?? "").replace(
      /<script\b[^>]*>[\s\S]*?<\/script>/gi,
      "",
    );
    const text = body.replace(/<[^>]*>/g, "");
    const normalize = (value) =>
      value.toLowerCase().replace(/&nbsp;|[\s־-]/g, "");
    for (const { displayName } of tenants) {
      const name = displayName[lang].replace(/^(הרב|Rabbi) /, "");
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

    const path = lang === "he" ? "/" : "/en/";
    if (hub) {
      assert.doesNotMatch(
        body,
        /<(?:input|button|search)\b|role="search(?:box)?"/i,
        file,
      );
      const links = body.match(/<a\b[^>]*>[\s\S]*?<\/a>/gi) ?? [];
      for (const { id, host } of tenants) {
        const href = domains ? `https://${host}${path}` : `${path}${id}/`;
        const cover = links.find((link) => link.includes(`href="${href}"`));
        assert(
          cover?.includes(`data-theme="${artwork[id].theme}"`) &&
            cover.includes(`src="/art/${id}-cover.webp"`) &&
            cover.toLowerCase().includes(`srcset="/art/${id}.webp"`),
          `${file}: missing illustrated link to ${href}`,
        );
      }
    } else {
      assert.match(
        body,
        /<section\b[^>]* id="library"[^>]*>[\s\S]*?<input\b[^>]* role="searchbox"/i,
        `${file}: missing library search`,
      );
      const { theme, illustrations } = artwork[site.id];
      assert(body.includes(`data-theme="${theme}"`), `${file}: wrong theme`);
      for (const asset of [
        `art/${site.id}`,
        `art/${illustrations}`,
        `portraits/${site.id}`,
      ]) {
        assert(
          body.includes(`src="/${asset}.webp"`),
          `${file}: missing ${asset}`,
        );
      }
    }

    const base = "https://" + site.host;
    const alternate = lang === "he" ? "/en/" : "/";
    assert(
      html.includes(`rel="canonical" href="${base}${path}"`),
      `${file}: wrong canonical URL`,
    );
    if (root !== "out") {
      assert(
        body.includes(`href="${base}${alternate}"`),
        `${file}: missing language link`,
      );
      if (!hub) {
        assert(
          body.includes(`href="https://${manifest.rootDomain}${path}"`),
          `${file}: missing link to hub`,
        );
      }
      for (const { id } of manifest.tenants)
        assert(!existsSync(join(root, prefix, id, "index.html")));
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
}

if (import.meta.main) {
  for (const site of sites) checkExport(site);
  console.log("Verified Hebrew and English static pages for all sites.");
}
