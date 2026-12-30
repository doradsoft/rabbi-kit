import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import manifest from "../../../infra/nginx/tenants.json" with { type: "json" };

export const sites = [
  { id: "_hub", host: manifest.rootDomain },
  ...manifest.tenants,
];

export function checkExport(site, root = "out") {
  const tenants = site.id === "_hub" ? manifest.tenants : [site];
  const slug = root === "out" && site.id !== "_hub" ? site.id : "";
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
    const body = html.split(/<body\b[^>]*>/i)[1] ?? "";
    const text = body.replace(
      /<script\b[^>]*>[\s\S]*?<\/script>|<[^>]*>/gi,
      "",
    );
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

    const base = "https://" + site.host;
    const alternate = lang === "he" ? "/en/" : "/";
    assert(
      html.includes(`rel="canonical" href="${base}/${prefix ? "en/" : ""}"`),
      `${file}: wrong canonical URL`,
    );
    if (root !== "out") {
      assert(
        body.includes(`href="${base}${alternate}"`),
        `${file}: missing language link`,
      );
      for (const { host } of site.id === "_hub"
        ? manifest.tenants
        : [sites[0]]) {
        assert(
          body.includes(`href="https://${host}/${prefix ? "en/" : ""}"`),
          `${file}: missing link to ${host}`,
        );
      }
      for (const { id } of manifest.tenants)
        assert(!existsSync(join(root, prefix, id, "index.html")));
    }
    assert(!/<iframe\b/i.test(body), `${file}: player must load on demand`);
    for (const [, url] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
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
