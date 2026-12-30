import { z } from "zod";

const text = z.string().trim().min(1);

export const localeSchema = z.enum(["he", "en"]);
export type Locale = z.infer<typeof localeSchema>;

export const localizedSchema = z.record(localeSchema, text);
export type Localized = z.infer<typeof localizedSchema>;

export const resourceSchema = z.object({
  id: text,
  title: localizedSchema,
  format: z.enum(["read", "watch", "listen", "qa"]),
  href: z.url().regex(/^https:\/\/[^/\\\s]/i, "Expected an absolute HTTPS URL"),
  section: z.enum(["oc", "yd", "eh", "cm"]).optional(),
  source: text,
  keywords: text.optional(),
});
export type Resource = z.infer<typeof resourceSchema>;

export const rabbiSchema = z.object({
  id: text,
  name: localizedSchema,
  location: localizedSchema,
  bio: localizedSchema,
  portrait: text,
  resources: z
    .array(resourceSchema)
    .refine(
      (items) => new Set(items.map(({ id }) => id)).size === items.length,
      "Resource IDs must be unique for this rabbi",
    ),
});
export type Rabbi = z.infer<typeof rabbiSchema>;

// A single lesson can have several formats. Playback URLs stay out of public metadata.
const recording = z.strictObject({ durationSeconds: z.int().positive() });
export const lessonFormatsSchema = z
  .strictObject({
    written: z.strictObject({ html: text }).optional(),
    audio: recording.optional(),
    video: recording.optional(),
  })
  .refine(
    ({ written, audio, video }) => Boolean(written || audio || video),
    "A lesson must have at least one format",
  );
export type LessonFormats = z.infer<typeof lessonFormatsSchema>;

function normalize(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\p{M}״׳“”‘’"']/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Each query term can match a different field, in any order. */
export function matches(query: string, ...fields: string[]): boolean {
  const terms = normalize(query);
  if (!terms) return true;
  const haystack = normalize(fields.join(" "));
  return terms.split(" ").every((term) => haystack.includes(term));
}

function hebrewNumeral(value: number): string {
  const number = value % 1000 || Math.floor(value / 1000);
  const last = number % 100;
  const hundreds =
    "ת".repeat(Math.floor(number / 400)) +
    "קרש".charAt(Math.floor((number % 400) / 100) - 1);
  const special = last === 15 ? "טו" : last === 16 ? "טז" : "";
  const letters =
    hundreds +
    (special ||
      "יכלמנסעפצ".charAt(Math.floor(last / 10) - 1) +
        "אבגדהוזחט".charAt((last % 10) - 1));
  return letters.length === 1
    ? letters + "׳"
    : letters.slice(0, -1) + "״" + letters.slice(-1);
}

/** The civil date in Jerusalem, including the Hebrew leap month where applicable. */
export function hebrewDate(date: Date, locale: Locale): string {
  const formatter = new Intl.DateTimeFormat(locale, {
    calendar: "hebrew",
    timeZone: "Asia/Jerusalem",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  if (locale === "en") return formatter.format(date);
  return formatter
    .formatToParts(date)
    .map(({ type, value }) =>
      type === "day" || type === "year" ? hebrewNumeral(Number(value)) : value,
    )
    .join("");
}
