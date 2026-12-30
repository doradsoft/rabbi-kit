import { rabbiSchema } from "@rabbi-kit/core";
import type { Edition } from "@rabbi-kit/react";

export const editions: [Edition, Edition] = [
  {
    theme: "orchard",
    art: {
      cover: "/art/barhaim-cover.webp",
      panorama: "/art/barhaim.webp",
      illustrations: "/art/triptych.webp",
    },
    features: ["balak", "hanukkah-5787", "kiddush"],
    introduction: {
      he: "במכון לב בירושלים חיבר הרב את עומק העיון לחום החסידות והצמיח תלמידי חכמים בלב העשייה בישראל.",
      en: "At Jerusalem’s Machon Lev, he brought Hasidic warmth to rigorous study, raising Torah scholars who carry their learning into Israel’s workplaces.",
    },
    reflection: {
      reference: {
        he: "פרשת בלק  ·  במדבר כ״ג, כ״א",
        en: "Balak  ·  Numbers 23:21",
      },
      text: {
        he: "בלעם בא לחפש פגם בישראל, ומפיו יצאו המילים ״לא הביט אָוֶן ביעקב״. הרב בר חיים שואל מה השבח לישראל בכך שהקב״ה מוחל להם. התשובה טמונה במבט עצמו. בלעם חיפש על מה לקטרג, ונאלץ לתאר איך הקב״ה מביט בישראל כאב רחמן המביט בבנו.",
        en: "Balaam set out to find fault with Israel, yet he described God overlooking Jacob’s wrongs. Rabbi Bar Haim asks how divine forgiveness can count as praise of Israel. The answer lies in the relationship Balaam had to acknowledge. Where he sought grounds for accusation, God looked upon Israel with a father’s tenderness.",
      },
    },
    prefix: { he: "הרב נתן שמעון", en: "Rabbi Natan Shimon" },
    headline: { he: "בר חיים", en: "Bar Haim" },
    book: { he: "הגיון לבב", en: "Hegyon Levav" },
    bioHref:
      "https://www.machonso.org/hamaayan/?gilayon=38&id=1169#:~:text=מאורות%20נתן",
    rabbi: rabbiSchema.parse({
      id: "barhaim",
      name: { he: "הרב נתן שמעון בר חיים", en: "Rabbi Natan Shimon Bar Haim" },
      location: { he: "מכון לב, ירושלים", en: "Machon Lev, Jerusalem" },
      bio: {
        he: "במשך עשרות שנים עמד הרב נתן שמעון בר חיים בראש בית המדרש של מכון לב בירושלים. תלמידיו למדו אצלו כיצד להעמיד את התורה במרכז חייהם גם בצאתם לעבודה. את עיוניו בפרשות השבוע ובמועדים כינס בספרי ״הגיון לבב״, ואת חידושיו בגמרא ובהלכה כתב לתלמידיו ולמשפחתו בספר ״מאורות נתן״.",
        en: "For decades, Rabbi Natan Shimon Bar Haim led the beit midrash at Machon Lev in Jerusalem. His students learned to keep Torah at the center of their professional lives. He collected his teachings on the weekly portion and the festivals in Hegyon Levav, and wrote Me’orot Natan on Talmud and halakha for his students and family.",
      },
      portrait: "/portraits/barhaim.webp",
      resources: [
        {
          id: "balak",
          title: {
            he: "מה ראה בלעם בישראל?",
            en: "What did Balaam see in Israel?",
          },
          format: "read",
          href: "https://www.inn.co.il/news/301529",
          source: "הגיון לבב • סקירת הרב יואל קטן",
          keywords:
            "פרשת השבוע בלק הגיון לבב במדבר ערוץ שבע Balak Balaam Numbers",
        },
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
    theme: "woodcut",
    art: {
      cover: "/art/lior-cover.webp",
      panorama: "/art/lior.webp",
      illustrations: "/art/marks.webp",
    },
    features: ["land-settlement", "land-torah", "land-tel-aviv"],
    introduction: {
      he: "בארץ ישראל, אפילו יש לאדם פרנסה, בפעולת הבניין עצמה יש מצווה.",
      en: "In the Land of Israel, even if a person already has a livelihood, building is itself a mitzvah.",
    },
    prefix: { he: "הרב", en: "Rabbi" },
    headline: { he: "דוב ליאור", en: "Dov Lior" },
    book: { he: "דבר חברון", en: "Dvar Hebron" },
    bioHref: "https://www.rabanim.org/crew",
    rabbi: rabbiSchema.parse({
      id: "lior",
      name: { he: "הרב דוב ליאור", en: "Rabbi Dov Lior" },
      location: { he: "קריית ארבע, חברון", en: "Kiryat Arba, Hebron" },
      bio: {
        he: "הרב ליאור כיהן כרב קריית ארבע וחברון וכראש ישיבת ניר. תשובותיו בהלכה נדפסו בסדרת ״דבר חברון״ על ארבעת חלקי השולחן ערוך. בעיונו בדברי הרמב״ן על יישוב ארץ ישראל הוא מבחין בין חובת היחיד לדור בארץ ובין חובת הציבור לרשת אותה.",
        en: "Rabbi Lior served as rabbi of Kiryat Arba and Hebron and headed Yeshivat Nir. His Dvar Hebron series covers all four sections of the Shulchan Aruch. In his reading of Ramban, he distinguishes the individual’s duty to live in the Land of Israel from the nation’s duty to take possession of it.",
      },
      portrait: "/portraits/lior.webp",
      resources: [
        {
          id: "land-settlement",
          title: {
            he: "מצוות יישוב ארץ ישראל וכיבושה",
            en: "The mitzvah of settling and conquering the Land of Israel",
          },
          format: "read",
          href: "https://www.yeshiva.org.il/midrash/11261",
          source: "אתר ישיבה",
          keywords:
            "ישוב הארץ ירושת הארץ רמב״ן רמב״ם ריבונות חקלאות הפרחת השממה אייר תשס״ט Ramban Rambam sovereignty agriculture Yeshiva",
        },
        {
          id: "land-torah",
          title: {
            he: "חיזוק לומדי התורה ומצוות יישוב ארץ ישראל",
            en: "Torah study and settling the Land of Israel",
          },
          format: "watch",
          href: "https://www.youtube.com/watch?v=V4L-OM2u8hs",
          source: "YouTube",
          keywords:
            "ישיבת רועה ישראל יצהר לימוד תורה ישוב הארץ ביטחון Yitzhar Yeshivat Ro’eh Yisrael security",
        },
        {
          id: "land-tel-aviv",
          title: {
            he: "האם מקיימים מצוות יישוב הארץ גם בתל אביב?",
            en: "Does living in Tel Aviv fulfill the mitzvah of settling the land?",
          },
          format: "qa",
          href: "https://www.yeshiva.org.il/ask/54743",
          source: "אתר ישיבה",
          keywords:
            "ארץ ישראל ישוב הארץ ערים מיושבות מגורים התיישבות נגב הפרחת השממה Land of Israel cities settlement Negev Yeshiva",
        },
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
