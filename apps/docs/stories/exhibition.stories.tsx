import { Exhibition } from "@rabbi-kit/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { editions } from "../../site/catalog";

function routes(locale: "he" | "en", story = "") {
  const route = (name: string) =>
    "iframe.html?viewMode=story&id=rabbi-kit-exhibition--" + name;
  const languageUrl = route(
    story
      ? story + (locale === "he" ? "-english" : "")
      : locale === "he"
        ? "english"
        : "hebrew",
  );
  const suffix = locale === "he" ? "" : "-english";
  return {
    locale,
    languageUrl,
    urls: {
      hub: route(locale === "he" ? "hebrew" : "english"),
      barhaim: route("optics" + suffix),
      lior: route("hebron" + suffix),
    },
  };
}

const meta = {
  title: "Rabbi Kit/Exhibition",
  component: Exhibition,
  args: {
    editions,
    ...routes("he"),
  },
} satisfies Meta<typeof Exhibition>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Hebrew: Story = {};
export const English: Story = { args: routes("en") };
export const Optics: Story = {
  args: { current: "barhaim", ...routes("he", "optics") },
};
export const Hebron: Story = {
  args: { current: "lior", ...routes("he", "hebron") },
};
export const OpticsEnglish: Story = {
  args: { current: "barhaim", ...routes("en", "optics") },
};
export const HebronEnglish: Story = {
  args: { current: "lior", ...routes("en", "hebron") },
};
