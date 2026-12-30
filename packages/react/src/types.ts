import type { Localized, Locale, Rabbi, Resource } from "@rabbi-kit/core";

export interface Edition {
  rabbi: Rabbi;
  theme: "orchard" | "woodcut";
  art: { cover: string; panorama: string; illustrations: string };
  introduction: Localized;
  features: [string, string, string];
  reflection?: { text: Localized; reference: Localized };
  prefix: Localized;
  headline: Localized;
  book: Localized;
  bioHref: string;
}

export interface DirectoryProps {
  locale: Locale;
  editions: [Edition, Edition];
  /** Route for the hub and each rabbi ID. */
  urls: Record<string, string>;
  languageUrl: string;
  current?: string;
}

export const labels = {
  watch: { he: "שיעורים", en: "Lessons" },
  read: { he: "מאמרים", en: "Articles" },
  listen: { he: "הקלטות", en: "Recordings" },
  qa: { he: "שו״ת", en: "Q&A" },
} satisfies Record<Resource["format"], Localized>;

export const sections = {
  oc: { he: "אורח חיים", en: "Orach Chaim" },
  yd: { he: "יורה דעה", en: "Yoreh De’ah" },
  eh: { he: "אבן העזר", en: "Even HaEzer" },
  cm: { he: "חושן משפט", en: "Choshen Mishpat" },
} satisfies Record<NonNullable<Resource["section"]>, Localized>;
