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
      barhaim: route("orchard" + suffix),
      lior: route("woodcut" + suffix),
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
export const Orchard: Story = {
  args: { current: "barhaim", ...routes("he", "orchard") },
};
export const Woodcut: Story = {
  args: { current: "lior", ...routes("he", "woodcut") },
};
export const OrchardEnglish: Story = {
  args: { current: "barhaim", ...routes("en", "orchard") },
};
export const WoodcutEnglish: Story = {
  args: { current: "lior", ...routes("en", "woodcut") },
};
