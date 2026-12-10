"use client";

import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

type StoryKey = "catalog" | "cart" | "saved" | "achievement" | "classes" | "contact";
type ProjectKey = "market" | "barber";

const stories: Record<ProjectKey, Partial<Record<StoryKey, Record<"uz" | "en" | "ru", { eyebrow: string; title: string; body: string; alt: string }>>>> = {
  market: {
    catalog: {
      uz: { eyebrow: "AFZAL MARKET / KATALOG", title: "Kerakli mahsulotni topish oson.", body: "Katalog sahifasida mahsulotlar qidiruvi, bo‘lim bo‘yicha filtrlash va saralash bir joyga jamlangan. Har bir mahsulot kartasidan uni savatga qo‘shish, taqqoslash yoki saqlab qo‘yish mumkin.", alt: "Afzal Market mahsulot katalogi, filtrlar va mahsulot kartalari" },
      en: { eyebrow: "AFZAL MARKET / CATALOG", title: "Finding the right product, made simple.", body: "The catalog brings search, category filters and sorting into one place. Product cards also expose the key actions: add to cart, compare and save for later.", alt: "Afzal Market product catalog with filters and product cards" },
      ru: { eyebrow: "AFZAL MARKET / КАТАЛОГ", title: "Нужный товар легко найти.", body: "В каталоге объединены поиск, фильтры по категориям и сортировка. В карточке товара доступны основные действия: добавить в корзину, сравнить или сохранить.", alt: "Каталог Afzal Market с фильтрами и карточками товаров" },
    },
    cart: {
      uz: { eyebrow: "AFZAL MARKET / SAVAT", title: "Xaridni boshqarish — telefon ekranida ham qulay.", body: "Mobil savat tanlangan mahsulotlarni, miqdorni va jami qiymatni ko‘rsatadi. Foydalanuvchi sonini o‘zgartirishi yoki mahsulotni ro‘yxatdan olib tashlashi mumkin.", alt: "Afzal Market mobil savat sahifasi, mahsulotlar va miqdor boshqaruvi" },
      en: { eyebrow: "AFZAL MARKET / CART", title: "A clear checkout flow on mobile.", body: "The mobile cart keeps selected items, quantities and line totals visible. Shoppers can adjust quantities or remove an item directly from the list.", alt: "Afzal Market mobile cart with products and quantity controls" },
      ru: { eyebrow: "AFZAL MARKET / КОРЗИНА", title: "Управление покупками на мобильном.", body: "Мобильная корзина показывает выбранные товары, количество и стоимость позиций. Количество можно изменить, а товар — удалить прямо из списка.", alt: "Мобильная корзина Afzal Market с товарами и управлением количеством" },
    },
    saved: {
      uz: { eyebrow: "AFZAL MARKET / SAQLANGANLAR", title: "Yoqtirgan mahsulotlar keyin uchun saqlanadi.", body: "Saqlangan tanlovlar sahifasi yurakcha orqali belgilangan mahsulotlarni alohida ro‘yxatda ko‘rsatadi. Bu xaridni keyin davom ettirish uchun qulay.", alt: "Afzal Market saqlangan mahsulotlar sahifasi" },
      en: { eyebrow: "AFZAL MARKET / SAVED ITEMS", title: "Keep favourites for later.", body: "The saved-items view collects products marked with the heart action into a dedicated list, making it easier to return to a future purchase.", alt: "Afzal Market saved products page" },
      ru: { eyebrow: "AFZAL MARKET / ИЗБРАННОЕ", title: "Понравившиеся товары остаются под рукой.", body: "Отмеченные значком сердца товары собираются в отдельном списке. К нему удобно вернуться, когда покупку нужно продолжить позже.", alt: "Страница избранных товаров Afzal Market" },
    },
  },
  barber: {
    achievement: {
      uz: { eyebrow: "SHUHRAT / YUTUQLAR", title: "Mahorat aniq natijalar bilan ko‘rsatilgan.", body: "Sayt alohida yutuqni katta tipografika va voqea tafsilotlari orqali taqdim etadi: 2021-yil 13-noyabr kuni Toshkentda 10 soat ichida 110 ta soch turmagi. Bu bo‘lim portfolio ichida kasbiy tajribani ajratib ko‘rsatadi.", alt: "Shuhrat Ismatillayevning 10 soatda 110 ta soch turmagi yutug‘i sahifasi" },
      en: { eyebrow: "SHUHRAT / ACHIEVEMENTS", title: "A measurable achievement takes centre stage.", body: "The site presents a milestone through bold typography and event details: 110 haircuts in 10 hours in Tashkent on 13 November 2021. It gives the portfolio a concrete proof point for professional experience.", alt: "Shuhrat Ismatillayev achievement page showing 110 haircuts in 10 hours" },
      ru: { eyebrow: "SHUHRAT / ДОСТИЖЕНИЯ", title: "Профессиональный результат — в центре внимания.", body: "Отдельное достижение раскрывается через крупную типографику и детали события: 110 стрижек за 10 часов в Ташкенте 13 ноября 2021 года. Это конкретно подчёркивает профессиональный опыт в портфолио.", alt: "Страница достижения Шухрата Исматиллаева: 110 стрижек за 10 часов" },
    },
    classes: {
      uz: { eyebrow: "SHUHRAT / MASTERCLASS", title: "Ta’lim yo‘nalishi alohida ko‘rsatilgan.", body: "Masterclass sahifasi sartaroshlik jarayoni va ta’lim yo‘nalishini tanishtiradi. Skrinshotda sanalar va ro‘yxatdan o‘tish tafsilotlari hali tasdiqlanmagani, qo‘shimcha ma’lumot uchun Instagram orqali bog‘lanish kerakligi ochiq aytilgan.", alt: "Shuhrat masterclass sahifasining mobil ko‘rinishi" },
      en: { eyebrow: "SHUHRAT / MASTERCLASSES", title: "Education has its own clear destination.", body: "The masterclass page introduces the education offer and shows the barbering process. It is transparent that dates and enrolment details are not yet confirmed, directing visitors to Instagram for current information.", alt: "Mobile view of Shuhrat's masterclass information page" },
      ru: { eyebrow: "SHUHRAT / МАСТЕР-КЛАССЫ", title: "Обучение выделено в отдельное направление.", body: "Страница знакомит с обучением и самим процессом работы барбера. На скриншоте прямо указано, что даты и запись ещё не подтверждены; за актуальной информацией предлагается обращаться через Instagram.", alt: "Мобильная версия страницы мастер-классов Shuhrat" },
    },
    contact: {
      uz: { eyebrow: "SHUHRAT / ALOQA", title: "Professional murojaatlar uchun aniq kanal.", body: "Aloqa sahifasi bron qilish, hamkorlik, ta’lim va media so‘rovlari uchun Instagram profilini asosiy kanal sifatida ko‘rsatadi. Tasdiqlanmagan telefon yoki manzil ma’lumotlari kiritilmagan.", alt: "Shuhrat saytining mobil aloqa sahifasi va Instagram havolasi" },
      en: { eyebrow: "SHUHRAT / CONTACT", title: "One clear channel for professional enquiries.", body: "The contact page points booking, collaboration, education and media enquiries to the public Instagram profile. Unconfirmed phone numbers or business addresses are not presented as facts.", alt: "Mobile contact page on Shuhrat's website with Instagram link" },
      ru: { eyebrow: "SHUHRAT / КОНТАКТЫ", title: "Понятный канал для деловых обращений.", body: "Для записи, сотрудничества, вопросов об обучении и медиа-запросов страница указывает публичный профиль Instagram. Неподтверждённые телефоны и адреса не добавлены.", alt: "Мобильная страница контактов сайта Shuhrat со ссылкой на Instagram" },
    },
  },
};

const imageSources: Record<StoryKey, string> = {
  catalog: "/images/market/afzal-catalog.webp",
  cart: "/images/market/afzal-cart.webp",
  saved: "/images/market/afzal-saved.webp",
  achievement: "/images/barber/barber-achievement.webp",
  classes: "/images/barber/barber-classes-mobile.webp",
  contact: "/images/barber/barber-contact-mobile.webp",
};

export function ProjectNarrativeImage({ project, story, imageSide = "left" }: { project: ProjectKey; story: StoryKey; imageSide?: "left" | "right" }) {
  const { locale } = useTranslation();
  const copy = stories[project][story]?.[locale] ?? stories[project][story]?.en;
  if (!copy) return null;
  const isMobile = story === "cart" || story === "saved" || story === "classes" || story === "contact";
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <Section className="py-10 sm:py-14">
      <Container size="narrow">
        <div className={("grid items-center gap-8 md:gap-12 ") + (isMobile ? "md:grid-cols-[0.8fr_1.2fr]" : "md:grid-cols-[1.2fr_0.8fr]")}>
          <div className={imageSide === "right" ? "md:order-2" : ""}>
            {isMobile ? (
              <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-[24px] border border-line bg-surface p-2 shadow-[0_24px_70px_rgba(0,0,0,0.16)]">
                <div className="relative aspect-[0.42] overflow-hidden rounded-[17px] bg-surface-2">
                  <Image src={basePath + imageSources[story]} alt={copy.alt} fill sizes="(max-width: 768px) 70vw, 250px" className="object-contain object-top" />
                </div>
              </div>
            ) : (
              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-line bg-surface p-2 shadow-[0_24px_70px_rgba(0,0,0,0.12)]">
                <div className="relative h-full w-full overflow-hidden rounded-[15px] bg-surface-2">
                  <Image src={basePath + imageSources[story]} alt={copy.alt} fill sizes="(max-width: 768px) 92vw, 700px" className="object-contain object-top" />
                </div>
              </div>
            )}
          </div>
          <div className={imageSide === "right" ? "md:order-1" : ""}>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{copy.eyebrow}</p>
            <h2 className="mt-4 font-heading text-2xl font-semibold leading-tight tracking-[-0.04em] text-text sm:text-3xl">{copy.title}</h2>
            <p className="mt-4 text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">{copy.body}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
