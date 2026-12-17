window.NEFT_LOCALES = window.NEFT_LOCALES || {};

(function registerUzbekLocale() {
  const messages = {
    htmlLang: "uz-Latn",
    skipLink: "Asosiy mazmunga o‘tish",
    brandHome: "NEFT bosh sahifasi",
    primaryNav: "Asosiy navigatsiya",
    mobileNav: "Mobil navigatsiya",
    openNav: "Navigatsiyani ochish",
    closeNav: "Navigatsiyani yopish",
    primaryLinks: ["Neft sanoati", "NEFT Earth", "Tabiat", "Energetika", "Ilm"],
    petroleumMenu: "Neft bo‘limlari",
    searchPlaceholder: "Qidirish...",
    explore: "Kashf etish",
    mobileLinks: [
      "Neft platformasi",
      "NEFT Earth",
      "Tabiat",
      "Energetika",
      "Ilm va tadqiqot",
      "Yangiliklar",
      "Tashkilotlar",
      "Ta’lim"
    ],
    footerDescription:
      "Yer, uning tabiiy resurslari va kelajagini shakllantirayotgan g‘oyalar haqida yagona bilim makoni.",
    about: "NEFT haqida",
    footerBottom:
      " NEFT — rivojlanayotgan loyiha. Ma’lumot manbalari bosqichma-bosqich ulanadi.",
    sources: "Manbalar va metodologiya"
  };

  const pairs = {
    А: "A", а: "a", Б: "B", б: "b", В: "V", в: "v", Г: "G", г: "g",
    Д: "D", д: "d", Ё: "Yo", ё: "yo", Ж: "J", ж: "j", З: "Z", з: "z",
    И: "I", и: "i", Й: "Y", й: "y", К: "K", к: "k", Л: "L", л: "l",
    М: "M", м: "m", Н: "N", н: "n", О: "O", о: "o", П: "P", п: "p",
    Р: "R", р: "r", С: "S", с: "s", Т: "T", т: "t", У: "U", у: "u",
    Ф: "F", ф: "f", Х: "X", х: "x", Ц: "Ts", ц: "ts", Ч: "Ch", ч: "ch",
    Ш: "Sh", ш: "sh", Щ: "Shch", щ: "shch", Ы: "I", ы: "i", Э: "E", э: "e",
    Ю: "Yu", ю: "yu", Я: "Ya", я: "ya", Ў: "Oʻ", ў: "oʻ", Қ: "Q", қ: "q",
    Ғ: "Gʻ", ғ: "gʻ", Ҳ: "H", ҳ: "h", Ь: "", ь: ""
  };

  function isUpperLetter(value) {
    return Boolean(value) && value !== value.toLowerCase() && value === value.toUpperCase();
  }

  function transliterate(value) {
    const characters = Array.from(String(value ?? ""));
    return characters.map((character, index) => {
      const next = characters[index + 1] || "";
      const allCaps = isUpperLetter(character) && isUpperLetter(next);

      if (character === "Е" || character === "е") {
        const previous = characters[index - 1] || "";
        const startsWord =
          !previous || !/[\p{L}\p{N}]/u.test(previous) || /[ЪъЬь]/.test(previous);
        if (!startsWord) return character === "Е" ? "E" : "e";
        return character === "Е" ? (allCaps ? "YE" : "Ye") : "ye";
      }

      if (character === "Ъ" || character === "ъ") {
        const previous = characters[index - 1] || "";
        const followsConsonant =
          /[БбВвГгДдЖжЗзЙйКкЛлМмНнПпРрСсТтФфХхЦцЧчШшЩщҚқҒғҲҳ]/.test(previous);
        return followsConsonant ? (character === "Ъ" ? "Y" : "y") : "ʼ";
      }

      const mapped = pairs[character];
      if (!mapped || !allCaps) return mapped ?? character;
      if (character === "Ё") return "YO";
      if (character === "Ц") return "TS";
      if (character === "Ч") return "CH";
      if (character === "Ш") return "SH";
      if (character === "Щ") return "SHCH";
      if (character === "Ю") return "YU";
      if (character === "Я") return "YA";
      return mapped;
    }).join("");
  }

  function normalizeSearchText(value) {
    return transliterate(value)
      .toLocaleLowerCase("uz-Latn")
      .normalize("NFKD")
      .replace(/[ʻʼ’‘`´']/g, "")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }

  window.NEFT_LOCALES.uz = {
    messages,
    transliterate,
    normalizeSearchText
  };
})();
