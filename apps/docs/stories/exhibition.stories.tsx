import { Exhibition } from "@rabbi-kit/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { editions } from "../../site/catalog";

const route = (name: string) =>
  "iframe.html?viewMode=story&id=rabbi-kit-exhibition--" + name;

const meta = {
  title: "Rabbi Kit/Exhibition",
  component: Exhibition,
  args: {
    editions,
    urls: {
      hub: route("hub"),
      barhaim: route("bar-haim"),
      lior: route("lior"),
    },
  },
} satisfies Meta<typeof Exhibition>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Hub: Story = { name: "אתרי הרבנים" };
export const BarHaim: Story = {
  name: "הרב נתן שמעון בר חיים",
  args: { current: "barhaim" },
};
export const Lior: Story = { name: "הרב דוב ליאור", args: { current: "lior" } };
