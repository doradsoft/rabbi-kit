import type { Rabbi, Resource } from "@rabbi-kit/core";
export interface Edition {
  rabbi: Rabbi;
  theme: string;
  features: [string, ...string[]];
  searchPlaceholder?: string;
  reflection?: { text: string; reference: string; sourceLabel?: string };
  book: string;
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
