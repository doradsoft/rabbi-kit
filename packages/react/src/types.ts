import type { Rabbi, Resource } from "@rabbi-kit/core";
export interface Edition {
  rabbi: Rabbi;
  theme: "study" | "hebron";
  features: [string, ...string[]];
  chapters?: { title: string; pages: [string, string] }[];
  campusFilm?: Resource;
  seasons?: string[];
  letter?: { text: string; href: string };
  reflection?: { text: string; reference: string };
  book: string;
  bioHref: string;
}
export interface DirectoryProps {
  editions: [Edition, Edition];
  urls: Record<string, string>;
  current?: string;
}
export const labels = {
  read: "מאמרים",
  watch: "שיעורים",
  qa: "שו״ת",
  listen: "הקלטות",
} satisfies Record<Resource["format"], string>;
export const sections = {
  oc: "אורח חיים",
  yd: "יורה דעה",
  eh: "אבן העזר",
  cm: "חושן משפט",
} satisfies Record<NonNullable<Resource["section"]>, string>;
export type Actions = { open: (item: Resource) => void };
