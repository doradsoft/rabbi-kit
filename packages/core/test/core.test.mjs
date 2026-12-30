import assert from "node:assert/strict";
import test from "node:test";
import {
  hebrewDate,
  lessonFormatsSchema,
  matches,
  rabbiSchema,
  resourceSchema,
} from "../src/index.ts";

const resource = {
  id: "shabbat",
  title: { he: "הלכות שבת", en: "Laws of Shabbat" },
  format: "qa",
  section: "oc",
  source: "Example",
  href: "https://example.org/shabbat",
};

test("resources require translations and HTTPS links", () => {
  assert.deepEqual(resourceSchema.parse(resource), resource);
  for (const href of [
    "http://example.org",
    "https:shabbat",
    "javascript:alert(1)",
    "/shabbat",
  ]) {
    assert.equal(
      resourceSchema.safeParse({ ...resource, href }).success,
      false,
    );
  }
  assert.equal(
    resourceSchema.safeParse({ ...resource, title: { he: "שבת" } }).success,
    false,
  );
});

test("the same resource ID cannot appear twice in a rabbi's catalog", () => {
  const rabbi = {
    id: "moshe",
    name: { he: "משה", en: "Moshe" },
    location: { he: "ירושלים", en: "Jerusalem" },
    bio: { he: "רב", en: "Rabbi" },
    portrait: "/moshe.webp",
    resources: [resource],
  };
  assert.deepEqual(rabbiSchema.parse(rabbi), rabbi);
  rabbi.resources.push({ ...resource, id: " shabbat ", format: "watch" });
  assert.equal(rabbiSchema.safeParse(rabbi).success, false);
});

test("any nonempty combination of formats is valid without stream URLs", () => {
  const formats = [
    ["written", { html: "<p>שבת</p>" }],
    ["audio", { durationSeconds: 120 }],
    ["video", { durationSeconds: 180 }],
  ];
  for (let mask = 1; mask < 8; mask++) {
    const lesson = Object.fromEntries(
      formats.filter((_, i) => mask & (1 << i)),
    );
    assert.deepEqual(lessonFormatsSchema.parse(lesson), lesson);
  }
  for (const invalid of [
    {},
    { written: undefined },
    { written: { html: " " } },
    { audio: { durationSeconds: 30, url: "https://example.org/media" } },
  ]) {
    assert.equal(lessonFormatsSchema.safeParse(invalid).success, false);
  }
});

test("all terms must match, ignoring punctuation, niqqud, case and field order", () => {
  assert.ok(matches('שו"ת ליאור', "דּוֹב לִיאוֹר", "שו״ת דבר חברון"));
  assert.ok(matches("שַׁבָּת בר חיים", "בר־חיים", "הלכות שבת"));
  assert.ok(matches("TORAH, bar-haim", "Bar Haim", "Torah lessons"));
  assert.ok(matches("   ", "רשימה"));
  assert.equal(matches("שבת הלל", "הלכות שבת", "ירושלים"), false);
});

test("calendar changes at Jerusalem midnight, independently of the browser timezone", () => {
  assert.equal(
    hebrewDate(new Date("2024-10-02T20:59Z"), "he"),
    "כ״ט באלול תשפ״ד",
  );
  assert.equal(
    hebrewDate(new Date("2024-10-02T21:00Z"), "he"),
    "א׳ בתשרי תשפ״ה",
  );
  assert.equal(
    hebrewDate(new Date("2024-10-02T21:00Z"), "en"),
    "1 Tishri 5785",
  );
  assert.equal(
    hebrewDate(new Date("2024-10-17T12:00Z"), "he"),
    "ט״ו בתשרי תשפ״ה",
  );
  assert.equal(
    hebrewDate(new Date("2024-10-18T12:00Z"), "he"),
    "ט״ז בתשרי תשפ״ה",
  );
  assert.equal(
    hebrewDate(new Date("2024-03-18T12:00Z"), "he"),
    "ח׳ באדר ב׳ תשפ״ד",
  );
});
