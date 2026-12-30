import { rabbiSchema } from "@rabbi-kit/core";
import type { Edition } from "@rabbi-kit/react";

export const editions: [Edition, Edition] = [
  {
    theme: "optics",
    prefix: { he: "הרב נתן שמעון", en: "Rabbi Natan Shimon" },
    headline: { he: "בר חיים", en: "Bar Haim" },
    book: { he: "הגיון לבב", en: "Hegyon Levav" },
    bioHref: "https://www.inn.co.il/news/301529",
    rabbi: rabbiSchema.parse({
      id: "barhaim",
      name: { he: "הרב נתן שמעון בר חיים", en: "Rabbi Natan Shimon Bar Haim" },
      location: { he: "מכון לב, ירושלים", en: "Machon Lev, Jerusalem" },
      bio: {
        he: "הרב בר חיים עמד בראש בית המדרש של מכון לב בירושלים. ספרו ״הגיון לבב״ עוסק בפרשות השבוע, ו״מאורות נתן״ בסוגיות הגמרא ובבירורי הלכה.",
        en: "Rabbi Bar Haim led the beit midrash at Machon Lev in Jerusalem. He wrote Hegyon Levav on the weekly Torah portion and Me’orot Natan on Talmud and Jewish law.",
      },
      portrait: "/portraits/barhaim.webp",
      resources: [
        {
          id: "hanukkah-5787",
          title: {
            he: "שיחה לחנוכה בכנס בוגרי מכון לב",
            en: "Hanukkah at the Machon Lev alumni gathering",
          },
          format: "watch",
          href: "https://www.youtube.com/watch?v=uLP0ruyX1xQ",
          source: "YouTube",
          keywords:
            "מועדים פתח תקווה כסלו תשפ״ז Chanukah Petah Tikva Kislev 5787",
        },
        {
          id: "confession",
          title: {
            he: "הווידוי וי״ג מידות ביום הכיפורים",
            en: "Confession and the Thirteen Attributes on Yom Kippur",
          },
          format: "watch",
          href: "https://www.youtube.com/watch?v=7auYaKA_6FA",
          source: "YouTube",
          keywords:
            "תשובה וידוי רחמים ימים נוראים תשרי תשפ״ז repentance mercy Tishrei 5787",
        },
        {
          id: "rosh-hashanah",
          title: {
            he: "שיחה לקראת ראש השנה",
            en: "Preparing for Rosh Hashanah",
          },
          format: "watch",
          href: "https://www.youtube.com/watch?v=DOSW2oXg2j8",
          source: "YouTube",
          keywords: "ימים נוראים אלול תשפ״ג High Holidays Elul 5783",
        },
        {
          id: "eighth-candle",
          title: {
            he: "נר שמיני של חנוכה",
            en: "The eighth night of Hanukkah",
          },
          format: "watch",
          href: "https://www.youtube.com/watch?v=Q05a23oI7YY",
          source: "YouTube",
          keywords:
            "מועדים פתח תקווה בוגרי מכון לב תשפ״ג Chanukah Petah Tikva alumni 5783",
        },
        {
          id: "kiddush",
          title: {
            he: "בירורי הלכה בענייני קידוש",
            en: "The laws of Kiddush",
          },
          format: "read",
          href: "https://asif.co.il/wpfb-file/ברורי-הלכה-בעניני-קדוש/",
          source: "אסיף",
          keywords:
            "שבת פסחים קידוש במקום סעודה תשמ״ט Shabbat Pesachim meal Asif",
        },
        {
          id: "synagogue",
          title: {
            he: "סתירת ובניין בית כנסת",
            en: "Demolishing and rebuilding a synagogue",
          },
          format: "read",
          href: "https://asif.co.il/wpfb-file/סתירת-ובנין-בית-כנסת/",
          source: "אסיף",
          keywords: "גמרא בבא בתרא הלכה תשנ״ב Talmud Bava Batra Asif",
        },
        {
          id: "protection",
          title: {
            he: "רבנן אינן זקוקים לשמירה – האמנם וכיצד?",
            en: "Do Torah scholars need protection?",
          },
          format: "read",
          href: "https://asif.co.il/wpfb-file/רבנן-אינן-זקוקים-לשמירה-האמנם-וכיצד/",
          source: "אסיף",
          keywords:
            "בבא בתרא תלמידי חכמים נטירותא תשס״ג Bava Batra Talmud Asif",
        },
        {
          id: "sanhedrin",
          title: {
            he: "בסוגיית ״דאמדוהו למיתה״",
            en: "When an injury is judged fatal",
          },
          format: "read",
          href: "https://asif.co.il/wpfb-file/בסוגיא-דאמדוהו-למיתה/",
          source: "אסיף",
          keywords: "סנהדרין גמרא אומדן תשמ״ד Sanhedrin Talmud Asif",
        },
      ],
    }),
  },
  {
    theme: "hebron",
    prefix: { he: "הרב", en: "Rabbi" },
    headline: { he: "דוב ליאור", en: "Dov Lior" },
    book: { he: "דבר חברון", en: "Dvar Hebron" },
    bioHref: "https://www.rabanim.org/crew",
    rabbi: rabbiSchema.parse({
      id: "lior",
      name: { he: "הרב דוב ליאור", en: "Rabbi Dov Lior" },
      location: { he: "קריית ארבע, חברון", en: "Kiryat Arba, Hebron" },
      bio: {
        he: "הרב ליאור כיהן כרב קריית ארבע וחברון וכראש ישיבת ניר. תשובותיו בהלכה נדפסו בסדרת ״דבר חברון״ על ארבעת חלקי השולחן ערוך.",
        en: "Rabbi Lior served as rabbi of Kiryat Arba and Hebron and headed Yeshivat Nir. His Dvar Hebron series covers all four sections of the Shulchan Aruch.",
      },
      portrait: "/portraits/lior.webp",
      resources: [
        {
          id: "blessings",
          title: {
            he: "פרשת עקב – הלכות ברכות",
            en: "Ekev and the laws of blessings",
          },
          format: "watch",
          href: "https://www.youtube.com/watch?v=5kyburbTmbk",
          source: "YouTube",
          keywords:
            "פרשת השבוע דברים הודאה שבח Torah portion Deuteronomy gratitude",
        },
        {
          id: "seder",
          title: { he: "הלכות ליל הסדר", en: "The laws of the Seder" },
          format: "watch",
          href: "https://www.youtube.com/watch?v=_VDK_-85jwE",
          source: "YouTube",
          keywords: "מועדים פסח ניסן תשפ״ו Passover Pesach Nisan 5786",
        },
        {
          id: "toldot",
          title: { he: "פרשת תולדות", en: "Parashat Toldot" },
          format: "watch",
          href: "https://www.youtube.com/watch?v=J8ewq2fv9o8",
          source: "YouTube",
          keywords: "פרשת השבוע בראשית Torah portion Genesis",
        },
        {
          id: "purim",
          title: {
            he: "הלכות פורים – מגילה וסעודה",
            en: "Purim, the Megillah and the festive meal",
          },
          format: "watch",
          href: "https://www.youtube.com/watch?v=Y-KxonHKVfo",
          source: "YouTube",
          keywords:
            "מועדים אדר ערים מוקפות פורים משולש Adar Esther walled cities",
        },
        {
          id: "shabbat-breakfast",
          title: {
            he: "האם מותר לטעום לפני שחרית בשבת?",
            en: "May I eat before Shabbat morning prayers?",
          },
          format: "qa",
          section: "oc",
          href: "https://www.yeshiva.org.il/ask/51101",
          source: "אתר ישיבה",
          keywords:
            "אורח חיים או״ח קידוש תפילה Orach Chaim Kiddush Shacharit Yeshiva",
        },
        {
          id: "utensils",
          title: {
            he: "האם קולפן ופותחן קופסאות טעונים טבילה?",
            en: "Do peelers and can openers need immersion?",
          },
          format: "qa",
          section: "yd",
          href: "https://www.yeshiva.org.il/ask/50254",
          source: "אתר ישיבה",
          keywords:
            "יורה דעה יו״ד טבילת כלים כשרות מטבח Yoreh Deah kitchen utensils kashrut Yeshiva",
        },
        {
          id: "ring",
          title: {
            he: "טבעת קידושין מזהב או מכסף?",
            en: "A gold or silver wedding ring?",
          },
          format: "qa",
          section: "eh",
          href: "https://www.yeshiva.org.il/ask/53989",
          source: "אתר ישיבה",
          keywords:
            "אבן העזר אה״ע חופה חתונה נישואין Even HaEzer marriage kiddushin Yeshiva",
        },
        {
          id: "lost-property",
          title: {
            he: "השבת אבדה כשזהות הבעלים מוטלת בספק",
            en: "Returning lost property when ownership is uncertain",
          },
          format: "qa",
          section: "cm",
          href: "https://www.yeshiva.org.il/ask/50463",
          source: "אתר ישיבה",
          keywords:
            "חושן משפט חו״מ השבת אבידה מציאה משקפי שמש Choshen Mishpat lost and found sunglasses Yeshiva",
        },
      ],
    }),
  },
];
