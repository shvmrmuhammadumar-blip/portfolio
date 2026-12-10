export const site = {
  name: "Muhammadumar Shermuhammadov",
  role: "Junior Fullstack Developer",
  tagline: "Building useful digital products with code.",
  location: "Tashkent, Uzbekistan",
  timezone: "UTC+5",
  available: true,
  email: "shvmrmuhammadumar@gmail.com",
  phone: "+998944190951",
  phoneDisplay: "+998 94 419 09 51",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://shvmrmuhammadumar-blip.github.io/portfolio").replace(/\/$/, ""),
  description:
    "Portfolio of Muhammadumar Shermuhammadov, a junior full-stack developer building useful websites and digital products.",
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/shvmrmuhammadumar-blip", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/sh_umarov_10/", icon: "instagram" },
  { label: "Telegram", href: "https://t.me/Shermukhammadov_M", icon: "telegram" },
  { label: "Email", href: "mailto:shvmrmuhammadumar@gmail.com", icon: "mail" },
  { label: "Phone", href: "tel:+998944190951", icon: "phone" },
] as const;
