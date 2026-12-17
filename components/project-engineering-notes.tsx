import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";
import type { Locale } from "@/lib/messages";

type ProjectSlug = "lumo" | "neft" | "market" | "barber";

type Challenge = {
  title: string;
  context: string;
  decision: string;
  note: string;
};

type ProjectStory = {
  eyebrow: string;
  title: string;
  intro: string;
  architectureLabel: string;
  architectureTitle: string;
  architectureBody: string;
  challengesLabel: string;
  challenges: Challenge[];
};

const stories: Record<Locale, Record<ProjectSlug, ProjectStory>> = {
  uz: {
    lumo: {
      eyebrow: "ENGINEERING / QURILISH JARAYONI",
      title: "Bir nechta platforma, bitta izchil mahsulot.",
      intro: "LUMO oddiy landing page emas: unda feed, stories, chat, communities va media oqimlari bir mahsulot ichida ishlashi kerak. Shu sabab dizayn bilan birga holat, server ma’lumotlari va mobil/web farqlari ham hisobga olinadi.",
      architectureLabel: "ARXITEKTURA",
      architectureTitle: "Expo + React Native + Supabase",
      architectureBody: "Expo Router ekranlar va navigatsiyani boshqaradi. React Native mobil hamda web interfeysining asosini beradi. Supabase Auth, Postgres, Storage va Row Level Security autentifikatsiya, ma’lumotlar va media qatlamini ta’minlaydi. Maxfiy kalitlar client ilovaga joylanmaydi.",
      challengesLabel: "UCHRAGAN QIYINCHILIKLAR VA QARORLAR",
      challenges: [
        {
          title: "Mobil va web bir xil ishlashi",
          context: "React Native komponentlari turli ekran kengliklari va platformalarda bir xil ko‘rinmasligi mumkin. Ayrim UI xatolari web va native muhitida turlicha namoyon bo‘ladi.",
          decision: "Moslashuvchan layout, aniq breakpointlar va platformaga xos tekshiruvlardan foydalanish. Interfeys holatini komponentlar orasida aniq ajratish.",
          note: "Doimiy responsive va platformalararo sinov talab qilinadi.",
        },
        {
          title: "Supabase Auth va tarmoq barqarorligi",
          context: "CAPTCHA tokeni yetishmasligi va AuthRetryableFetchError kabi holatlar login jarayonini to‘xtatishi mumkin.",
          decision: "Autentifikatsiya konfiguratsiyasi, session holati va tarmoq so‘rovlarini alohida tekshirish; xatoni foydalanuvchiga tushunarli holatda ko‘rsatish.",
          note: "Auth va real tarmoq sharoitlaridagi sinovlar davom etadi.",
        },
        {
          title: "Media yuklash tezligi",
          context: "Avval tez tugagan upload keyinchalik uzoq vaqt Uploading holatida qolgan. Fayl yuborish va undan keyingi yozuvlar bir jarayondek ko‘rinib qolishi mumkin.",
          decision: "Storage fayl yuklashi, metadata yozilishi va UI holatini alohida kuzatish; loading, muvaffaqiyat va xato holatlarini aniq boshqarish.",
          note: "Upload samaradorligini optimallashtirish — ochiq ish yo‘nalishi.",
        },
        {
          title: "Katta kod bazasida komponentlar tartibi",
          context: "Takrorlangan DirectCallRoom deklaratsiyasi va React Native View ichidagi noto‘g‘ri text node kabi xatolar build va runtime sifatiga ta’sir qilgan.",
          decision: "Komponentlar uchun yagona manba, TypeScript tekshiruvi va platforma qoidalariga mos JSX tuzilmasini saqlash.",
          note: "Typecheck va real qurilmadagi regression testlar muhim.",
        },
      ],
    },
    neft: {
      eyebrow: "ENGINEERING / QURILISH JARAYONI",
      title: "Katta axborot tizimini bosqichma-bosqich birlashtirish.",
      intro: "NEFT neft sanoati, bozor tarixi va Yer resurslari haqidagi ma’lumotlarni yagona ko‘p tilli muhitga birlashtiradi. Asosiy vazifa — mavjud funksiyalarni yo‘qotmasdan platformani zamonaviy arxitekturaga olib o‘tish.",
      architectureLabel: "ARXITEKTURA",
      architectureTitle: "React + TypeScript + Vite + Node.js",
      architectureBody: "React/TypeScript yangi ilova qobig‘ini boshqaradi. Eski sahifa renderer vaqtinchalik moslik qatlami sifatida saqlangan. Node.js serveri tashqi OpenStreetMap/Overpass so‘rovlari uchun cheklangan proxy vazifasini bajaradi; xarita qamrovi manba ma’lumotlariga bog‘liq.",
      challengesLabel: "UCHRAGAN QIYINCHILIKLAR VA QARORLAR",
      challenges: [
        {
          title: "Eski tizimni buzmasdan migratsiya",
          context: "NEFT’da avvaldan mavjud mavzular katalogi, hash navigatsiya, bozor grafigi va xarita funksiyalari bor edi. Hammasini birdan ko‘chirish regressiya xavfini oshiradi.",
          decision: "React + TypeScript shell yaratib, legacy rendererni vaqtinchalik compatibility layer sifatida saqlash va bo‘limlarni bosqichma-bosqich ko‘chirish.",
          note: "Bu yondashuv mavjud funksiyalarni saqlab, keyingi refactor uchun yo‘l ochadi.",
        },
        {
          title: "Bozor ma’lumotlarining ishonchliligi",
          context: "Tarixiy spot narxlar va demo futures kotirovkalarini real vaqt savdo narxi deb qabul qilish xavfi bor.",
          decision: "FRED/EIA tarixiy qatorlarini demo kotirovkalardan ajratish, manba va kuzatuv sanasini ochiq ko‘rsatish.",
          note: "Platforma ma’lumotlari savdo signali yoki real-time quote sifatida ko‘rsatilmaydi.",
        },
        {
          title: "Xarita ma’lumotlari va tashqi servislar",
          context: "OpenStreetMap/Overpass ma’lumotlarining qamrovi bir xil emas; uchinchi tomon servisi vaqtincha javob bermasligi ham mumkin.",
          decision: "So‘rovlarni Node.js proxy orqali yuborish, manbani ko‘rsatish va mavjud bo‘lmagan qatlamlarni tasdiqlangan fakt sifatida bermaslik.",
          note: "NEFT Earth ayrim qatlamlari hozircha konsept; real dataset hali ulanmagan.",
        },
        {
          title: "Ko‘p tilli interfeys va RTL",
          context: "Sakkiz til, jumladan arabcha RTL yo‘nalishi, navigatsiya va komponentlar layoutiga qo‘shimcha talablar qo‘yadi.",
          decision: "Matn, navigatsiya va yo‘nalish holatini alohida boshqarish; uzun tarjimalarni turli ekranlarda tekshirish.",
          note: "Tarjima sifati va til bo‘yicha regressiya sinovlari davomiy jarayon.",
        },
      ],
    },
    market: {
      eyebrow: "ENGINEERING / QURILISH JARAYONI",
      title: "Mahsulot katalogidan xarid oqimigacha.",
      intro: "AFZAL Market foydalanuvchiga mahsulotni topish, solishtirish, saqlash va savatga qo‘shish jarayonini bitta tushunarli interfeysga yig‘adi. Hozirgi katalog demo ma’lumotlar bilan ishlaydi.",
      architectureLabel: "ARXITEKTURA",
      architectureTitle: "React + TypeScript + Vite",
      architectureBody: "Frontend React, TypeScript, Vite va React Router asosida qurilgan. 12 kategoriya va 48 namunaviy mahsulot lokal katalogdan olinadi. Express/PostgreSQL API alohida, kelajakdagi integratsiya sifatida saqlangan; demo do‘kon uni talab qilmaydi.",
      challengesLabel: "UCHRAGAN QIYINCHILIKLAR VA QARORLAR",
      challenges: [
        {
          title: "Katta katalogdan kerakli mahsulotni topish",
          context: "Mahsulot ko‘payganda oddiy ro‘yxat yetarli bo‘lmaydi: kategoriya, narx, mavjudlik, qidiruv va saralash bir-biriga mos ishlashi kerak.",
          decision: "Qidiruv, kategoriya/narx/mavjudlik filtrlari, saralash va paginationni bitta katalog oqimiga birlashtirish.",
          note: "Katalogdagi narx va qoldiq qiymatlari namuna ma’lumotlaridir.",
        },
        {
          title: "Savat va saqlangan mahsulotlar holati",
          context: "Savat, sevimlilar, taqqoslash va shopping list sahifalar orasida o‘z holatini saqlashi lozim.",
          decision: "Ushbu demo oqimlarini browser localStorage orqali saqlash; foydalanuvchiga ularning lokal ekanini aniq bildirish.",
          note: "Bu bosqichda haqiqiy buyurtma yuborilmaydi va to‘lov olinmaydi.",
        },
        {
          title: "Frontend va backend chegarasi",
          context: "Interfeysni backendga bog‘lab qo‘yish UI sinovlarini va katalog bilan ishlashni sekinlashtirishi mumkin.",
          decision: "Lokal katalog bilan ishlaydigan mustaqil demo rejimini saqlash, Express/PostgreSQL qismini esa ixtiyoriy kelajak integratsiyasi sifatida ajratish.",
          note: "Real savdoga chiqarishdan oldin haqiqiy mahsulot, narx va zaxira ma’lumotlari kerak.",
        },
      ],
    },
    barber: {
      eyebrow: "ENGINEERING / QURILISH JARAYONI",
      title: "Shaxsiy brendni ko‘p sahifali raqamli tajribaga aylantirish.",
      intro: "Shuhrat Ismatillayev sayti xizmatlar, portfolio, yutuqlar, ta’lim va aloqa yo‘nalishlarini yagona editorial dizayn orqali taqdim etadi. Muhim vazifa — ma’lumotni chiroyli ko‘rsatish bilan birga tasdiqlanmagan faktlarni kiritmaslik.",
      architectureLabel: "ARXITEKTURA",
      architectureTitle: "React + TypeScript + Vite + Tailwind",
      architectureBody: "React va TypeScript sahifalar hamda interfeys holatini boshqaradi. Vite build jarayonini, Tailwind CSS 4 esa dizayn qatlamini ta’minlaydi. Routing qo‘shimcha kutubxonasiz, yengil History API yechimi orqali bajariladi.",
      challengesLabel: "UCHRAGAN QIYINCHILIKLAR VA QARORLAR",
      challenges: [
        {
          title: "Ko‘p sahifada bir xil tajriba",
          context: "Home, About, Portfolio, Achievements, Career, Education, Media va Contact sahifalari alohida vazifaga ega, lekin yagona brend taassurotini berishi kerak.",
          decision: "Umumiy tipografika, ranglar va qayta ishlatiladigan UI naqshlari bilan sahifalar orasida izchil editorial tizim yaratish.",
          note: "Har bir route alohida mazmun, umumiy visual language bilan ishlaydi.",
        },
        {
          title: "Yengil routing va statik hosting",
          context: "Sahifalar to‘g‘ridan-to‘g‘ri URL orqali ochilganda ham navigatsiya buzilmasligi kerak.",
          decision: "History API asosidagi yengil router va static deploy uchun fallback konfiguratsiyalarini qo‘llash.",
          note: "Ichki navigatsiya va deep-link holatlari alohida tekshiriladi.",
        },
        {
          title: "Ishonchli kontent va dalillar",
          context: "Telefon, salon manzili, bron havolasi, sertifikat va ayrim yutuqlarni tekshirmasdan yozish noto‘g‘ri taassurot berishi mumkin.",
          decision: "Tasdiqlanmagan ma’lumotlarni to‘qimaslik, placeholder rasmlarni haqiqiy portfolio deb ko‘rsatmaslik va murojaat uchun mavjud Instagram kanalini ishlatish.",
          note: "110 ta soch turmagi haqidagi sahifada rasmiy Guinness tasdig‘i bor deb da’vo qilinmaydi.",
        },
      ],
    },
  },
  en: {
    lumo: {
      eyebrow: "ENGINEERING / BUILD STORY",
      title: "One product, multiple platforms, consistent behaviour.",
      intro: "LUMO is more than a landing page: feeds, stories, chat, communities and media flows need to work together. That makes state ownership, backend data and mobile/web differences part of the product design.",
      architectureLabel: "ARCHITECTURE",
      architectureTitle: "Expo + React Native + Supabase",
      architectureBody: "Expo Router handles screens and navigation. React Native provides the shared mobile and web UI foundation. Supabase Auth, Postgres, Storage and Row Level Security cover authentication, data and media. Secret service-role credentials stay out of the client app.",
      challengesLabel: "CHALLENGES & ENGINEERING DECISIONS",
      challenges: [
        {
          title: "Keeping mobile and web aligned",
          context: "React Native components can behave differently across screen sizes and platforms. Some UI issues only appear in a specific runtime.",
          decision: "Use responsive layouts, explicit breakpoints and platform-specific checks. Keep UI state ownership clear between components.",
          note: "Responsive and cross-platform regression testing remains ongoing.",
        },
        {
          title: "Supabase auth and network reliability",
          context: "Missing CAPTCHA tokens and errors such as AuthRetryableFetchError can interrupt sign-in flows.",
          decision: "Check auth configuration, session state and network requests separately, then expose a clear user-facing error state.",
          note: "Authentication and real-network testing remain active work.",
        },
        {
          title: "Media upload performance",
          context: "An upload that previously finished quickly began spending much longer in an Uploading state. File transfer and follow-up writes can look like one operation.",
          decision: "Measure Storage transfer, metadata writes and UI state independently; make loading, success and failure states explicit.",
          note: "Upload performance is still an optimization focus.",
        },
        {
          title: "Component ownership in a growing codebase",
          context: "A duplicate DirectCallRoom declaration and invalid text nested directly in a React Native View affected build and runtime quality.",
          decision: "Keep one source of truth for components, use TypeScript checks and follow platform-specific JSX rules.",
          note: "Typechecks and device-level regression tests remain important.",
        },
      ],
    },
    neft: {
      eyebrow: "ENGINEERING / BUILD STORY",
      title: "Connecting a large knowledge system in deliberate stages.",
      intro: "NEFT brings petroleum, market history and Earth-resource information into one multilingual environment. The key challenge is modernising the platform without discarding working features.",
      architectureLabel: "ARCHITECTURE",
      architectureTitle: "React + TypeScript + Vite + Node.js",
      architectureBody: "A React/TypeScript shell hosts the new application. The existing page renderer remains as a temporary compatibility layer. A Node.js server acts as a limited proxy for external OpenStreetMap/Overpass requests; map coverage depends on the source data.",
      challengesLabel: "CHALLENGES & ENGINEERING DECISIONS",
      challenges: [
        {
          title: "Migrating without breaking existing features",
          context: "NEFT already had a topic catalogue, hash navigation, market chart and map features. Replacing everything at once would increase regression risk.",
          decision: "Introduce a React + TypeScript shell, keep the legacy renderer as a compatibility layer, and migrate sections incrementally.",
          note: "This preserves working features while making future refactoring possible.",
        },
        {
          title: "Making market data trustworthy",
          context: "Historical spot prices and demo futures quotes could be mistaken for live trading prices if they are not clearly separated.",
          decision: "Separate FRED/EIA historical series from demo quotes and keep source and observation dates visible.",
          note: "The platform does not present these figures as trading signals or live quotes.",
        },
        {
          title: "Map data and third-party services",
          context: "OpenStreetMap/Overpass coverage varies, and an external service may temporarily fail to respond.",
          decision: "Route requests through a Node.js proxy, label the data source and avoid presenting missing layers as verified facts.",
          note: "Some NEFT Earth layers remain a concept; a real dataset is not connected yet.",
        },
        {
          title: "Multilingual UI and RTL",
          context: "Eight languages, including Arabic right-to-left layout, affect navigation and component layout.",
          decision: "Manage text, navigation and direction separately, then test longer translations across screen sizes.",
          note: "Translation and locale-specific regression checks are ongoing.",
        },
      ],
    },
    market: {
      eyebrow: "ENGINEERING / BUILD STORY",
      title: "From product discovery to a clear shopping flow.",
      intro: "AFZAL Market brings finding, comparing, saving and adding products to a cart into one understandable interface. The current storefront runs on sample catalogue data.",
      architectureLabel: "ARCHITECTURE",
      architectureTitle: "React + TypeScript + Vite",
      architectureBody: "The frontend uses React, TypeScript, Vite and React Router. Its local catalogue contains 12 categories and 48 sample products. The Express/PostgreSQL API remains a separate future integration; the demo storefront does not require it.",
      challengesLabel: "CHALLENGES & ENGINEERING DECISIONS",
      challenges: [
        {
          title: "Finding products in a growing catalogue",
          context: "A simple list is not enough once the catalogue grows: category, price, availability, search and sorting must work together.",
          decision: "Combine search, category/price/availability filters, sorting and pagination in one catalogue flow.",
          note: "Catalogue prices and stock counts are illustrative sample data.",
        },
        {
          title: "Keeping cart and saved items consistent",
          context: "Cart, favourites, comparison and shopping-list state should survive navigation between pages.",
          decision: "Persist these demo interactions in browser localStorage and make their local-only nature clear.",
          note: "No real order is submitted and no payment is collected in this stage.",
        },
        {
          title: "Separating frontend work from backend integration",
          context: "Tying interface testing to a backend too early can slow down catalogue and interaction work.",
          decision: "Keep a standalone local-demo mode, with the Express/PostgreSQL layer separate as an optional future integration.",
          note: "A real launch requires verified product, price and inventory data.",
        },
      ],
    },
    barber: {
      eyebrow: "ENGINEERING / BUILD STORY",
      title: "Turning a personal brand into a multi-page digital experience.",
      intro: "The Shuhrat Ismatillayev website presents services, portfolio, achievements, education and contact routes through one editorial design system. The challenge is to make the information compelling without inventing unverified facts.",
      architectureLabel: "ARCHITECTURE",
      architectureTitle: "React + TypeScript + Vite + Tailwind",
      architectureBody: "React and TypeScript power the pages and interface state. Vite handles the build and Tailwind CSS 4 provides the styling layer. Routing uses a lightweight History API solution rather than an additional routing library.",
      challengesLabel: "CHALLENGES & ENGINEERING DECISIONS",
      challenges: [
        {
          title: "A consistent experience across many pages",
          context: "Home, About, Portfolio, Achievements, Career, Education, Media and Contact each serve a different purpose but must feel like one brand.",
          decision: "Use shared typography, colour rules and reusable UI patterns to maintain an editorial visual language.",
          note: "Each route has distinct content within one coherent visual system.",
        },
        {
          title: "Lightweight routing and static hosting",
          context: "Pages must remain accessible when visitors open a route directly from its URL.",
          decision: "Use a small History API router and include fallback configuration for static deployment.",
          note: "Internal navigation and direct-link behaviour are checked separately.",
        },
        {
          title: "Evidence-based content",
          context: "Adding an unverified phone number, salon address, booking link, certificate or achievement can mislead visitors.",
          decision: "Do not invent missing details, label placeholder imagery honestly and use the available public Instagram channel for enquiries.",
          note: "The 110-haircuts story does not claim official Guinness verification.",
        },
      ],
    },
  },
  ru: {
    lumo: {
      eyebrow: "ИНЖЕНЕРИЯ / ПРОЦЕСС РАЗРАБОТКИ",
      title: "Один продукт для нескольких платформ.",
      intro: "LUMO — это не просто лендинг: лента, истории, чаты, сообщества и медиа должны работать вместе. Поэтому важно учитывать состояние интерфейса, серверные данные и различия между мобильной и веб-версиями.",
      architectureLabel: "АРХИТЕКТУРА",
      architectureTitle: "Expo + React Native + Supabase",
      architectureBody: "Expo Router отвечает за экраны и навигацию. React Native формирует основу мобильного и веб-интерфейса. Supabase Auth, Postgres, Storage и Row Level Security используются для авторизации, данных и медиа. Секретные ключи сервисной роли не хранятся в клиентском приложении.",
      challengesLabel: "СЛОЖНОСТИ И ИНЖЕНЕРНЫЕ РЕШЕНИЯ",
      challenges: [
        {
          title: "Единое поведение на мобильных устройствах и в вебе",
          context: "Компоненты React Native могут вести себя по-разному на разных размерах экрана и платформах. Некоторые ошибки видны только в конкретной среде.",
          decision: "Использовать адаптивные макеты, явные breakpoint'ы и отдельные проверки платформ. Чётко разделять владение состоянием интерфейса.",
          note: "Адаптивное и кроссплатформенное тестирование продолжается.",
        },
        {
          title: "Надёжность Supabase Auth и сети",
          context: "Отсутствующий CAPTCHA token и ошибки вроде AuthRetryableFetchError могут прерывать вход в приложение.",
          decision: "Проверять конфигурацию Auth, состояние сессии и сетевые запросы отдельно; показывать понятные сообщения об ошибках.",
          note: "Проверка авторизации в реальных сетевых условиях продолжается.",
        },
        {
          title: "Скорость загрузки медиа",
          context: "Загрузка, которая раньше занимала мало времени, стала надолго зависать в состоянии Uploading. Передача файла и последующая запись данных могут выглядеть как одна операция.",
          decision: "Отдельно измерять передачу в Storage, запись метаданных и состояние интерфейса; явно показывать загрузку, успех и ошибку.",
          note: "Оптимизация скорости загрузки остаётся открытой задачей.",
        },
        {
          title: "Структура компонентов в растущем коде",
          context: "Повторное объявление DirectCallRoom и текстовый узел напрямую внутри React Native View повлияли на качество сборки и выполнения.",
          decision: "Оставлять единственное определение компонента, использовать проверки TypeScript и соблюдать JSX-правила платформы.",
          note: "Проверки типов и регрессионные тесты на устройствах остаются важными.",
        },
      ],
    },
    neft: {
      eyebrow: "ИНЖЕНЕРИЯ / ПРОЦЕСС РАЗРАБОТКИ",
      title: "Поэтапное объединение большой информационной системы.",
      intro: "NEFT объединяет сведения о нефтяной отрасли, истории рынка и ресурсах Земли в одной многоязычной среде. Главная задача — обновить платформу, не потеряв уже работающие функции.",
      architectureLabel: "АРХИТЕКТУРА",
      architectureTitle: "React + TypeScript + Vite + Node.js",
      architectureBody: "Новая оболочка приложения работает на React и TypeScript. Существующий рендерер пока сохранён как временный слой совместимости. Сервер Node.js выступает ограниченным proxy для внешних запросов OpenStreetMap/Overpass; полнота карты зависит от исходных данных.",
      challengesLabel: "СЛОЖНОСТИ И ИНЖЕНЕРНЫЕ РЕШЕНИЯ",
      challenges: [
        {
          title: "Миграция без поломки существующих функций",
          context: "В NEFT уже были каталог тем, hash-навигация, рыночный график и функции карты. Полная замена сразу повышает риск регрессий.",
          decision: "Создать оболочку React + TypeScript, временно сохранить legacy renderer как слой совместимости и переносить разделы постепенно.",
          note: "Так сохраняются существующие функции и появляется путь к дальнейшему рефакторингу.",
        },
        {
          title: "Достоверность рыночных данных",
          context: "Исторические spot-цены и демонстрационные фьючерсные котировки можно ошибочно принять за текущие торговые цены.",
          decision: "Разделять исторические ряды FRED/EIA и demo-котировки, показывать источник и дату наблюдения.",
          note: "Эти данные не выдаются за торговые сигналы или live-котировки.",
        },
        {
          title: "Данные карты и внешние сервисы",
          context: "Полнота OpenStreetMap/Overpass различается, а внешний сервис может временно не отвечать.",
          decision: "Направлять запросы через Node.js proxy, указывать источник и не выдавать отсутствующие слои за подтверждённые факты.",
          note: "Некоторые слои NEFT Earth пока являются концептом; реальные данные ещё не подключены.",
        },
        {
          title: "Многоязычный интерфейс и RTL",
          context: "Восемь языков, включая арабское направление справа налево, влияют на навигацию и расположение компонентов.",
          decision: "Разделять тексты, навигацию и направление интерфейса, проверять длинные переводы на разных экранах.",
          note: "Проверка переводов и локализованных сценариев продолжается.",
        },
      ],
    },
    market: {
      eyebrow: "ИНЖЕНЕРИЯ / ПРОЦЕСС РАЗРАБОТКИ",
      title: "От каталога товаров до понятного сценария покупки.",
      intro: "AFZAL Market объединяет поиск, сравнение, сохранение товаров и работу с корзиной в понятном интерфейсе. Текущая витрина использует демонстрационные данные каталога.",
      architectureLabel: "АРХИТЕКТУРА",
      architectureTitle: "React + TypeScript + Vite",
      architectureBody: "Frontend построен на React, TypeScript, Vite и React Router. Локальный каталог содержит 12 категорий и 48 демонстрационных товаров. API на Express/PostgreSQL отделён как возможная будущая интеграция и не требуется для работы demo-витрины.",
      challengesLabel: "СЛОЖНОСТИ И ИНЖЕНЕРНЫЕ РЕШЕНИЯ",
      challenges: [
        {
          title: "Поиск товара в большом каталоге",
          context: "Когда товаров становится больше, простого списка недостаточно: категории, цена, наличие, поиск и сортировка должны работать вместе.",
          decision: "Объединить поиск, фильтры по категории/цене/наличию, сортировку и pagination в одном сценарии каталога.",
          note: "Цены и остатки в каталоге являются демонстрационными данными.",
        },
        {
          title: "Сохранение состояния корзины и избранного",
          context: "Корзина, избранное, сравнение и список покупок должны сохранять состояние при переходах между страницами.",
          decision: "Хранить демонстрационные действия в localStorage браузера и явно обозначить локальный характер этих данных.",
          note: "На этом этапе реальные заказы не отправляются и оплата не принимается.",
        },
        {
          title: "Разделение frontend и backend",
          context: "Ранняя привязка интерфейса к backend может замедлить проверку каталога и пользовательских сценариев.",
          decision: "Сохранить независимый demo-режим с локальным каталогом, а Express/PostgreSQL оставить отдельной будущей интеграцией.",
          note: "Для реального запуска нужны проверенные данные о товарах, ценах и наличии.",
        },
      ],
    },
    barber: {
      eyebrow: "ИНЖЕНЕРИЯ / ПРОЦЕСС РАЗРАБОТКИ",
      title: "Личный бренд как многостраничный цифровой опыт.",
      intro: "Сайт Шухрата Исматиллаева представляет услуги, портфолио, достижения, обучение и контакты в единой редакционной системе дизайна. Важно сделать информацию убедительной, не выдумывая неподтверждённые факты.",
      architectureLabel: "АРХИТЕКТУРА",
      architectureTitle: "React + TypeScript + Vite + Tailwind",
      architectureBody: "React и TypeScript отвечают за страницы и состояние интерфейса. Vite используется для сборки, Tailwind CSS 4 — для стилизации. Навигация реализована лёгким решением на History API без дополнительной routing-библиотеки.",
      challengesLabel: "СЛОЖНОСТИ И ИНЖЕНЕРНЫЕ РЕШЕНИЯ",
      challenges: [
        {
          title: "Единый стиль на разных страницах",
          context: "Home, About, Portfolio, Achievements, Career, Education, Media и Contact решают разные задачи, но должны восприниматься как один бренд.",
          decision: "Использовать общую типографику, цветовые правила и повторно используемые UI-паттерны для единого editorial-языка.",
          note: "У каждого маршрута свой контент в рамках общей визуальной системы.",
        },
        {
          title: "Лёгкая навигация и статический хостинг",
          context: "Страницы должны открываться и при прямом переходе по URL, а не только из главной навигации.",
          decision: "Использовать небольшой History API router и fallback-конфигурацию для статического размещения.",
          note: "Внутренняя навигация и прямые ссылки проверяются отдельно.",
        },
        {
          title: "Контент, основанный на подтверждениях",
          context: "Непроверенные номер телефона, адрес салона, ссылка записи, сертификат или достижение могут ввести посетителя в заблуждение.",
          decision: "Не придумывать отсутствующие сведения, обозначать placeholder-изображения и использовать доступный публичный Instagram для обращений.",
          note: "История о 110 стрижках не заявляет об официальной проверке Guinness.",
        },
      ],
    },
  },
};

export function ProjectEngineeringNotes({ slug }: { slug: ProjectSlug }) {
  const { locale } = useTranslation();
  const story = stories[locale][slug];

  return (
    <Section className="relative isolate overflow-hidden border-y border-line bg-surface/45 py-16 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-12 -z-10 size-[26rem] rounded-full bg-teal/10 blur-[110px]"
      />
      <Container size="wide">
        <div className="grid gap-9 xl:grid-cols-[minmax(250px,0.72fr)_minmax(0,1.28fr)] xl:gap-14">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-teal sm:text-xs">
              {story.eyebrow}
            </p>
            <h2 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.055em] text-text sm:text-4xl">
              {story.title}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
              {story.intro}
            </p>

            <div className="mt-8 overflow-hidden rounded-[1.6rem] border border-line bg-background p-6 shadow-soft sm:p-7">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-text-muted">
                {story.architectureLabel}
              </p>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-text sm:text-2xl">
                {story.architectureTitle}
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {story.architectureBody}
              </p>
            </div>
          </Reveal>

          <div className="min-w-0">
            <Reveal>
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-line pb-4">
                <h3 className="font-heading text-xl font-semibold tracking-tight text-text sm:text-2xl">
                  {story.challengesLabel}
                </h3>
                <span className="shrink-0 font-mono text-[10px] text-text-muted">
                  {String(story.challenges.length).padStart(2, "0")} / NOTES
                </span>
              </div>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              {story.challenges.map((challenge, index) => (
                <Reveal key={challenge.title} delay={index * 0.035}>
                  <article className="group h-full rounded-[1.35rem] border border-line bg-background p-5 transition-colors duration-300 hover:border-teal/35 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-teal">
                        0{index + 1} / ENGINEERING
                      </span>
                      <span className="h-px flex-1 bg-line transition-colors group-hover:bg-teal/40" />
                    </div>
                    <h4 className="mt-5 font-heading text-lg font-semibold leading-snug text-text sm:text-xl">
                      {challenge.title}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-text-secondary">
                      {challenge.context}
                    </p>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-teal">
                        {locale === "uz" ? "QAROR / YECHIM" : locale === "ru" ? "РЕШЕНИЕ" : "APPROACH"}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-text">
                        {challenge.decision}
                      </p>
                      <p className="mt-3 text-xs leading-6 text-text-muted">
                        {challenge.note}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
