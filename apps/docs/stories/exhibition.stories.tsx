import { Site, SourceLink, rabbiSchema, type Edition } from "@rabbi-kit/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const edition: Edition = {
  theme: "demo",
  book: "בית המדרש",
  features: ["chapter"],
  rabbi: rabbiSchema.parse({
    id: "demo",
    name: "בית המדרש",
    bio: "דוגמה לספריית מקורות",
    location: "ירושלים",
    resources: [
      {
        id: "chapter",
        title: "מסכת אבות, פרק א",
        format: "read",
        source: "ספריא",
        href: "https://www.sefaria.org/Pirkei_Avot.1",
      },
    ],
  }),
};
const meta = { title: "Rabbi Kit/Site" } satisfies Meta;
export default meta;
export const Library: StoryObj<typeof meta> = {
  name: "חיפוש ומקורות",
  render: () => (
    <Site
      edition={edition}
      signature={edition.book}
      links={<a href="#library">מקורות</a>}
    >
      {({ open }) => (
        <main id="library" style={{ padding: "9rem 6vw" }}>
          <h1>מקורות</h1>
          <SourceLink open={open} item={edition.rabbi.resources[0]}>
            מסכת אבות, פרק א ↗
          </SourceLink>
        </main>
      )}
    </Site>
  ),
};
