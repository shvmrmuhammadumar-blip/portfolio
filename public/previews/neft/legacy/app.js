const portals = [
  {
    id: "petroleum",
    title: "Нефть ва нефт саноати",
    eyebrow: "NEFT’НИНГ АСОСИЙ МАВЗУСИ",
    description:
      "Нефть геологияси, қидирув, қазиб чиқариш, бозорлар, қайта ишлаш ва саноат технологиялари — бир-бирига уланган билим платформасида.",
    note: "Нефть соҳаси NEFT’нинг асосий мавзувий тўплами. Бозор рақамлари, ишлаб чиқариш кўрсаткичлари, конлар ва компания маълумотлари ишончли манбалар уланмагунча чиқарилмайди.",
    links: [
      "Бозорлар ва бенчмарклар",
      "Геология ва захиралар",
      "Қидирув ва қазиб чиқариш",
      "Муҳандислик ва хавфсизлик",
      "Қувурлар ва логистика",
      "Қайта ишлаш ва нефт-кимё",
      "Компаниялар ва лойиҳалар",
      "Тадқиқот ва таълим",
    ],
    category: "Асосий йўналиш",
    icon: "well",
  },
  {
    id: "earth",
    title: "NEFT Earth",
    eyebrow: "САЙЁРАНИНГ ИНТЕРАКТИВ АТЛАСИ",
    description:
      "Табиий ресурслар, экотизимлар ва инфратузилмани манбага боғланган географик контекстда ўрганинг.",
    note: "Харита маълумотлари ҳали уланмаган. Бу — интерактив интерфейс намунаси, реал географик қатлам эмас.",
    links: [
      "Нефть ва газ",
      "Ўрмонлар",
      "Сув ресурслари",
      "Инфратузилма",
      "Қуёш ва шамол",
      "Ҳаво сифати",
      "Муҳофаза ҳудудлари",
      "Минераллар",
    ],
    category: "Интерактив атлас",
    icon: "globe",
  },
  {
    id: "nature",
    title: "Табиат ва биохилма-хиллик",
    eyebrow: "ТАБИИЙ ТИЗИМЛАР",
    description:
      "Ўрмонлар, сув ҳавзалари, яшаш муҳитлари ва уларни асраш ташаббусларини боғланган тарзда кашф этинг.",
    note: "Маълумотлар ташқи манбалар орқали текширилиб, манба ва янгиланиш санаси билан тақдим этилади. Каталог ҳали ишлаб чиқилмоқда.",
    links: [
      "Биохилма-хиллик",
      "Экосистемалар",
      "Ўрмонлар",
      "Чучук сув",
      "Муҳофаза ҳудудлари",
      "Табиатни тиклаш",
    ],
    category: "Табиат",
    icon: "leaf",
  },
  {
    id: "energy",
    title: "Энергетика",
    eyebrow: "ЭНЕРГИЯ ТИЗИМЛАРИ",
    description:
      "Энергия манбалари ва технологияларини ҳудудий, илмий ва саноат контекстида англанг.",
    note: "Реал қувват, ишлаб чиқариш ёки нарх кўрсаткичлари ҳозирча тақдим этилмайди. Маълумотлар текшириладиган манбалар улангач эълон қилинади.",
    links: [
      "Қуёш энергияси",
      "Шамол энергияси",
      "Нефть ва газ",
      "Гидроэнергетика",
      "Энергия сақлаш",
      "Энергия ўтиш жараёни",
    ],
    category: "Энергетика",
    icon: "sun",
  },
  {
    id: "minerals",
    title: "Минераллар ва кончилик",
    eyebrow: "ГЕОЛОГИЯ ВА РЕСУРСЛАР",
    description:
      "Минераллар, қазиб олиш усуллари ва таъминот занжирларини масъулиятли, манбага асосланган маълумотлар орқали ўрганинг.",
    note: "Конлар, захиралар ва ишлаб чиқариш ҳақидаги маълумотлар ҳали уланмаган. Тасдиқланмаган географик ёки бозор маълумотлари берилмайди.",
    links: [
      "Мис",
      "Темир рудаси",
      "Литий",
      "Олтин",
      "Қайта ишлаш",
      "Хавфсизлик ва тиклаш",
    ],
    category: "Минераллар",
    icon: "layers",
  },
  {
    id: "water",
    title: "Сув",
    eyebrow: "ЧУЧУК СУВ ВА ҲАВЗАЛАР",
    description:
      "Дарёлар, кўллар ва ҳавзаларни улар ҳақидаги илмий изоҳлар ва текшириладиган кузатувлар билан боғланг.",
    note: "Сув сифати ёки мавжудлигига оид жонли ўлчовлар тақдим этилмаяпти. Кузатувлар манба, ўлчов бирлиги ва санаси билан уланади.",
    links: [
      "Дарёлар ва кўллар",
      "Ҳавзалар",
      "Ер ости сувлари",
      "Сув сифати",
      "Сувни тежаш",
      "Тадқиқотлар",
    ],
    category: "Сув",
    icon: "droplet",
  },
  {
    id: "forests",
    title: "Ўрмонлар",
    eyebrow: "ЎРМОНЛАР ВА ЭКОТИЗИМАЛАР",
    description:
      "Ўрмон турлари, тиклаш ишлари ва улар ҳақидаги тадқиқотлар орқали табиатга оид мавзуларни ўрганинг.",
    note: "Бу бўлим ҳозирча ахборот архитектураси намунасидир. Ўрмон қоплами ёки ўзгариши ҳақида тасдиқланмаган кўрсаткичлар йўқ.",
    links: [
      "Ўрмон экотизимлари",
      "Ўрмон турлари",
      "Тиклаш",
      "Барқарор ўрмон хўжалиги",
      "Тадқиқот ва маълумотлар",
    ],
    category: "Табиат",
    icon: "tree",
  },
  {
    id: "climate",
    title: "Иқлим ва атмосфера",
    eyebrow: "ИҚЛИМШУНОСЛИК",
    description:
      "Атмосфера, иқлим кўрсаткичлари ва атроф-муҳит ўзгаришларини тушунтирувчи билимлар билан танишинг.",
    note: "Реал вақтдаги ҳаво ифлосланиши ёки иқлим ўлчовлари йўқ. Ҳар қандай келгуси ўлчов методология ва манбаси билан берилади.",
    links: [
      "Иқлим кўрсаткичлари",
      "Ҳаво сифати",
      "Атмосфера",
      "Иқлимга мослашув",
      "Методология",
    ],
    category: "Илм",
    icon: "wind",
  },
  {
    id: "industry",
    title: "Саноат ва инфратузилма",
    eyebrow: "САНОАТ ТИЗИМЛАРИ",
    description:
      "Тармоқлар, технологиялар ва жамоатга очиқ инфратузилма ҳақидаги маълумотларни бирлаштирувчи мавзулар.",
    note: "Инфратузилманинг ҳассос тафсилотлари эълон қилинмайди. Бу каталог ҳозирча режалаштирилган йўналишларни кўрсатади.",
    links: [
      "Электр тармоқлари",
      "Портлар ва логистика",
      "Инженерия",
      "Саноат суви",
      "Хавфсизлик",
      "Етказиб берувчилар",
    ],
    category: "Саноат",
    icon: "factory",
  },
  {
    id: "science",
    title: "Илм ва тадқиқот",
    eyebrow: "ИЛМИЙ БИЛИМЛАР",
    description:
      "Тадқиқотлар, ҳисоботлар, тушунтирувчи материаллар ва маълумот манбалари орқали чуқурроқ ўрганинг.",
    note: "Тадқиқот каталоги тўлдирилмоқда. Илмий манбалар ва иқтибослар тасдиқланмасдан нашр қилинмайди.",
    links: [
      "Тадқиқот мавзулари",
      "Ҳисоботлар",
      "Маълумотлар кутубхонаси",
      "Методология",
      "Изоҳли луғат",
    ],
    category: "Илм",
    icon: "spark",
  },
  {
    id: "learn",
    title: "NEFT Learn",
    eyebrow: "БИЛИМ ОЛИШ",
    description:
      "Ер, энергия ва атроф-муҳит мавзуларини ўрганиш учун қўлланмалар ва таълим йўналишлари.",
    note: "Курслар ва дарслар ҳозирча ишлаб чиқиш режасида. Ҳали ўқув дастури ёки сертификат мавжуд эмас.",
    links: [
      "Ўрганиш йўналишлари",
      "Қисқа қўлланмалар",
      "Асосий тушунчалар",
      "Ўқитувчилар учун",
    ],
    category: "Таълим",
    icon: "book",
  },
  {
    id: "news",
    title: "Янгиликлар ва таҳлил",
    eyebrow: "ТАҲРИРИЯТ",
    description:
      "Табиат, ресурслар, энергетика ва илм мавзулари бўйича фактлар ва манбаларга асосланган материаллар.",
    note: "Нашр этилган мақолалар ҳали йўқ. Ташқи янгиликлар ёки нашрлар мавжуддек тасвирланмайди.",
    links: [
      "Таҳририят тамойиллари",
      "Тузатишлар сиёсати",
      "Мавзу архиви",
      "Муаллифлар учун",
    ],
    category: "Медиа",
    icon: "news",
  },
  {
    id: "reports",
    title: "Ҳисоботлар ва маълумотлар",
    eyebrow: "МАЪЛУМОТЛАР КУТУБХОНАСИ",
    description:
      "Манба, қамров, янгиланиш даврийлиги ва чекловлари аниқ кўрсатилган маълумотлар каталоги.",
    note: "Нашр этилган маълумотлар тўплами ёки юклаб олиш ҳаволаси ҳали мавжуд эмас. Бу саҳифа режалаштирилган каталогни тушунтиради.",
    links: [
      "Маълумотлар каталоги",
      "Маълумот манбалари",
      "Маълумот сифати",
      "Очиқ API режаси",
    ],
    category: "Маълумотлар",
    icon: "chart",
  },
  {
    id: "companies",
    title: "Ташкилотлар ва етказиб берувчилар",
    eyebrow: "ТАШКИЛОТЛАР КАТАЛОГИ",
    description:
      "Компаниялар, ташкилотлар, хизматлар ва маҳсулотлар учун текширилиши мумкин бўлган профиллар макони.",
    note: "Ташкилотлар рўйхати ҳали киритилмаган. NEFT ҳеч қандай компанияни тасдиқланган ҳамкор сифатида кўрсатмайди.",
    links: [
      "Компаниялар",
      "Маҳсулотлар ва хизматлар",
      "Етказиб берувчилар",
      "Тасдиқлаш қоидалари",
    ],
    category: "Бизнес",
    icon: "building",
  },
  {
    id: "careers",
    title: "Карьера ва имкониятлар",
    eyebrow: "СОҲАДАГИ ИШ ЎРИНЛАРИ",
    description:
      "Табиат, энергия, тадқиқот ва саноат соҳаларидаги касбларни кашф этиш учун йўналиш.",
    note: "Эълон қилинган иш ўринлари йўқ. Иш берувчилар маълумоти ёки ариза топшириш имконияти уланмаган.",
    links: [
      "Касблар йўриқномаси",
      "Иш берувчилар",
      "Амалиёт дастурлари",
      "Эълон бериш сиёсати",
    ],
    category: "Карьера",
    icon: "briefcase",
  },
  {
    id: "advertising",
    title: "Реклама ва ҳамкорлик",
    eyebrow: "NEFT MEDIA KIT",
    description:
      "Шаффоф реклама форматлари, контентга ҳомийлик ва ҳамкорлик талаблари билан танишинг.",
    note: "Аудитория ҳажми, нархлар ва натижалар ҳали ўлчанмаган. Жорий реклама кампаниялари ёки реклама берувчилар йўқ.",
    links: [
      "Реклама форматлари",
      "Ҳомийлик сиёсати",
      "Хавфсизлик ва модерация",
      "Маълумот сўраш",
    ],
    category: "Бизнес",
    icon: "megaphone",
  },
  {
    id: "projects",
    title: "Лойиҳалар ва ташаббуслар",
    eyebrow: "ҲАМКОРЛИК ВА АМАЛИЁТ",
    description:
      "Табиатни асраш, билимни ривожлантириш ва ресурслардан масъулиятли фойдаланиш лойиҳалари каталоги.",
    note: "NEFT ҳали лойиҳаларни тасдиқламаган ёки молиялаштирмаган. Бу бўлим келгуси ҳамкорлик йўналишини тавсифлайди.",
    links: [
      "Табиатни асраш",
      "Илмий ташаббуслар",
      "Лойиҳа қоидалари",
      "Ҳамкор бўлиш",
    ],
    category: "Жамоа",
    icon: "hands",
  },
  {
    id: "events",
    title: "Тадбирлар ва конференциялар",
    eyebrow: "УЧРАШУВЛАР ТАҚВИМИ",
    description:
      "Табиат, фан, энергия ва индустрия мутахассисларининг тадбирлари учун тематик тақвим.",
    note: "Тасдиқланган тадбирлар тақвими ҳали уланмаган. Саҳифада сана ёки рўйхатдан ўтиш маълумоти йўқ.",
    links: [
      "Тадбирлар тақвими",
      "Конференциялар",
      "Вебинарлар",
      "Тадбир эълон қилиш",
    ],
    category: "Жамоа",
    icon: "calendar",
  },
  {
    id: "about",
    title: "NEFT ҳақида",
    eyebrow: "ЛОЙИҲА КОНЦЕПЦИЯСИ",
    description:
      "NEFT — табиий ресурслар, атроф-муҳит, илм ва саноатни ўзаро боғлашни кўзлаган янги рақамли платформа концепцияси.",
    note: "NEFT ҳозирча ишлаб чиқилаётган лойиҳа концепцияси. У мавжуд компания ёки маълумот хизмати сифатида тақдим этилмайди.",
    links: [
      "Маҳсулот йўналишлари",
      "Таҳририят тамойиллари",
      "Маълумотга ишонч",
      "Алоқа",
    ],
    category: "Лойиҳа",
    icon: "spark",
  },
  {
    id: "trust",
    title: "Ишонч, манбалар ва методология",
    eyebrow: "ШАФФОФЛИК ҚОИДАЛАРИ",
    description:
      "Маълумотни текшириш, манбаларни кўрсатиш, ноаниқликни очиқ билдириш ва хатоларни тузатиш тамойиллари.",
    note: "NEFT орқали тарқатилаётган ташқи маълумотлар тўплами ҳозирча мавжуд эмас. Бу тамойиллар платформа қандай ишлашини режалаштиришни баён қилади.",
    links: [
      "Манбага оид талаблар",
      "Маълумот сифати",
      "Тузатиш сўраш",
      "Ҳомийликни белгилаш",
    ],
    category: "Ишонч",
    icon: "shield",
  },
  {
    id: "explore",
    title: "Бўлимларни кашф этиш",
    eyebrow: "NEFT НАВИГАЦИЯСИ",
    description:
      "Ерни англашга оид мавзулар, тармоқлар, маълумотлар ва жамоавий фаолият йўналишларини ўрганинг.",
    note: "Бўлимлар мазмунли маълумотлар ва тасдиқланган манбалар мавжуд бўлган сари ишга туширилади.",
    links: ["Табиат", "Энергетика", "Илм", "Саноат", "Таълим", "Маълумотлар"],
    category: "Кашф этиш",
    icon: "spark",
  },
];

const petroleumSections = [
  {
    id: "markets",
    label: "БОЗОРЛАР ВА НАРХ МЕЪЁРЛАРИ",
    topics: [
      ["oil-market-terminal", "Нефть бозори терминали", "Нефть бозори маълумотларини, кўрсаткичларнинг бирликлари ва вақт даврларини тушунтирувчи аналитик иш макони.", "Нархлар, савдо ҳажми ва индикаторлар реал маълумот провайдери уланмагунча кўрсатилмайди."],
      ["crude-benchmarks", "Хом нефть бенчмарклари", "Brent, WTI ва бошқа бенчмарк тушунчаларини таъриф, бирлик ва кузатув даври бўйича солиштириш учун маълумот саҳифаси.", "Бенчмарк котировкалари, фьючерслар ва фарқлар учун лицензияланган бозор манбалари ҳали уланмаган."],
      ["crude-grades", "Хом нефть навлари", "Хом нефть навларини сифат атамалари, спецификация манбалари ва бозордаги атамалар орқали ўрганиш бўлими.", "Нав спецификациялари текширилган ишлаб чиқарувчи ёки расмий манбаларга таянилмагунча реал сорт маълумотлари берилмайди."],
      ["oil-trading", "Нефть савдоси ва тижорат бозорлари", "Савдо жараёнлари, шартнома тузилмалари, логистика ва бозор тушунчаларига кириш.", "Реал савдо битимлари, контрагентлар ёки махфий тижорат маълумотлари йўқ."],
      ["petroleum-economics", "Нефть иқтисодиёти", "Нефть лойиҳалари ва қиймат занжирини таҳлил қилишда ишлатиладиган иқтисодий тушунчалар луғати.", "Ишлаб чиқариш таннархи, даромад ва бозор кўрсаткичлари манба ва сана билан таъминланмагунча берилмайди."],
      ["petroleum-data-explorer", "Нефть маълумотлари кузатувчиси", "Нефть бўйича тўпламларни манба, қамров, лицензия ва янгиланиш ҳолати бўйича кўриб чиқиш режаси.", "NEFT’да нашр этилган нефтга оид маълумотлар тўплами ҳали мавжуд эмас."],
    ],
  },
  {
    id: "geology",
    label: "ГЕОЛОГИЯ ВА ҚИДИРУВ",
    topics: [
      ["global-oil-production", "Жаҳон нефть ишлаб чиқариши", "Ишлаб чиқариш статистикасида қамров, ўлчов бирлиги, сана ва баҳолаш методларини ўқиш қўлланмаси.", "Мамлакат ёки корхона ишлаб чиқариш ҳажмлари ҳозирча уланмаган."],
      ["oil-reserves-resources", "Захиралар ва ресурслар", "Нефть ресурслари, захира тоифалари ва таснифларни талқин қилишдаги муҳим фарқлар.", "Захира рақамлари, тасниф ёки иқтисодий қазиб олиш ҳақида тасдиқланмаган даъволар келтирилмайди."],
      ["petroleum-geology", "Нефть геологияси", "Чўкинди ҳавзалар, қатламлар ва углеводород тизимларини ўрганишга кириш.", "Бу таълимий йўналиш; бирор ҳавзага оид объект маълумотлари манбасиз кўрсатилмайди."],
      ["exploration-discoveries", "Қидирув ва кашфиётлар", "Қидирув босқичлари, геологик далиллар ва кашфиёт эълонларини контекстда ўрганиш.", "Қидирув натижалари ва янги кашфиётлар бўйича тасдиқланган лента йўқ."],
      ["oilfield-database", "Нефть конлари маълумотномаси", "Кон профили учун керак бўладиган геологик тавсиф, иш тарихи, оператор ва манба ёзувлари.", "Тасдиқланган кон профиллари ёки координаталари ҳали киритилмаган."],
      ["petrophysics", "Петрофизика", "Қатлам жинсларининг физик хоссалари ва уларни ўлчашга оид асосий тушунчалар.", "Ўлчовлар, қудуқ журналлари ва конга хос хоссалар мавжуд эмас."],
      ["seismic-exploration", "Сейсмик қидирув", "Сейсмик кузатув тамойиллари ва геологик талқиндаги ноаниқликлар ҳақида таълимий йўналиш.", "Сейсмик тасвирлар ёки махфий геофизик маълумотлар берилмайди."],
    ],
  },
  {
    id: "engineering",
    label: "НЕФТЬ МУҲАНДИСЛИГИ",
    topics: [
      ["drilling-engineering", "Бурғилаш муҳандислиги", "Қудуқни лойиҳалаш ва бурғилаш тизимларининг вазифалари бўйича техник билимлар маркази.", "Бу таълимий материал режаси, амалиётда қўллаш ёки сертификатланган лойиҳа воситаси эмас."],
      ["reservoir-engineering", "Қатлам муҳандислиги", "Қатламдаги оқим ва конни баҳолашда қўлланиладиган тушунчаларни ўрганиш йўналиши.", "Моделлаштириш натижалари ёки ишлаб турган кон тавсиялари тақдим этилмайди."],
      ["production-engineering", "Қазиб чиқариш муҳандислиги", "Қудуқдан маҳсулот олиш, кузатиш ва ишлаб чиқариш тизимларига оид асосий тушунчалар.", "Реал қудуқ кўрсаткичлари ва оптималлаштириш тавсиялари мавжуд эмас."],
      ["well-design", "Қудуқни лойиҳалаш", "Қудуқ конструкциясининг қисмлари, лойиҳалаш босқичлари ва муҳандислик омилларини тушунтириш.", "Сайтда ҳисоблаш воситаси ёки қудуқ лойиҳасини тасдиқлаш хизмати йўқ."],
      ["well-control-safety", "Қудуқ назорати ва жараён хавфсизлиги", "Назорат тушунчалари ва хавфсизлик маданиятига оид ўқув маълумотлари.", "Бу материал фавқулодда вазият йўриқномаси ўрнини босмайди; тасдиқланган стандартларга ҳавола кейин қўшилади."],
      ["completion-artificial-lift", "Қудуқни тугаллаш ва сунъий кўтариш", "Қудуқни ишга тайёрлаш ва сунъий кўтариш технологияларига оид билим йўналиши.", "Технология самарадорлиги ёки муайян майдон учун ускуна тавсиялари текширилмаган."],
      ["reservoir-simulation-eor", "Қатлам моделлаштириш ва EOR", "Қатлам моделлари ва нефть олишни ошириш усуллари бўйича метод ва чекловларни тушунтириш.", "NEFT ҳозирча симулятор ёки инженерлик қарор қабул қилиш воситасини таклиф қилмайди."],
      ["subsea-offshore-systems", "Сувости ва денгиз тизимлари", "Сувости жиҳозлари ва денгиздаги нефть ишлаб чиқариш тизимларини ўрганиш бўлими.", "Иншоот жойлашуви, техник ҳолати ёки операцион схемалари киритилмаган."],
    ],
  },
  {
    id: "infrastructure",
    label: "ИНФРАТУЗИЛМА ВА ҚАЙТА ИШЛАШ",
    topics: [
      ["pipelines-transportation", "Қувурлар ва ташиш", "Углеводородларни ташиш усуллари, қувур тизимлари ва оммавий маълумотлар талаблари.", "Қувур трассалари ёки муҳим инфратузилмага оид ҳассос тафсилотлар кўрсатилмайди."],
      ["storage-terminals", "Нефть сақлаш ва терминаллар", "Сақлаш терминаллари ва уларнинг таъминот занжиридаги вазифасини тушунтирувчи йўналиш.", "Объект манзиллари, ҳажмлари ва иш ҳолати бўйича тасдиқланган маълумот йўқ."],
      ["tankers-maritime-trade", "Танкерлар ва денгиз савдоси", "Денгиз орқали энергия ташиш, портлар ва савдо маршрутларини умумий тушунтириш.", "Жонли кема ҳаракати, юклар ва маршрутлар уланмаган."],
      ["oil-refining", "Нефтьни қайта ишлаш", "Қайта ишлаш жараёнларини тушунтирувчи мавзулар, жараён босқичлари ва асосий атамалар.", "Заводлар, қувват ёки операцион кўрсаткичлар маълумотлари ҳозирча йўқ."],
      ["refined-petroleum-products", "Қайта ишланган нефть маҳсулотлари", "Нефть маҳсулотлари турлари, фойдаланиш соҳалари ва тасниф атамалари.", "Маҳсулот нархлари, захираси ёки сифат спецификациялари берилмайди."],
      ["petrochemicals", "Нефть-кимё саноати", "Нефть-кимё хом ашёси, ишлаб чиқариш тармоқлари ва саноат занжири ҳақида кириш.", "Корхоналар ва ишлаб чиқариш ҳажмлари манбалар уланмагунча кўрсатилмайди."],
    ],
  },
  {
    id: "companies",
    label: "КОМПАНИЯЛАР ВА САРМОЯ",
    topics: [
      ["national-oil-companies", "Миллий нефть компаниялари", "Давлат иштирокидаги нефт компаниялари ҳақидаги очиқ корпоратив маълумотларни йиғишга мўлжалланган каталог.", "NEFT ҳали компания профилларини тасдиқламаган ёки киритмаган."],
      ["international-oil-companies", "Халқаро нефть компаниялари", "Халқаро фаолият юритувчи нефт компанияларининг очиқ ҳисоботларини ўрганиш учун профиллар режаси.", "Ҳеч бир ташкилот ҳозирча NEFT’да тасдиқланган эмас."],
      ["independent-oil-producers", "Мустақил нефть ишлаб чиқарувчилар", "Компания турлари ва мустақил ишлаб чиқарувчи атамасининг соҳадаги маъносини тушунтириш.", "Ташкилотлар, мулкдорлик ва активлар маълумотлари текширилмагунча чиқарилмайди."],
      ["oilfield-services-equipment", "Нефть хизматлари ва ускуналари", "Инженерия, сервис ва жиҳоз етказиб бериш сегментлари бўйича таснифланган бизнес каталоги режаси.", "Етказиб берувчилар, сертификатлар ва нархлар тўқиб чиқарилмайди."],
      ["petroleum-company-directory", "Нефть компаниялари каталоги", "Операторлар, хизмат кўрсатувчилар, қайта ишловчилар ва ташувчиларни турига кўра топиш учун каталог тузилмаси.", "Текширилган компаниялар рўйхати ва ҳамкорлик шартномалари йўқ."],
      ["oilfield-investment-finance", "Нефть инвестицияси ва лойиҳа молияси", "Капитал сарфи ва лойиҳани молиялаштириш атамалари бўйича тушунтирувчи материаллар.", "Инвестиция маслаҳати, молиявий прогноз ёки бозор тавсиялари берилмайди."],
      ["petroleum-projects-construction", "Нефть лойиҳалари ва қурилиш", "Саноат лойиҳаларининг ҳаёт цикли, босқичлари ва очиқ ҳисоботларини боғлаш режаси.", "Жорий лойиҳалар ёки муддатлар бўйича тасдиқланган маълумот ҳали киритилмаган."],
    ],
  },
  {
    id: "knowledge",
    label: "ЯНГИЛИКЛАР, ҚОНУНЧИЛИК ВА ИНСОНЛАР",
    topics: [
      ["petroleum-newsroom", "Нефть саноати янгиликлари", "Юқори оқим, қазиб чиқариш, қайта ишлаш, савдо ва технология мавзулари учун таҳририят йўналиши.", "NEFT ҳали мақола нашр қилмаган; ташқи янгиликлар ёки иқтибослар мавжуддек кўрсатилмайди."],
      ["petroleum-research-library", "Нефть тадқиқотлари кутубхонаси", "Техник ҳисобот ва тадқиқотларни нашр санаси, муаллиф ва асл манба билан каталоглаш режаси.", "Текширилган ҳисоботлар ёки тадқиқот материаллари ҳали жойланмаган."],
      ["oil-regulations", "Нефть саноати қоидалари", "Нефть тармоғидаги қоидаларни расмий манба ва амал қилиш санаси билан боғлаш учун маълумот бўлими.", "Ҳуқуқий маслаҳат эмас; амалдаги юрисдикция маълумотлари ҳали киритилмаган."],
      ["petroleum-safety-risk", "Нефть хавфсизлиги ва риск", "Хавфларни бошқариш, жараён хавфсизлиги ва техник стандартларни ўрганиш йўналиши.", "Тасдиқланган стандартлар уланмагунча саҳифа умумий таълимий доирада қолади."],
      ["oil-spills-environment", "Нефть тўкилиши ва экологик таъсир", "Тўкилишларнинг экология, кузатув ва тиклаш мавзулари билан алоқасини манбага таяниб ўрганиш.", "Тасдиқланган воқеа ёзувлари ёки таъсир ўлчовлари ҳозирча йўқ."],
      ["petroleum-careers", "Нефть соҳасида касблар", "Нефть муҳандислиги ва саноат ишлари бўйича касб йўналишларини тушунтирувчи бўлим.", "Иш берувчи эълонлари ёки NEFT’га юборилган иш ўринлари мавжуд эмас."],
      ["petroleum-education", "Нефть таълим маркази", "Геология, муҳандислик ва саноат жараёнлари бўйича босқичма-босқич таълим материаллари режаси.", "Курслар, малака тасдиғи ва сертификатлар ҳали мавжуд эмас."],
      ["petroleum-events", "Нефть тадбирлари ва конференциялар", "Саноат тадбирларини ташкилотчи, мавзу ва санага кўра манба билан кўрсатиш каталоги режаси.", "Тасдиқланган тадбирлар тақвими ҳали мавжуд эмас."],
    ],
  },
  {
    id: "atlas",
    label: "АТЛАС ВА ЯНГИ ТЕХНОЛОГИЯЛАР",
    topics: [
      ["global-petroleum-atlas", "Жаҳон нефть атласи", "Оммавий манбали нефть геологияси ва инфратузилма объектларини алоҳида қатламларда кўрсатиш режаси.", "Ҳозирча реал географик нефть қатламлари мавжуд эмас; умумий NEFT Earth сақланиб қолади."],
      ["petroleum-ai-assistant", "Нефть тадқиқоти учун AI ёрдамчиси", "Манба ҳужжатлари асосида савол-жавоб ва иш жараёнини қўллаб-қувватлаш учун келгуси тадқиқот интерфейси.", "AI жавоблари, эксперт маслаҳати ёки тасдиқланган тадқиқот ёрдамчиси ҳозирча мавжуд эмас."],
    ],
  },
];

const petroleumTopics = petroleumSections.flatMap((section) =>
  section.topics.map(([id, title, description, note]) => ({
    id,
    title,
    description,
    note,
    sectionId: section.id,
    sectionLabel: section.label,
  })),
);
const petroleumTopicById = new Map(petroleumTopics.map((topic) => [topic.id, topic]));

function sectionHref(id) {
  return petroleumTopicById.has(id) ? `#/petroleum/${id}` : `#/${id}`;
}

const portalById = new Map(portals.map((portal) => [portal.id, portal]));
const navigationSections = [
  {
    label: "НЕФТЬ — АСОСИЙ ЙЎНАЛИШ",
    links: [["petroleum", "Petroleum платформа маркази"], ["oil-market-terminal", "Бозор терминали"], ["global-petroleum-atlas", "Жаҳон нефть атласи"], ["oilfield-database", "Нефть конлари"], ["oil-refining", "Қайта ишлаш"]],
  },
  {
    label: "САЙЁРА",
    links: [
      ["earth", "NEFT Earth"],
      ["nature", "Табиат"],
      ["water", "Сув"],
      ["forests", "Ўрмонлар"],
      ["climate", "Иқлим"],
    ],
  },
  {
    label: "ТАРМОҚЛАР",
    links: [
      ["energy", "Энергетика"],
      ["minerals", "Минераллар"],
      ["industry", "Саноат"],
    ],
  },
  {
    label: "БИЛИМ",
    links: [
      ["science", "Илм ва тадқиқот"],
      ["learn", "Таълим"],
      ["news", "Янгиликлар"],
      ["reports", "Ҳисоботлар"],
    ],
  },
  {
    label: "ҲАМКОРЛИК",
    links: [
      ["companies", "Ташкилотлар"],
      ["careers", "Карьера"],
      ["projects", "Лойиҳалар"],
      ["events", "Тадбирлар"],
      ["advertising", "Реклама"],
    ],
  },
];
const layerNames = [
  ["oil_gas", "Нефть ва газ", "well"],
  ["forests", "Ўрмонлар", "leaf"],
  ["water", "Сув ресурслари", "droplet"],
  ["infrastructure", "Инфратузилма", "factory"],
  ["renewables", "Қуёш ва шамол", "sun"],
  ["air_quality", "Ҳаво сифати", "wind"],
  ["protected_areas", "Муҳофаза ҳудудлари", "shield"],
  ["minerals", "Минераллар", "layers"],
];
const earthLayerSources = window.NEFT_EARTH_LAYER_SOURCES;

const iconPaths = {
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/>',
  leaf: '<path d="M20 4c-8 0-13 3-13 9a6 6 0 0 0 6 6c6 0 9-5 7-15Z"/><path d="M4 21c2-5 6-8 12-11"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  layers:
    '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  droplet:
    '<path d="M12 3s7 8 7 13a7 7 0 1 1-14 0c0-5 7-13 7-13Z"/><path d="M9 17a3 3 0 0 0 3 2"/>',
  tree: '<path d="m12 3 5 7h-3l5 7h-5v4h-4v-4H5l5-7H7l5-7Z"/>',
  wind: '<path d="M3 8h12a3 3 0 1 0-3-3M2 12h16a3 3 0 1 1-3 3M4 16h7a3 3 0 1 1-3 3"/>',
  factory:
    '<path d="M3 21V9l6 3V8l6 4V5h5v16H3Z"/><path d="M7 17v1m4-1v1m4-1v1m4-8h1"/>',
  spark:
    '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8m-8 4h6"/>',
  news: '<path d="M5 4h15v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M7 8h4v4H7zm7 0h4m-4 4h4M7 16h11"/>',
  chart: '<path d="M4 19V5m0 14h17"/><path d="m7 15 4-4 3 2 6-7"/>',
  building:
    '<path d="M4 21V5l8-3 8 3v16M2 21h20"/><path d="M8 8h1m6 0h1M8 12h1m6 0h1m-7 4h1m6 0h1m-3 5v-4h3v4"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-13 6h18m-11 0v2h4v-2"/>',
  megaphone:
    '<path d="m3 11 17-6v14L3 13v-2Z"/><path d="m8 15 2 6h4l-2-8m8-5a5 5 0 0 1 0 8"/>',
  hands:
    '<path d="M8 12 4 9l-2 3 7 7a4 4 0 0 0 5 0l8-7-3-3-5 4"/><path d="M8 12 6 8l3-3 3 3 3-3 3 3-3 5"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 4h1m4 0h1m-6 4h1m4 0h1"/>',
  shield:
    '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  well: '<path d="M8 3v18m8-18v18M5 7h14M7 11h10m-5-8v8"/>',
};

const root = document.querySelector("#route-content");
const searchForm = document.querySelector("#global-search");
const searchInput = document.querySelector("#search-input");
const suggestions = document.querySelector("#search-suggestions");
const mobileMenuButton = document.querySelector("#mobile-menu-toggle");
const mobileNavigation = document.querySelector("#mobile-navigation");
const petroleumMenuButton = document.querySelector("#petroleum-menu-toggle");
const petroleumMegaMenu = document.querySelector("#petroleum-mega-menu");
const languagePicker = document.querySelector("#language-picker");
const supportedLocales = ["en", "uz", "zh", "ar", "fr", "es", "id", "hi"];
const storedLocale = localStorage.getItem("neft-locale");
let locale = supportedLocales.includes(storedLocale) ? storedLocale : "en";
const uzbekLocale = window.NEFT_LOCALES.uz;
languagePicker.value = locale;

const englishTopicTitles = {
  "oil-market-terminal": "Oil Market Terminal",
  "crude-benchmarks": "Crude Oil Benchmarks",
  "crude-grades": "Crude Oil Grades",
  "oil-trading": "Oil Trading & Commercial Markets",
  "petroleum-economics": "Petroleum Economics",
  "petroleum-data-explorer": "Petroleum Data Explorer",
  "global-oil-production": "Global Oil Production",
  "oil-reserves-resources": "Reserves & Resources",
  "oilfield-database": "Oilfield Database",
  "petroleum-geology": "Petroleum Geology",
  "exploration-discoveries": "Exploration & Discoveries",
  petrophysics: "Petrophysics",
  "seismic-exploration": "Seismic Exploration",
  "drilling-engineering": "Drilling Engineering",
  "reservoir-engineering": "Reservoir Engineering",
  "production-engineering": "Production Engineering",
  "well-design": "Well Design",
  "well-control-safety": "Well Control & Process Safety",
  "completion-artificial-lift": "Well Completions & Artificial Lift",
  "reservoir-simulation-eor": "Reservoir Simulation & EOR",
  "subsea-offshore-systems": "Subsea & Offshore Systems",
  "pipelines-transportation": "Pipelines & Transportation",
  "storage-terminals": "Oil Storage & Terminals",
  "tankers-maritime-trade": "Tankers & Maritime Trade",
  "oil-refining": "Oil Refining",
  "refined-petroleum-products": "Refined Petroleum Products",
  "petrochemicals": "Petrochemicals",
  "national-oil-companies": "National Oil Companies",
  "international-oil-companies": "International Oil Companies",
  "independent-oil-producers": "Independent Oil Producers",
  "oilfield-services-equipment": "Oilfield Services & Equipment",
  "petroleum-company-directory": "Petroleum Company Directory",
  "oilfield-investment-finance": "Oil Investment & Project Finance",
  "petroleum-projects-construction": "Petroleum Projects & Construction",
  "petroleum-newsroom": "Petroleum Newsroom",
  "petroleum-research-library": "Petroleum Research Library",
  "oil-regulations": "Oil Industry Regulations",
  "petroleum-safety-risk": "Petroleum Safety & Risk",
  "oil-spills-environment": "Oil Spills & Environmental Impact",
  "petroleum-careers": "Petroleum Careers",
  "petroleum-education": "Petroleum Learning Centre",
  "petroleum-events": "Petroleum Events & Conferences",
  "global-petroleum-atlas": "Global Petroleum Atlas",
  "petroleum-ai-assistant": "AI Assistant for Petroleum Research",
};
const englishTopicCopy = {
  "oil-market-terminal": ["Review the bundled Brent and WTI daily spot-price snapshot, compare observed history, and export the source series.", "Historical EIA spot prices distributed by FRED only; no live quotes, futures, or trading service."],
  "crude-benchmarks": ["Learn how crude benchmarks provide reference prices, and compare what a benchmark represents, where it applies, and how its assessment differs from a spot observation.", "Benchmark definitions and historical spot observations are educational context; licensed benchmark assessments and futures quotes are not connected."],
  "crude-grades": ["Explore the properties used to describe crude grades, including density and sulfur content, and why quality can influence processing and commercial value.", "No grade specifications or assay values are published until verified producer or official technical sources are connected."],
  "oil-trading": ["Follow the commercial path from a negotiated crude sale through contract terms, delivery points, transport, and settlement.", "No real transactions, counterparties, contract terms, or confidential trading information are supplied."],
  "petroleum-economics": ["Understand the cost, revenue, capital, and uncertainty concepts used to assess petroleum projects across their lifecycle.", "No project economics, cost curves, revenue estimates, or investment recommendations are provided."],
  "petroleum-data-explorer": ["Assess petroleum datasets by publisher, coverage, unit, license, update cadence, and known limitations before using them.", "The NEFT petroleum dataset catalogue is not populated; no dataset coverage or freshness is implied."],
  "global-oil-production": ["Learn how oil-production totals are defined, including product scope, liquids coverage, reporting period, and revisions across statistical publishers.", "No country or company production totals are connected; compare only data with matching definitions and dates."],
  "oil-reserves-resources": ["Distinguish resources from reserves and learn how classification, commerciality, recovery assumptions, and reporting dates affect interpretation.", "No reserve volumes or recoverability claims are supplied without a dated, cited classification source."],
  "petroleum-geology": ["Trace the geological elements that can form a petroleum system: source rock, maturation, migration, reservoir, seal, and trap.", "This is a general learning overview; basin-specific interpretations and mapped prospects are not supplied."],
  "exploration-discoveries": ["Understand exploration stages, the evidence behind a discovery announcement, and how appraisal can change an early estimate.", "No discovery feed or independently verified exploration result is connected."],
  "oilfield-database": ["See what a useful oilfield record should contain: name and location provenance, basin context, development history, operator source, and revision date.", "No verified field profiles, coordinates, operators, or field-level production records are published."],
  petrophysics: ["Explore how porosity, permeability, fluid saturation, and rock response are measured and interpreted from core and well-log data.", "No well logs, core measurements, or field-specific petrophysical interpretations are available."],
  "seismic-exploration": ["Learn how seismic surveys acquire reflected signals and how processing and interpretation support subsurface structure analysis.", "No seismic images or proprietary geophysical data are provided; interpretations are not prospect assessments."],
  "drilling-engineering": ["Explore the planning concepts behind a drilling program, including well objectives, hole sections, fluids, and equipment roles.", "Educational reference only—not a well plan, operating procedure, or certified engineering design."],
  "reservoir-engineering": ["Study how fluid properties, pressure, rock properties, and well performance inform reservoir evaluation and development planning.", "No reservoir model, field forecast, or operating recommendation is supplied."],
  "production-engineering": ["Understand the surface and downhole systems that move produced fluids, and the measurements used to monitor production performance.", "No live well data, production optimization output, or site-specific operating advice is connected."],
  "well-design": ["Follow the design considerations for well objectives, casing architecture, barriers, loads, and lifecycle integrity.", "NEFT does not provide a well-design calculator, design approval, or project-specific engineering service."],
  "well-control-safety": ["Review well-barrier principles, hazard awareness, process-safety terminology, and the role of approved procedures and competency.", "General educational context only; it is not emergency guidance, a substitute for certified training, or an approved operating standard."],
  "completion-artificial-lift": ["Compare the purpose of well completions with artificial-lift concepts used to support production when natural reservoir energy is insufficient.", "No equipment selection, lift-performance comparison, or field-specific completion recommendation is verified."],
  "reservoir-simulation-eor": ["Explore how reservoir simulation represents fluid flow and how enhanced-recovery methods are evaluated against model assumptions.", "No simulator, calibrated reservoir model, recovery forecast, or field recommendation is available."],
  "subsea-offshore-systems": ["Map the roles of offshore wells, subsea production equipment, control systems, and host facilities at a high level.", "No installation locations, equipment status, operating diagrams, or sensitive facility details are provided."],
  "pipelines-transportation": ["Compare pipeline transport with other hydrocarbon transport modes, and learn the public-interest attributes needed to describe a system responsibly.", "No route-level pipeline data or sensitive infrastructure details are displayed."],
  "storage-terminals": ["Understand how storage terminals support inventory handling, transfer, blending, and connections between transport modes.", "No facility addresses, capacities, inventories, or operating status are verified or published."],
  "tankers-maritime-trade": ["Explore the role of tanker classes, port operations, cargo documentation, and maritime routes in global energy transport.", "No live vessel positions, cargo manifests, or current trade routes are connected."],
  "oil-refining": ["Follow the main refining stages from crude preparation and separation through conversion and product treatment.", "No refinery directory, capacity figures, throughput, or live operating data is available."],
  "refined-petroleum-products": ["Identify major refined-product groups and the distinctions between product names, specifications, uses, and measurement units.", "No product price, stock level, or specification is published without a dated source and applicable standard."],
  petrochemicals: ["Trace how petroleum and natural-gas feedstocks enter petrochemical value chains and become chemical building blocks and materials.", "No plant directory, producer ranking, or facility production figures are connected."],
  "national-oil-companies": ["Learn how to assess state-owned petroleum companies through ownership, mandate, public reporting, and governance disclosures.", "NEFT has not verified or listed company profiles; no organization is represented as a partner."],
  "international-oil-companies": ["Explore a profile framework for internationally active petroleum companies using filings, segment reporting, and dated corporate disclosures.", "No company profiles or comparative performance claims have been verified for NEFT."],
  "independent-oil-producers": ["Understand the independent-producer category and how portfolio scale, operating role, and ownership differ across firms.", "No producer directory, ownership record, or asset claim is published without independent verification."],
  "oilfield-services-equipment": ["Navigate service and equipment segments by the work they support, from subsurface evaluation to drilling and production systems.", "No supplier, certification, price, or endorsement listing is currently verified."],
  "petroleum-company-directory": ["Discover the planned directory structure for operators, service providers, refiners, transport firms, and other petroleum organizations.", "The directory contains no verified company listings or partnership claims yet."],
  "oilfield-investment-finance": ["Learn the language of capital expenditure, project financing, fiscal terms, and risk allocation in petroleum development.", "This is not financial advice; no project valuation, forecast, or investment recommendation is offered."],
  "petroleum-projects-construction": ["Understand project phases from concept selection and engineering through procurement, construction, commissioning, and handover.", "No active project schedule, cost, contractor, or completion status is verified."],
  "petroleum-newsroom": ["See the editorial scope planned for upstream, production, refining, trade, and technology reporting, with clear separation of news and analysis.", "NEFT has not published articles; no external report is presented as NEFT journalism."],
  "petroleum-research-library": ["Explore how technical research records should be organized by original publisher, authorship, date, subject, and access terms.", "No reports or research publications have been reviewed and catalogued by NEFT yet."],
  "oil-regulations": ["Find a framework for reading petroleum regulations by jurisdiction, issuing authority, legal status, effective date, and original text.", "Not legal advice; no jurisdiction-specific rules or current legal status are supplied."],
  "petroleum-safety-risk": ["Explore risk assessment, hazard identification, barrier management, and process-safety concepts used in petroleum operations.", "General education only; applicable standards and site procedures must be checked with qualified authorities."],
  "oil-spills-environment": ["Understand how spill response, monitoring, exposure pathways, ecological impact, and restoration fit into environmental assessment.", "No incident record or impact measurement is presented as verified NEFT data."],
  "petroleum-careers": ["Explore role families across geology, engineering, operations, environment, commercial work, and technical support.", "No job vacancies, employer submissions, salary data, or recruitment service is connected."],
  "petroleum-education": ["Build a learning route through petroleum geology, engineering fundamentals, industrial systems, and evidence literacy.", "Courses, assessments, accreditation, and certificates are not currently offered."],
  "petroleum-events": ["Review the planned event catalogue structure for conferences, webinars, organizers, dates, and registration-source links.", "No event date, organizer, registration, or calendar entry is currently verified."],
  "global-petroleum-atlas": ["Use NEFT Earth’s OpenStreetMap basemap and its selectable OpenStreetMap feature layers for geographic orientation; verified NEFT petroleum datasets remain separate future work.", "OpenStreetMap features may be incomplete and are not verified NEFT petroleum records."],
  "petroleum-ai-assistant": ["Review the planned research-assistant workflow for asking questions against cited documents, inspecting passages, and checking answer provenance.", "No AI research assistant or expert advice service is connected; no generated answer should be treated as verified research."],
};
const englishSectionLabels = {
  markets: "MARKETS & PRICING",
  geology: "GEOLOGY & EXPLORATION",
  engineering: "ENGINEERING & OPERATIONS",
  infrastructure: "INFRASTRUCTURE & REFINING",
  companies: "COMPANIES & INVESTMENT",
  knowledge: "NEWS, POLICY & PEOPLE",
  atlas: "ATLAS & EMERGING TECHNOLOGY",
};
const englishPortalCopy = {
  petroleum: ["Petroleum & the Oil Industry", "NEFT’S CORE SUBJECT", "Explore petroleum geology, exploration, production, markets, refining and industrial technology in one connected knowledge platform.", "No unsourced market figures are shown. Petroleum data is published only when a verifiable source, unit and observation date are available.", "Core subject"],
  earth: ["NEFT Earth", "INTERACTIVE PLANETARY ATLAS", "Explore natural resources, ecosystems and infrastructure through geographic context linked to cited sources.", "OpenStreetMap feature layers load by selected category and map view; no official NEFT resource or environmental datasets are integrated. The homepage 3D globe is illustrative, not a verified map.", "Interactive atlas"],
  nature: ["Nature & Biodiversity", "NATURAL SYSTEMS", "Explore forests, watersheds, habitats and conservation initiatives across connected topics.", "The catalogue is in development. Environmental measurements will require a named source and observation date.", "Nature"],
  energy: ["Energy Systems", "ENERGY SYSTEMS", "Understand energy sources and technologies in their regional, scientific and industrial context.", "No unsourced generation, capacity or price figures are presented.", "Energy"],
  minerals: ["Minerals & Mining", "GEOLOGY & RESOURCES", "Explore minerals, extraction methods and supply chains using responsible, source-led information.", "Mine, reserve and production datasets are not connected; unverified location and market claims are omitted.", "Minerals"],
  water: ["Water", "FRESH WATER & WATERSHEDS", "Connect rivers, lakes and watersheds with scientific explanations and verifiable observations.", "No live water-quality or availability measurements are shown.", "Water"],
  forests: ["Forests", "FORESTS & ECOSYSTEMS", "Explore forest types, restoration and research on forest ecosystems.", "This section is a content framework; no unverified forest-cover statistics are displayed.", "Nature"],
  climate: ["Climate & Atmosphere", "CLIMATE SCIENCE", "Explore the atmosphere, climate indicators and research on environmental change.", "No live air-quality or climate measurements are available in this prototype.", "Science"],
  industry: ["Industry & Infrastructure", "INDUSTRIAL SYSTEMS", "Explore industrial sectors, technology and public-interest infrastructure.", "Sensitive infrastructure details are excluded; this catalogue describes planned coverage.", "Industry"],
  science: ["Science & Research", "SCIENTIFIC KNOWLEDGE", "Go deeper through research, reports, explainers and documented data sources.", "The research catalogue is being developed; citations will be verified before publication.", "Science"],
  learn: ["NEFT Learn", "LEARNING", "Find learning pathways and guides to Earth, energy and environmental topics.", "Courses and lessons are planned; no accreditation or certificates are offered.", "Education"],
  news: ["News & Analysis", "EDITORIAL", "Explore fact-led coverage of nature, resources, energy and science.", "NEFT has not published articles yet; external reporting is not represented as NEFT content.", "Media"],
  reports: ["Reports & Data", "DATA LIBRARY", "Browse datasets with clear sources, coverage, update frequency and limitations.", "No general dataset catalogue is published yet; the sourced oil-price snapshot is documented separately.", "Data"],
  companies: ["Organizations & Suppliers", "ORGANIZATION DIRECTORY", "A planned directory for verifiable profiles of organizations, services and products.", "No organizations are listed as NEFT partners or endorsed suppliers.", "Business"],
  careers: ["Careers & Opportunities", "INDUSTRY CAREERS", "Explore career pathways across nature, energy, research and industry.", "No job listings or employer submissions are available.", "Careers"],
  advertising: ["Advertising & Partnerships", "NEFT MEDIA KIT", "Review transparent ad formats, sponsorship options and partnership requirements.", "Audience figures and rates are not measured. Ad placements on this prototype are labelled mockups; no advertiser is represented as a NEFT sponsor.", "Business"],
  projects: ["Projects & Initiatives", "COLLABORATION & ACTION", "A planned catalogue of conservation, knowledge and responsible-resource initiatives.", "NEFT has not approved or funded projects; no initiative is presented as an active partnership.", "Community"],
  events: ["Events & Conferences", "EVENT CALENDAR", "A planned calendar for events across nature, science, energy and industry.", "No verified event calendar, registration or event listings are connected.", "Community"],
  about: ["About NEFT", "PROJECT CONCEPT", "NEFT is a proposed digital platform connecting natural resources, the environment, science and industry.", "NEFT is a project concept in development, not an established company or data provider.", "Project"],
  trust: ["Trust, Sources & Methodology", "TRANSPARENCY STANDARDS", "Learn how sources, uncertainty, data quality and corrections are intended to be handled.", "External datasets are identified with provenance; no data is presented as live unless a live connection is actually in place.", "Trust"],
  explore: ["Explore NEFT", "NEFT NAVIGATION", "Explore connected topics, industries, data and community pathways across the NEFT platform.", "Sections will expand as verified information and sources are added.", "Explore"],
};

function localizedPortal(portal) {
  if (locale !== "en") return portal;
  const copy = englishPortalCopy[portal.id];
  if (!copy) return portal;
  return { ...portal, title: copy[0], eyebrow: copy[1], description: copy[2], note: copy[3], category: copy[4] };
}

function localizedPetroleumSections() {
  if (locale !== "en") return petroleumSections;
  return petroleumSections.map((section) => ({
    ...section,
    label: englishSectionLabels[section.id] || section.label,
    topics: section.topics.map(([id, originalTitle, description, note]) => [
      id,
      englishTopicTitles[id] || id,
      englishTopicCopy[id]?.[0] || description,
      englishTopicCopy[id]?.[1] || note,
    ]),
  }));
}

function localizedTopic(topic) {
  if (locale !== "en") return topic;
  const sectionLabel = englishSectionLabels[topic.sectionId] || topic.sectionLabel;
  const title = englishTopicTitles[topic.id] || topic.title;
  const copy = englishTopicCopy[topic.id];
  return {
    ...topic,
    title,
    sectionLabel,
    description: copy?.[0] || topic.description,
    note: copy?.[1] || topic.note,
  };
}

const englishText = window.NEFT_LOCALES.en.translations;

function localeIntlTag() {
  return ({ en: "en-US", uz: "uz-Latn", zh: "zh-CN", ar: "ar", fr: "fr-FR", es: "es-ES", id: "id-ID", hi: "hi-IN" })[locale] || "en-US";
}

function normalizeLocaleSearch(value) {
  if (locale === "uz") return uzbekLocale.normalizeSearchText(value);
  return String(value ?? "").normalize("NFKC").toLocaleLowerCase(localeIntlTag()).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

const translationMatcherCache = new WeakMap();

function applyTranslationMap(markup, dictionary) {
  if (!dictionary || typeof dictionary !== "object") return markup;

  let matcher = translationMatcherCache.get(dictionary);
  if (!matcher) {
    const keys = Object.keys(dictionary).filter(Boolean).sort((a, b) => b.length - a.length);
    if (!keys.length) return markup;
    const special = "\\^$.*+?()[]{}|";
    const pattern = keys
      .map((key) => Array.from(key, (character) => special.includes(character) ? "\\" + character : character).join(""))
      .join("|");
    matcher = new RegExp(pattern, "gu");
    translationMatcherCache.set(dictionary, matcher);
  }

  return markup.replace(matcher, (matched) => dictionary[matched] ?? matched);
}

function translateText(value, dictionary) {
  if (locale === "uz") return uzbekLocale.transliterate(value);
  return applyTranslationMap(value, dictionary);
}

function translateMarkup(markup) {
  const sourceMarkup = String(markup ?? "");
  const selected = window.NEFT_LOCALES[locale]?.translations || {};
  if (!sourceMarkup.includes("<")) return translateText(sourceMarkup, selected);

  return sourceMarkup.replace(/(<[^>]*>)|([^<]+)/gu, (segment, tag, text) => {
    if (!tag) return translateText(text ?? segment, selected);
    return tag.replace(/\b(aria-label|aria-description|title|placeholder|alt|data-tooltip)=("|')(.*?)\2/giu,
      (attribute, name, quote, value) => name + "=" + quote + translateText(value, selected) + quote,
    );
  });
}

function localeMessages() { return window.NEFT_LOCALES[locale]?.messages || window.NEFT_LOCALES.en.messages; }
function applyStaticLocale() {
  const messages = localeMessages();
  document.documentElement.lang = messages.htmlLang;
  document.documentElement.dir = messages.dir || "ltr";
  document.documentElement.dataset.locale = locale;
  languagePicker.value = locale;
  document.querySelector(".skip-link").textContent = messages.skipLink;
  document.querySelector(".brand").setAttribute("aria-label", messages.brandHome);
  document.querySelector(".primary-nav").setAttribute("aria-label", messages.primaryNav);
  document.querySelector(".mobile-nav").setAttribute("aria-label", messages.mobileNav);
  document.querySelector("#mobile-menu-toggle").setAttribute("aria-label", messages.openNav);
  document.querySelectorAll(".primary-nav > a").forEach((el, i) => { el.textContent = messages.primaryLinks[i] || messages.primaryLinks[0]; });
  petroleumMenuButton.innerHTML = messages.petroleumMenu + " <span aria-hidden=\"true\">⌄</span>";
  searchInput.placeholder = messages.searchPlaceholder;
  document.querySelector(".header-cta").innerHTML = messages.explore + " <span aria-hidden=\"true\">↗</span>";
  document.querySelectorAll(".mobile-nav > a").forEach((el, i) => { el.textContent = messages.mobileLinks[i] || messages.mobileLinks[0]; });
  document.querySelector(".footer-main > p").textContent = messages.footerDescription;
  document.querySelector(".footer-about-link").innerHTML = messages.about + " <span aria-hidden=\"true\">↗</span>";
  document.querySelector(".footer-bottom > span").lastChild.textContent = messages.footerBottom;
  document.querySelector(".footer-bottom > a").textContent = messages.sources;
}
function icon(name, className = "") {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.spark}</svg>`;
}

function renderAdSlot(placement, label, title, description, creativeType) {
  return `
    <aside class="ad-slot ad-slot-${placement}" aria-label="Реклама жойи, кампания мавжуд эмас">
      <span class="ad-slot-label">${label} · КАМПАНИЯ ЙЎҚ</span>
      <div class="ad-slot-art" aria-hidden="true"><span>NEFT</span><i></i><b></b></div>
      <div class="ad-slot-copy"><span class="ad-demo-label">${creativeType}</span><strong>${title}</strong><p>${description}</p><a href="#/advertising">Очиқ жой ва қоидалар <span aria-hidden="true">↗</span></a></div>
    </aside>`;
}

function renderLiveMarketPanel() {
  return `
    <section class="live-market-board" data-live-market aria-label="Нефть бозори маълумотлари">
      <div class="live-market-heading">
        <div>
          <span class="eyebrow">NEFT MARKET DATA</span>
          <h2>Brent ва WTI — бозор котировкалари</h2>
          <p>OilPriceAPI демо манбасидан фронт-ой фьючерс котировкалари. Автоматик янгиланиш тахминан ҳар 60 дақиқада.</p>
        </div>
        <span class="live-market-provider" id="market-feed-status" data-state="connecting" aria-live="polite">
          <i aria-hidden="true"></i><span>Манбаларга уланмоқда</span>
        </span>
      </div>

      <div class="live-market-quotes">
        <article class="live-market-quote" data-market-instrument="brent">
          <div class="market-quote-top">
            <div><span class="market-quote-name">BRENT FRONT-MONTH</span><small>ICE Brent · USD / barrel</small></div>
            <span class="market-quote-state" data-market-state>Маълумот кутилмоқда</span>
          </div>
          <strong class="market-quote-price" data-market-price>—</strong>
          <div class="market-quote-bottom">
            <span class="market-quote-change" data-market-change>—</span>
            <span class="market-quote-time" data-market-time>—</span>
          </div>
        </article>
        <article class="live-market-quote" data-market-instrument="wti">
          <div class="market-quote-top">
            <div><span class="market-quote-name">WTI FRONT-MONTH</span><small>NYMEX WTI · USD / barrel</small></div>
            <span class="market-quote-state" data-market-state>Маълумот кутилмоқда</span>
          </div>
          <strong class="market-quote-price" data-market-price>—</strong>
          <div class="market-quote-bottom">
            <span class="market-quote-change" data-market-change>—</span>
            <span class="market-quote-time" data-market-time>—</span>
          </div>
        </article>
      </div>

      <div class="market-live-spread">
        <div><span class="eyebrow">BRENT − WTI</span><strong>Фронт-ой котировкалари фарқи</strong><small>Иккала фьючерс котировкаси асосида ҳисобланади.</small></div>
        <strong class="market-live-spread-value" id="market-live-spread">— <small>USD / barrel</small></strong>
      </div>

      <div class="market-live-chart-panel">
        <div class="market-live-chart-heading">
          <div><span class="eyebrow">FRED / EIA · DAILY HISTORY</span><h3>Кунлик spot нархлар тарихи</h3><p>FRED’даги кунлик кузатувлар. Бу фьючерс котировкалари эмас ва жонли тик графиги эмас.</p></div>
          <div class="market-live-chart-controls">
            <div class="market-live-symbols" role="group" aria-label="Инструментни танлаш">
              <button type="button" data-live-symbol="brent" aria-pressed="true">Brent</button>
              <button type="button" data-live-symbol="wti" aria-pressed="false">WTI</button>
            </div>
            <div class="market-live-ranges" role="group" aria-label="График даври">
              <button type="button" data-live-range="7" aria-pressed="false">1W</button>
              <button type="button" data-live-range="30" aria-pressed="true">1M</button>
              <button type="button" data-live-range="90" aria-pressed="false">3M</button>
              <button type="button" data-live-range="365" aria-pressed="false">1Y</button>
            </div>
          </div>
        </div>
        <div class="market-live-chart" id="market-live-chart" role="img" aria-label="Brent va WTI kunlik spot narxlari grafigi">
          <p class="market-live-chart-empty">FRED tarixiy ma’lumotlari yuklanmoqda…</p>
        </div>
        <div class="market-live-chart-foot"><span id="market-live-chart-meta">FRED · EIA daily spot</span><span id="market-live-last-update">Охирги янгиланиш: —</span></div>
      </div>

      <p class="live-market-disclaimer">Манбалар: OilPriceAPI demo (kuniga 25 so‘rov, kalitsiz) va FRED/EIA (kunlik spot tarix). OilPriceAPI котировкалари индикатив фронт-ой фьючерс нархлари; FRED графиги алоҳида spot сериясидир. Demo endpoint ва FRED маълумотларидан оммавий қайта тарқатиш ҳуқуқи алоҳида текширилиши керак.</p>
    </section>`;
}

function formatLiveMarketPrice(value) {
  return new Intl.NumberFormat(localeIntlTag(), { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(Number(value));
}

function formatLiveMarketTime(value) {
  if (!Number.isFinite(Number(value))) return "—";
  return new Intl.DateTimeFormat(localeIntlTag(), { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date(Number(value)));
}

function initializeLiveMarketPanel() {
  const board = document.querySelector("[data-live-market]");
  if (!board) return () => {};

  const statusElement = board.querySelector("#market-feed-status");
  const chartElement = board.querySelector("#market-live-chart");
  const chartMeta = board.querySelector("#market-live-chart-meta");
  const lastUpdate = board.querySelector("#market-live-last-update");
  const spreadElement = board.querySelector("#market-live-spread");
  let activeSymbol = "brent";
  let visibleDays = 30;
  let latestSnapshot = null;
  let stream = null;
  let disposed = false;

  const translate = (value) => translateMarkup(value);
  const setStatus = (status, errorText = null) => {
    const messages = {
      not_configured: "Манба созланмаган",
      connecting: "Манбаларга уланмоқда",
      connected: "Маълумот кутилмоқда",
      subscribed: "Маълумот кутилмоқда",
      live: "OilPriceAPI demo ишлаяпти",
      stale: "Маълумот эскирган",
      error: "Уланишда хато",
      stopped: "Уланган эмас"
    };
    statusElement.dataset.state = status;
    const label = errorText || messages[status] || "Маълумот кутилмоқда";
    statusElement.querySelector("span").textContent = translate(label);
    statusElement.title = errorText ? translate(errorText) : "";
  };

  const renderChart = () => {
    if (!latestSnapshot || !chartElement) return;
    const instrument = latestSnapshot.instruments?.[activeSymbol];
    const allPoints = Array.isArray(instrument?.history) ? instrument.history : [];
    const cutoffDate = new Date(Date.now() - visibleDays * 86400000);
    cutoffDate.setUTCHours(0, 0, 0, 0);
    const cutoff = cutoffDate.getTime();
    const points = allPoints.filter((item) => {
      const time = Date.parse(item.date + "T00:00:00Z");
      return Number.isFinite(time) && time >= cutoff && Number.isFinite(Number(item.price));
    });
    if (!points.length) {
      chartElement.innerHTML = `<p class="market-live-chart-empty">${translate("FRED кунлик тарихий маълумотлари ҳозирча мавжуд эмас.")}</p>`;
      chartMeta.textContent = `FRED / EIA · ${activeSymbol.toUpperCase()} · daily spot`;
      return;
    }

    const values = points.map((item) => Number(item.price));
    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const pad = Math.max((rawMax - rawMin) * 0.12, rawMax * 0.001, 0.01);
    const min = rawMin - pad;
    const max = rawMax + pad;
    const width = 1000;
    const height = 300;
    const left = 72;
    const right = 18;
    const top = 16;
    const bottom = 34;
    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;
    const x = (index) => left + (points.length < 2 ? chartWidth / 2 : (index / (points.length - 1)) * chartWidth);
    const y = (price) => top + ((max - price) / (max - min)) * chartHeight;
    const grid = Array.from({ length: 5 }, (_, index) => {
      const price = min + ((max - min) * index) / 4;
      const py = y(price);
      return `<line class="chart-grid-line" x1="${left}" x2="${width - right}" y1="${py}" y2="${py}"/><text class="chart-axis-label" x="${left - 9}" y="${py + 4}" text-anchor="end">$ ${formatLiveMarketPrice(price)}</text>`;
    }).join("");
    const linePoints = points.map((item, index) => `${x(index)},${y(Number(item.price))}`).join(" ");
    const dots = points.map((item, index) => {
      const px = x(index);
      const py = y(Number(item.price));
      return `<circle class="market-history-dot" cx="${px}" cy="${py}" r="${points.length > 80 ? 1.8 : 3}"><title>${item.date} · $${formatLiveMarketPrice(item.price)}</title></circle>`;
    }).join("");
    const labelIndexes = [...new Set([0, Math.floor((points.length - 1) / 2), points.length - 1])];
    const labels = labelIndexes.map((index) => {
      const item = points[index];
      return `<text class="chart-axis-label" x="${x(index)}" y="${height - 9}" text-anchor="middle">${item.date}</text>`;
    }).join("");
    chartElement.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${translate(activeSymbol === "brent" ? "Brent кунлик spot нархлари" : "WTI кунлик spot нархлари")}" preserveAspectRatio="none">${grid}<polyline class="market-history-line" points="${linePoints}"/>${dots}${labels}</svg>`;
    chartMeta.textContent = `FRED / EIA · ${activeSymbol.toUpperCase()} daily spot · ${points.length} observations · latest ${points[points.length - 1].date}`;
  };

  const updateInstrument = (key, item, globalStatus) => {
    const card = board.querySelector(`[data-market-instrument="${key}"]`);
    if (!card) return;
    const priceElement = card.querySelector("[data-market-price]");
    const changeElement = card.querySelector("[data-market-change]");
    const stateElement = card.querySelector("[data-market-state]");
    const timeElement = card.querySelector("[data-market-time]");
    const timestamp = Number(item?.timestamp);
    const hasPrice = Number.isFinite(Number(item?.price)) && Number(item.price) > 0;
    const fresh = hasPrice && Number.isFinite(timestamp) && Date.now() - timestamp < 2 * 60 * 60 * 1000;

    priceElement.textContent = hasPrice ? "$" + formatLiveMarketPrice(item.price) : "—";
    if (item?.change24h == null || !Number.isFinite(Number(item.change24h))) {
      changeElement.textContent = "—";
      changeElement.dataset.direction = "flat";
    } else {
      const change = Number(item.change24h);
      changeElement.textContent = `${change > 0 ? "+" : ""}${formatLiveMarketPrice(change)}% · 24h`;
      changeElement.dataset.direction = change > 0 ? "up" : change < 0 ? "down" : "flat";
    }

    const stateText = item?.stale || !fresh
      ? "Маълумот кечиккан ёки эскирган"
      : item?.dataStatus === "current"
        ? "Жорий котировка"
        : "Манба ҳолати номаълум";
    stateElement.textContent = translate(stateText);
    stateElement.dataset.state = item?.stale || !fresh ? "stale" : item?.dataStatus === "current" ? "live" : "waiting";
    timeElement.textContent = hasPrice
      ? `${translate("Кузатилган вақт")}: ${formatLiveMarketTime(timestamp)}`
      : "—";

    card.classList.remove("is-tick-up", "is-tick-down");
    if (item?.change24h > 0) card.classList.add("is-tick-up");
    if (item?.change24h < 0) card.classList.add("is-tick-down");
    const small = card.querySelector(".market-quote-top small");
    if (small) {
      if (!small.dataset.baseLabel) small.dataset.baseLabel = small.textContent;
      small.textContent = item?.contractMonth
        ? `${small.dataset.baseLabel} · ${item.contractMonth}`
        : small.dataset.baseLabel;
    }
  };

  const applySnapshot = (snapshot) => {
    if (disposed || !snapshot || typeof snapshot !== "object") return;
    latestSnapshot = snapshot;
    setStatus(snapshot.status, snapshot.status === "error" ? snapshot.error : null);
    updateInstrument("brent", snapshot.instruments?.brent, snapshot.status);
    updateInstrument("wti", snapshot.instruments?.wti, snapshot.status);

    const brent = Number(snapshot.instruments?.brent?.price);
    const wti = Number(snapshot.instruments?.wti?.price);
    spreadElement.innerHTML = Number.isFinite(brent) && Number.isFinite(wti)
      ? `$${formatLiveMarketPrice(brent - wti)} <small>USD / ${translate("баррель")}</small>`
      : `— <small>USD / ${translate("баррель")}</small>`;

    const timestamps = [snapshot.instruments?.brent?.timestamp, snapshot.instruments?.wti?.timestamp]
      .map(Number).filter(Number.isFinite);
    const observedAt = timestamps.length ? new Date(Math.max(...timestamps)) : null;
    lastUpdate.textContent = translate("Кузатилган вақт") + ": " + (observedAt
      ? new Intl.DateTimeFormat(localeIntlTag(), { dateStyle: "medium", timeStyle: "short" }).format(observedAt)
      : "—");
    if (snapshot.historyUpdatedAt) {
      lastUpdate.title = "FRED history fetched: " + new Date(snapshot.historyUpdatedAt).toLocaleString();
    }
    renderChart();
  };

  board.querySelectorAll("[data-live-symbol]").forEach((button) => {
    button.addEventListener("click", () => {
      activeSymbol = button.dataset.liveSymbol;
      board.querySelectorAll("[data-live-symbol]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      renderChart();
    });
  });
  board.querySelectorAll("[data-live-range]").forEach((button) => {
    button.addEventListener("click", () => {
      visibleDays = Number(button.dataset.liveRange) || 30;
      board.querySelectorAll("[data-live-range]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      renderChart();
    });
  });

  fetch("/api/market/snapshot", { headers: { Accept: "application/json" } })
    .then((response) => {
      if (!response.ok) throw new Error("Market snapshot request failed.");
      return response.json();
    })
    .then(applySnapshot)
    .catch(() => setStatus("error", "Бозор маълумоти сервердан келмади"));

  try {
    stream = new EventSource("/api/market/stream");
    stream.addEventListener("snapshot", (event) => {
      try {
        applySnapshot(JSON.parse(event.data));
      } catch {
        setStatus("error", "Бозор оқимида нотўғри маълумот келди");
      }
    });
    stream.onerror = () => {
      if (!disposed && latestSnapshot?.status !== "live") setStatus("connecting", "Қайта уланишга ҳаракат қилинмоқда");
    };
  } catch {
    setStatus("error", "Браузер бозор оқимини қўлламайди");
  }

  return () => {
    disposed = true;
    if (stream) stream.close();
  };
}

function renderMarketTerminal() {
  const marketData = window.NEFT_MARKET_DATA;
  const brand = (value) => `<strong class="market-value">${value}</strong>`;
  if (!marketData?.series?.DCOILWTICO?.observations?.length || !marketData?.series?.DCOILBRENTEU?.observations?.length) {
    return `${renderLiveMarketPanel()}<section class="market-data-error"><strong>Нефть нархлари маълумотини юклаб бўлмади.</strong><span>Манбага уланиш текширилмагунча нарх ёки диаграмма сохта рақам билан алмаштирилмайди.</span></section>`;
  }
  const wti = marketData.series.DCOILWTICO.observations;
  const brent = marketData.series.DCOILBRENTEU.observations;
  const lastWti = wti.at(-1);
  const lastBrent = brent.at(-1);
  const chartSeries = brent.map(([date, price]) => {
    const [, wtiPrice] = wti.findLast(([wtiDate]) => wtiDate === date) || [];
    return [date, price, wtiPrice ?? null];
  });
  const spread = lastBrent[1] - lastWti[1];
  return `
    ${renderLiveMarketPanel()}
    <section class="market-terminal" aria-label="Brent ва WTI хом нефть нархлари">
      <div class="market-terminal-top"><span>${icon("chart")} НЕФТЬ СПОТ НАРХЛАРИ · АҚШ ДОЛЛАРИ / БАРРЕЛЬ</span><span>ТАРИХИЙ КУЗАТУВЛАР · ${formatMarketDate(marketData.retrievalDate)} ДА ЎҚИЛГАН</span></div>
      <div class="market-live-disclaimer">${icon("shield")}<span><strong>Жонли савдо котировкаси эмас.</strong> Кунлик расмий спот нархларининг манбали snapshot’и. Энг сўнгги манба кузатуви: <strong>${formatMarketDate(lastBrent[0])}</strong>.</span></div>
      <div class="market-price-grid">
        ${[
          { name: "Brent", detail: "Brent — Европа хом нефть спот нархи", item: lastBrent, list: brent, tone: "brent", id: "DCOILBRENTEU" },
          { name: "WTI", detail: "West Texas Intermediate — Cushing, Oklahoma", item: lastWti, list: wti, tone: "wti", id: "DCOILWTICO" },
        ].map((entry) => {
          const previous = entry.list.at(-2);
          const dayChange = entry.item[1] - previous[1];
          const dayPercent = dayChange / previous[1] * 100;
          const inPeriod = entry.list.filter(([date]) => date >= marketData.series[entry.id].observations[0][0]);
          const low = inPeriod.reduce((min, item) => item[1] < min[1] ? item : min, inPeriod[0]);
          const high = inPeriod.reduce((max, item) => item[1] > max[1] ? item : max, inPeriod[0]);
          const sinceStart = (entry.item[1] / inPeriod[0][1] - 1) * 100;
          return `<article class="market-price-card market-${entry.tone}">
            <div class="market-price-card-top"><span>${entry.name}</span><span>${entry.detail}</span></div>
            ${brand(`$${formatMarketPrice(entry.item[1])}`)}<span class="market-price-unit">USD / баррель · расмий кунлик спот кузатуви</span>
            <span class="market-day-change ${dayChange >= 0 ? "positive" : "negative"}">${dayChange >= 0 ? "+" : ""}$${formatMarketPrice(dayChange)} (${dayChange >= 0 ? "+" : ""}${formatMarketPrice(dayPercent)}%) · олдинги савдо кунига нисбатан</span>
            <div class="market-mini-stats"><div><span>ДАВР МИНИМУМИ</span><strong>$${formatMarketPrice(low[1])}</strong><small>${formatMarketDate(low[0])}</small></div><div><span>ДАВР МАКСИМУМИ</span><strong>$${formatMarketPrice(high[1])}</strong><small>${formatMarketDate(high[0])}</small></div><div><span>ДАВР БОШИДАН</span><strong>${sinceStart >= 0 ? "+" : ""}${formatMarketPrice(sinceStart)}%</strong><small>${locale === "en" ? "from" : "дан"} ${formatMarketDate(inPeriod[0][0])}</small></div></div>
          </article>`;
        }).join("")}
      </div>
      <div class="market-chart-panel">
        <div class="market-chart-heading"><div><span class="eyebrow">ХОМ НЕФТЬ СПОТ НАРХЛАРИ · USD / БАРРЕЛЬ</span><h2>Нархлар динамикаси</h2><p>${formatMarketDate(chartSeries[0][0])} — ${formatMarketDate(lastBrent[0])} · ${locale === "en" ? "latest available EIA trading-day observations" : "EIA’нинг охирги мавжуд савдо кунлари"}</p></div>
          <div class="market-chart-controls"><div class="chart-series-tabs" role="group" aria-label="Нарх қаторини танлаш"><button type="button" data-chart-series="both" aria-pressed="true">Иккаласи</button><button type="button" data-chart-series="DCOILBRENTEU" aria-pressed="false">Brent</button><button type="button" data-chart-series="DCOILWTICO" aria-pressed="false">WTI</button></div><div class="chart-range-tabs" role="group" aria-label="Диаграммадаги давр"><button type="button" data-chart-range="30" aria-pressed="false">1 ой</button><button type="button" data-chart-range="90" aria-pressed="false">3 ой</button><button type="button" data-chart-range="180" aria-pressed="false">6 ой</button><button type="button" data-chart-range="365" aria-pressed="true">1 йил</button></div></div>
        </div>
        <div class="market-chart-legend"><span class="legend-brent"><i></i> Brent (Европа)</span><span class="legend-wti"><i></i> WTI (Cushing)</span></div>
        <div class="market-chart" id="market-chart" role="img" aria-label="Brent ва WTI кунлик нефть нархларининг манбали таққослама диаграммаси"></div>
        <p class="market-chart-note" id="market-chart-period"></p>
      </div>
      <div class="market-comparison"><div><span class="eyebrow">БЕНЧМАРКЛАР ТАҚҚОСЛАНИШИ</span><h2>Нархни контекстда ўқинг.</h2><p>Брент ва WTI баҳолари турли ҳудудлардаги спот бозор кўрсаткичлари бўлиб, фьючерс шартномаси ёки чакана ёқилғи нархи эмас.</p></div>
        <div class="market-spread-card"><span>БЕНЧМАРК ФАРҚИ · ${formatMarketDate(lastBrent[0])}</span><strong>$${formatMarketPrice(spread)} <small>/ баррель</small></strong><p>Brent минус WTI · икки манба сериясидаги кузатув қийматлари</p></div>
      </div>
      <div class="market-coverage"><span>ҲОЗИР МАВЖУД</span><b>Brent spot</b><b>WTI spot</b><span>ҲАЛИ УЛАНМАГАН</span>${["Dubai / Oman", "Бензин", "Дизель", "Jet fuel", "LPG", "Фьючерслар", "Фрахт индекси"].map((name) => `<i>${name}</i>`).join("")}</div>
      <div class="market-attribution"><span>МАНБА ВА МЕТОДОЛОГИЯ</span><p>${marketData.source} Бирлик: $/баррель. Даврийлик: кунлик, мавсумий тузатишсиз. Бу саҳифа сўнгги кузатувда тўхтайди; реал вақт нархини кўрсатмайди.</p><div><a href="${marketData.series.DCOILBRENTEU.url}" target="_blank" rel="noreferrer">EIA Brent series ↗</a><a href="${marketData.series.DCOILWTICO.url}" target="_blank" rel="noreferrer">EIA WTI series ↗</a><a href="https://www.eia.gov/dnav/pet/pet_pri_spt_s1_d.htm" target="_blank" rel="noreferrer">АҚШ EIA спот нархлар жадвали ↗</a></div><button id="download-market-csv" type="button" class="download-market-button">Маълумотларни CSV сифатида юклаб олиш ↓</button></div>
    </section>
    ${renderAdSlot("market-terminal", "НЕФТЬ ТЕРМИНАЛИДА РЕКЛАМА УЧУН ЖОЙ", "Соҳавий ечим учун ҳомийлик жойи", "Техника, таълим ёки саноат дастури учун контекстга мос реклама формати.", "Намуна макет · ҳақиқий кампания эмас")}`;
}

function formatMarketPrice(value) {
  return new Intl.NumberFormat(localeIntlTag(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value));
}

function formatMarketDate(value) {
  const date = new Date(`${value}T00:00:00Z`);
  return new Intl.DateTimeFormat(localeIntlTag(), { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

function drawMarketChart(days = 365, selectedSeries = "both") {
  const container = document.querySelector("#market-chart");
  const periodNote = document.querySelector("#market-chart-period");
  const marketData = window.NEFT_MARKET_DATA;
  if (!container || !marketData) return;
  const brent = marketData.series.DCOILBRENTEU.observations;
  const wti = new Map(marketData.series.DCOILWTICO.observations);
  const latestDate = brent.at(-1)[0];
  const lastTimestamp = new Date(`${latestDate}T00:00:00Z`).getTime();
  const cutoff = lastTimestamp - days * 86400000;
  const points = brent.filter(([date]) => new Date(`${date}T00:00:00Z`).getTime() >= cutoff)
    .map(([date, brentPrice]) => ({ date, brentPrice, wtiPrice: wti.get(date) }))
    .filter((point) => selectedSeries !== "DCOILWTICO" || point.wtiPrice != null);
  if (points.length < 2) {
    container.textContent = translateMarkup("Танланган даврда манбага тегишли етарли кузатув йўқ.");
    return;
  }
  const visibleValues = points.flatMap((point) =>
    selectedSeries === "DCOILBRENTEU" ? [point.brentPrice] : selectedSeries === "DCOILWTICO" ? [point.wtiPrice] : [point.brentPrice, point.wtiPrice].filter((value) => value != null),
  );
  const rawMin = Math.min(...visibleValues);
  const rawMax = Math.max(...visibleValues);
  const padding = Math.max((rawMax - rawMin) * 0.12, 2);
  const min = Math.floor((rawMin - padding) / 5) * 5;
  const max = Math.ceil((rawMax + padding) / 5) * 5;
  const width = 1000, height = 320, left = 63, right = 25, top = 18, bottom = 43;
  const chartWidth = width - left - right, chartHeight = height - top - bottom;
  const x = (index) => left + (index / (points.length - 1)) * chartWidth;
  const y = (price) => top + ((max - price) / (max - min)) * chartHeight;
  const path = (key) => {
    let drawing = false;
    return points.map((point, index) => {
      const value = point[key];
      if (value == null) {
        drawing = false;
        return "";
      }
      const command = drawing ? "L" : "M";
      drawing = true;
      return `${command}${x(index).toFixed(1)},${y(value).toFixed(1)}`;
    }).filter(Boolean).join(" ");
  };
  const grid = Array.from({ length: 5 }, (_, index) => {
    const price = min + ((max - min) * index) / 4;
    const yPosition = y(price);
    return `<line x1="${left}" x2="${width - right}" y1="${yPosition}" y2="${yPosition}" class="chart-grid-line"/><text x="${left - 12}" y="${yPosition + 4}" text-anchor="end" class="chart-axis-label">$${Math.round(price)}</text>`;
  }).join("");
  const brentLine = selectedSeries !== "DCOILWTICO" ? `<path d="${path("brentPrice")}" class="chart-line chart-line-brent">${points.map((point) => `<title>${formatMarketDate(point.date)} · Brent $${formatMarketPrice(point.brentPrice)} / баррель</title>`).join("")}</path>` : "";
  const wtiLine = selectedSeries !== "DCOILBRENTEU" ? `<path d="${path("wtiPrice")}" class="chart-line chart-line-wti">${points.filter((point) => point.wtiPrice != null).map((point) => `<title>${formatMarketDate(point.date)} · WTI $${formatMarketPrice(point.wtiPrice)} / баррель</title>`).join("")}</path>` : "";
  const xLabels = [0, Math.floor((points.length - 1) / 3), Math.floor((points.length - 1) * 2 / 3), points.length - 1]
    .map((index) => `<text x="${x(index)}" y="${height - 12}" text-anchor="${index === 0 ? "start" : index === points.length - 1 ? "end" : "middle"}" class="chart-axis-label">${formatMarketDate(points[index].date)}</text>`).join("");
  const last = points.at(-1);
  const endpoint = `<circle cx="${x(points.length - 1)}" cy="${y(last.brentPrice)}" r="4" class="chart-endpoint chart-endpoint-brent"><title>Brent: $${formatMarketPrice(last.brentPrice)} · ${formatMarketDate(last.date)}</title></circle>${last.wtiPrice == null ? "" : `<circle cx="${x(points.length - 1)}" cy="${y(last.wtiPrice)}" r="4" class="chart-endpoint chart-endpoint-wti"><title>WTI: $${formatMarketPrice(last.wtiPrice)} · ${formatMarketDate(last.date)}</title></circle>`}`;
  container.innerHTML = translateMarkup(`<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="chart-title chart-desc" preserveAspectRatio="none"><title id="chart-title">Манбага асосланган Brent ва WTI нефть спот нархларининг динамикаси</title><desc id="chart-desc">${formatMarketDate(points[0].date)} дан ${formatMarketDate(last.date)} гача кунлик доллар/баррель кузатувлари.</desc>${grid}${xLabels}${brentLine}${wtiLine}${endpoint}</svg>`);
  periodNote.textContent = translateMarkup(locale === "en"
    ? `${points.length} source observations across trading days · latest observation: ${formatMarketDate(last.date)}. Quotes are not updated in real time.`
    : `${points.length} та иш кунидаги манба кузатуви · энг сўнгги кузатув: ${formatMarketDate(last.date)}. Котировка реал вақтда янгиланмайди.`);
}

function renderGlobe(canvas) {
  const fallback = canvas.parentElement.querySelector(".globe-fallback");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) {
    canvas.hidden = true;
    fallback.hidden = false;
    return () => {};
  }
  const source = (type, code) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };
  const vertex = source(gl.VERTEX_SHADER, `
    attribute vec3 aPosition;
    attribute vec2 aUv;
    uniform float uRotation;
    uniform float uTilt;
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      float cy=cos(uRotation), sy=sin(uRotation);
      float ct=cos(uTilt), st=sin(uTilt);
      vec3 p=vec3(aPosition.x*cy-aPosition.z*sy, aPosition.y, aPosition.x*sy+aPosition.z*cy);
      vec3 n=vec3(p.x,p.y*ct-p.z*st,p.y*st+p.z*ct);
      gl_Position=vec4(n.x*0.87,n.y*0.87,-n.z*0.55,1.0);
      vNormal=n;
      vUv=aUv;
    }`);
  const fragment = source(gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform sampler2D uTexture;
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      vec3 light=normalize(vec3(-0.42,0.32,0.85));
      float illumination=0.35+0.72*max(dot(normalize(vNormal),light),0.0);
      vec3 color=texture2D(uTexture,vUv).rgb;
      gl_FragColor=vec4(color*illumination,1.0);
    }`);
  if (!vertex || !fragment) {
    canvas.hidden = true;
    fallback.hidden = false;
    return () => {};
  }
  const program = gl.createProgram();
  if (!program) {
    canvas.hidden = true;
    fallback.hidden = false;
    return () => {};
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.hidden = true;
    fallback.hidden = false;
    gl.deleteProgram(program);
    return () => {};
  }
  const positions = [], uvs = [];
  const latitudeBands = 48, longitudeBands = 96;
  for (let row = 0; row < latitudeBands; row++) {
    const latitude0 = -Math.PI / 2 + row / latitudeBands * Math.PI;
    const latitude1 = -Math.PI / 2 + (row + 1) / latitudeBands * Math.PI;
    for (let column = 0; column < longitudeBands; column++) {
      const longitude0 = column / longitudeBands * Math.PI * 2;
      const longitude1 = (column + 1) / longitudeBands * Math.PI * 2;
      const vertices = [
        [latitude0, longitude0, column / longitudeBands, 1 - row / latitudeBands],
        [latitude1, longitude0, column / longitudeBands, 1 - (row + 1) / latitudeBands],
        [latitude0, longitude1, (column + 1) / longitudeBands, 1 - row / latitudeBands],
        [latitude0, longitude1, (column + 1) / longitudeBands, 1 - row / latitudeBands],
        [latitude1, longitude0, column / longitudeBands, 1 - (row + 1) / latitudeBands],
        [latitude1, longitude1, (column + 1) / longitudeBands, 1 - (row + 1) / latitudeBands],
      ];
      for (const [latitude, longitude, u, v] of vertices) {
        const cosLatitude = Math.cos(latitude);
        positions.push(cosLatitude * Math.cos(longitude), Math.sin(latitude), cosLatitude * Math.sin(longitude));
        uvs.push(u, v);
      }
    }
  }
  const buffer = (data) => {
    const result = gl.createBuffer();
    if (!result) return null;
    gl.bindBuffer(gl.ARRAY_BUFFER, result);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    return result;
  };
  const positionBuffer = buffer(positions);
  const uvBuffer = buffer(uvs);
  if (!positionBuffer || !uvBuffer) {
    canvas.hidden = true;
    fallback.hidden = false;
    return () => {};
  }
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 1024;
  textureCanvas.height = 512;
  const context = textureCanvas.getContext("2d");
  if (!context) {
    canvas.hidden = true;
    fallback.hidden = false;
    return () => {};
  }
  const ocean = context.createLinearGradient(0, 0, 1024, 512);
  ocean.addColorStop(0, "#135064");
  ocean.addColorStop(0.5, "#1e7483");
  ocean.addColorStop(1, "#0d3e52");
  context.fillStyle = ocean;
  context.fillRect(0, 0, 1024, 512);
  context.strokeStyle = "rgba(202,226,226,.10)";
  context.lineWidth = 1;
  for (let latitude = 64; latitude < 512; latitude += 64) {
    context.beginPath();
    context.moveTo(0, latitude);
    context.lineTo(1024, latitude);
    context.stroke();
  }
  for (let longitude = 64; longitude < 1024; longitude += 64) {
    context.beginPath();
    context.moveTo(longitude, 0);
    context.lineTo(longitude, 512);
    context.stroke();
  }
  const landmasses = [
    [[67,86],[96,52],[145,45],[174,72],[215,78],[238,116],[208,137],[202,166],[181,174],[163,210],[140,205],[124,170],[105,156],[99,126],[77,119]],
    [[202,219],[236,231],[256,264],[250,297],[268,326],[256,364],[243,403],[224,435],[211,408],[211,369],[191,336],[191,303],[176,276],[180,246]],
    [[435,101],[460,86],[493,87],[515,103],[501,120],[468,123],[448,114]],
    [[457,135],[485,120],[512,130],[521,159],[510,189],[503,218],[480,240],[460,219],[450,188],[443,160]],
    [[493,79],[526,67],[561,72],[584,81],[614,67],[650,75],[684,84],[715,97],[745,89],[778,103],[799,126],[788,145],[757,149],[742,165],[713,158],[692,179],[672,163],[651,177],[625,168],[601,191],[579,174],[565,145],[535,139],[526,114],[505,109]],
    [[708,200],[738,188],[767,195],[783,217],[771,245],[754,267],[737,295],[714,309],[699,281],[692,253],[698,226]],
    [[796,304],[830,286],[867,292],[889,313],[882,342],[859,358],[830,350],[809,331]],
    [[346,247],[359,239],[371,247],[368,260],[353,264]],
  ];
  for (const land of landmasses) {
    context.beginPath();
    land.forEach(([x, y], index) => index === 0 ? context.moveTo(x, y) : context.lineTo(x, y));
    context.closePath();
    context.fillStyle = "#81a387";
    context.fill();
    context.strokeStyle = "rgba(212,226,193,.68)";
    context.lineWidth = 2;
    context.stroke();
  }
  const texture = gl.createTexture();
  if (!texture) {
    canvas.hidden = true;
    fallback.hidden = false;
    return () => {};
  }
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textureCanvas);
  gl.useProgram(program);
  const positionLocation = gl.getAttribLocation(program, "aPosition");
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);
  const uvLocation = gl.getAttribLocation(program, "aUv");
  gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
  gl.enableVertexAttribArray(uvLocation);
  gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1i(gl.getUniformLocation(program, "uTexture"), 0);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.CULL_FACE);
  const rotationLocation = gl.getUniformLocation(program, "uRotation");
  const tiltLocation = gl.getUniformLocation(program, "uTilt");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  let rotation = 0;
  let dragX = null;
  let lastTime = 0;
  const resizeObserver = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
  });
  resizeObserver.observe(canvas);
  const draw = (timestamp) => {
    const delta = lastTime ? Math.min(timestamp - lastTime, 50) : 0;
    lastTime = timestamp;
    if (!reducedMotion && dragX === null) rotation += delta * 0.00008;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(rotationLocation, rotation);
    gl.uniform1f(tiltLocation, -0.20);
    gl.drawArrays(gl.TRIANGLES, 0, positions.length / 3);
    frame = requestAnimationFrame(draw);
  };
  let activePointerId = null;
  const pointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0 || activePointerId !== null) return;
    activePointerId = event.pointerId;
    dragX = event.clientX;
    try {
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add("is-dragging");
    } catch {
      activePointerId = null;
      dragX = null;
    }
  };
  const pointerMove = (event) => {
    if (activePointerId !== event.pointerId || dragX === null) return;
    const deltaX = event.clientX - dragX;
    // Move the globe in the same direction as the pointer drag.
    rotation -= (deltaX / Math.max(canvas.clientWidth, 1)) * 2.6;
    dragX = event.clientX;
  };
  const pointerUp = (event) => {
    if (activePointerId !== event.pointerId) return;
    const pointerId = activePointerId;
    activePointerId = null;
    dragX = null;
    canvas.classList.remove("is-dragging");
    if (canvas.hasPointerCapture(pointerId)) {
      canvas.releasePointerCapture(pointerId);
    }
  };
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp);
  canvas.addEventListener("pointercancel", pointerUp);
  canvas.addEventListener("lostpointercapture", pointerUp);
  canvas.style.touchAction = "pan-y";
  canvas.style.cursor = "grab";
  draw(0);
  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    canvas.removeEventListener("pointerdown", pointerDown);
    canvas.removeEventListener("pointermove", pointerMove);
    canvas.removeEventListener("pointerup", pointerUp);
    canvas.removeEventListener("pointercancel", pointerUp);
    canvas.removeEventListener("lostpointercapture", pointerUp);
    canvas.classList.remove("is-dragging");
    gl.deleteBuffer(positionBuffer);
    gl.deleteBuffer(uvBuffer);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
  };
}

function renderPetroleumMegaMenu() {
  const sections = localizedPetroleumSections();
  petroleumMegaMenu.innerHTML = `
    <div class="mega-menu-heading"><div><span class="eyebrow">НЕФТЬ — NEFT’НИНГ АСОСИЙ ЙЎНАЛИШИ</span><strong>Нефть билим харитаси</strong></div><a href="#/petroleum">Марказни очиш <span aria-hidden="true">↗</span></a></div>
    <div class="mega-menu-columns">${sections.map((section) => `
      <section class="mega-menu-column"><span>${section.label}</span>
        ${section.topics.slice(0, 4).map(([id, title]) => `<a href="#/petroleum/${id}">${title}</a>`).join("")}
      </section>`).join("")}</div>
    <a class="mega-menu-all" href="#/petroleum">${locale === "en" ? `View all ${petroleumTopics.length} petroleum topics` : `${petroleumTopics.length} та нефт мавзусининг тўлиқ каталогини кўриш`} <span aria-hidden="true">→</span></a>`;
  petroleumMegaMenu.innerHTML = translateMarkup(petroleumMegaMenu.innerHTML);
}

function renderPetroleumDirectory() {
  const sections = localizedPetroleumSections();
  return `
    <section class="petroleum-page section-wrap">
      <div class="breadcrumbs"><a href="#/">Бош саҳифа</a><span>/</span><span>Нефть платформаси</span></div>
      <div class="petroleum-hero">
        <div class="eyebrow"><span class="eyebrow-dot"></span> NEFT’НИНГ АСОСИЙ ЙЎНАЛИШИ</div>
        <h1>Нефть соҳасини <span>бир бутун тизим</span> сифатида ўрганинг.</h1>
        <p>Геологиядан бозорга, қудуқдан қайта ишлашгача — нефть саноати учун чуқур ихтисослашган билим макони. Табиат, илм, қайта тикланувчи энергия ва бошқа NEFT бўлимлари ҳам ўз ўрнида қолади.</p>
        <div class="petroleum-hero-actions"><a class="button button-primary" href="#/petroleum/oil-market-terminal">Бозор терминали <span aria-hidden="true">↗</span></a><a class="text-link" href="#/petroleum/global-petroleum-atlas">Жаҳон нефт атласи <span aria-hidden="true">→</span></a></div>
      </div>
      <section class="petroleum-focus-grid" aria-label="Нефть платформасининг асосий бўлимлари">
        <button class="petroleum-focus-card" type="button" data-petroleum-focus="markets" aria-expanded="false" aria-controls="petroleum-focus-details"><span>01 / БОЗОР</span>${icon("chart")}<strong>Бозор терминали</strong><small>Бенчмарклар, нархлар ва бозор маълумотлари — манба уланишини кутмоқда.</small><b>Маълумот ҳали йўқ <span aria-hidden="true">↗</span></b></button>
        <button class="petroleum-focus-card" type="button" data-petroleum-focus="geology" aria-expanded="false" aria-controls="petroleum-focus-details"><span>02 / ГЕОЛОГИЯ</span>${icon("layers")}<strong>Конлар ва ресурслар</strong><small>Геология, захира тоифалари ва кон профиллари учун ихтисослашган маълумотнома.</small><b>Каталог ишлаб чиқилмоқда <span aria-hidden="true">↗</span></b></button>
        <button class="petroleum-focus-card" type="button" data-petroleum-focus="geography" aria-expanded="false" aria-controls="petroleum-focus-details"><span>03 / ГЕОГРАФИЯ</span>${icon("globe")}<strong>Жаҳон нефт атласи</strong><small>Манбага асосланган нефть объектлари учун режалаштирилган географик атлас.</small><b>Харита маълумотлари йўқ <span aria-hidden="true">↗</span></b></button>
        <button class="petroleum-focus-card" type="button" data-petroleum-focus="engineering" aria-expanded="false" aria-controls="petroleum-focus-details"><span>04 / ТЕХНОЛОГИЯ</span>${icon("well")}<strong>Муҳандислик билимлари</strong><small>Бурғилаш, қатламлар ва хавфсизлик бўйича таълимий йўналишлар.</small><b>Таълимий каталог <span aria-hidden="true">↗</span></b></button>
      </section>
      <div class="petroleum-focus-details" id="petroleum-focus-details" aria-live="polite" hidden></div>
      <section class="petroleum-directory">
        <div class="petroleum-directory-heading"><div><div class="eyebrow">ТЎЛИҚ ЙЎНАЛИШЛАР КАТАЛОГИ</div>        <h2>Нефть тизимининг <span>${petroleumTopics.length} мавзуси.</span></h2><p>Ҳар бир бўлим муайян соҳавий вазифани тушунтиради. Маълумот мавжуд эмаслиги саҳифада очиқ кўрсатилади.</p></div>
          <label class="petroleum-search"><span class="sr-only">Нефть мавзуларини қидириш</span>${icon("search")}<input type="search" id="petroleum-directory-search" placeholder="Мавзу бўйича қидириш..."></label>
        </div>
        <div class="petroleum-directory-content" id="petroleum-directory-content">${sections.map((section) => `
          <section class="petroleum-category" data-petroleum-section="${section.id}">
            <div class="petroleum-category-heading"><span>${section.label}</span><span>${section.topics.length.toString().padStart(2, "0")} МАВЗУ</span></div>
            <div class="petroleum-topic-grid">${section.topics.map(([id, title, description]) => `
              <a class="petroleum-topic-card" href="#/petroleum/${id}" data-petroleum-topic="${escapeHtml(`${title} ${description}`.toLocaleLowerCase(locale))}">
                <span>${String(petroleumTopics.findIndex((topic) => topic.id === id) + 1).padStart(2, "0")}</span><strong>${title}</strong><small>${description}</small>${icon("arrow")}
              </a>`).join("")}</div>
          </section>`).join("")}</div>
        <p class="petroleum-no-results" id="petroleum-no-results" hidden>Мос мавзулар топилмади. Бошқа сўз билан қидириб кўринг.</p>
      </section>
      <section class="petroleum-ecosystem"><div><div class="eyebrow">КЕНГ NEFT ЭКОТИЗИМИ</div><h2>Нефть марказда.<br><span>Бошқа билимлар билан боғлиқ.</span></h2></div><p>Нефть ишлаб чиқариш ва метан, қайта ишлаш ва сув, танкер ва география, хавфсизлик ва илм ўзаро боғлиқ мавзулар. Табиат, иқлим, бошқа ресурслар ва қайта тикланувчи энергия мустақил портал сифатида тўлиқ сақланади.</p><div class="ecosystem-links"><a href="#/earth">Ер атласи <span>↗</span></a><a href="#/nature">Табиат <span>↗</span></a><a href="#/energy">Энергетика <span>↗</span></a><a href="#/science">Илм ва тадқиқот <span>↗</span></a><a href="#/trust">Ишонч қоидалари <span>↗</span></a></div></section>
    </section>`;
}

function renderPetroleumTopic(topic) {
  topic = localizedTopic(topic);
  const topicIndex = petroleumTopics.findIndex((item) => item.id === topic.id);
  const marketSnapshot = window.NEFT_MARKET_DATA;
  const latestObservation = marketSnapshot?.series?.DCOILBRENTEU?.observations?.at(-1)?.[0];
  const peers = petroleumTopics.filter((item) => item.sectionId === topic.sectionId && item.id !== topic.id).slice(0, 4).map(localizedTopic);
  const section = localizedPetroleumSections().find((item) => item.id === topic.sectionId);
  const isMarket = topic.id === "oil-market-terminal";
  return `
    <section class="petroleum-topic-page section-wrap">
      <div class="breadcrumbs"><a href="#/">Бош саҳифа</a><span>/</span><a href="#/petroleum">Нефть платформаси</a><span>/</span><span>${topic.title}</span></div>
      <header class="petroleum-topic-hero"><div class="eyebrow"><span class="eyebrow-dot"></span> ${topic.sectionLabel}</div><h1>${topic.title}</h1><p>${topic.description}</p><span class="petroleum-topic-index">${locale === "en" ? "PETROLEUM TOPIC" : "НЕФТЬ БЎЛИМИ"} · ${String(topicIndex + 1).padStart(2, "0")} / ${petroleumTopics.length}</span></header>
      ${isMarket ? renderMarketTerminal() : ""}
      <div class="petroleum-topic-layout"><div class="petroleum-topic-main"><section class="topic-purpose"><div class="eyebrow">БУ БЎЛИМ НИМА УЧУН?</div><p>${topic.description}</p><div class="topic-scope-row"><span>${icon("check")} Соҳавий йўналиш таърифланган</span><span>${icon("shield")} Манбалар шарт қилинади</span><span>${icon("chart")} Реал маълумотлар ҳали уланмаган</span></div></section>
        <section class="topic-record-panel"><div class="eyebrow">МАЪЛУМОТ ҚАМРОВИ</div><h2>${isMarket ? locale === "en" ? marketSnapshot ? "Historical EIA spot-price snapshot is available." : "Oil-price source data is unavailable." : "EIA манбали спот нархлар snapshot’и мавжуд." : locale === "en" ? "Verified sector sources are not yet connected." : "Текширилган соҳа манбалари кутилмоқда."}</h2><p>${isMarket && marketSnapshot ? locale === "en" ? `Daily Brent and WTI spot-price observations from EIA via FRED. Snapshot retrieved ${formatMarketDate(marketSnapshot.retrievalDate)}; latest observation ${formatMarketDate(latestObservation)}.` : topic.note : topic.note}</p><div class="record-state"><span class="record-state-dot"></span><span><strong>${locale === "en" ? "Source status:" : "Манба ҳолати:"}</strong> ${isMarket && marketSnapshot ? locale === "en" ? "EIA source series distributed via FRED; historical snapshot" : "FRED орқали EIA манба қаторлари; тарихий snapshot" : locale === "en" ? "No external dataset connected" : "ташқи маълумот манбаси уланмаган"}</span></div><div class="record-state"><span class="record-state-dot"></span><span><strong>${locale === "en" ? "Data freshness:" : "Маълумот янгилиги:"}</strong> ${isMarket && marketSnapshot ? locale === "en" ? `Retrieved ${formatMarketDate(marketSnapshot.retrievalDate)}` : `${formatMarketDate(marketSnapshot.retrievalDate)} да олинган` : locale === "en" ? "No records supplied" : "тақдим этилган ёзув йўқ"}</span></div></section>
      </div><aside class="petroleum-topic-aside"><div class="sidebar-card"><div class="eyebrow">НЕФТЬ ТИЗИМИДА</div><h3>${section.label}</h3><p>Ушбу мавзудаги бошқа ихтисослашган йўналишларга ўтинг.</p>${peers.map((peer) => `<a class="petroleum-peer" href="#/petroleum/${peer.id}">${peer.title}<span>↗</span></a>`).join("")}<a class="petroleum-peer petroleum-peer-all" href="#/petroleum">${locale === "en" ? `View all ${petroleumTopics.length} topics` : `${petroleumTopics.length} та мавзули тўлиқ каталог`} <span>→</span></a></div><div class="sidebar-card"><div class="eyebrow">ЎЗАРО БОҒЛИҚ БЎЛИМЛАР</div><a class="petroleum-peer" href="#/earth">NEFT Earth <span>↗</span></a><a class="petroleum-peer" href="#/nature">Табиат ва экология <span>↗</span></a><a class="petroleum-peer" href="#/science">Илм ва тадқиқот <span>↗</span></a></div></aside></div>
    </section>`;
}

function renderPetroleumFocusDetails(sectionId) {
  const english = locale === "en";
  const marketSnapshot = window.NEFT_MARKET_DATA;
  const latestBrentDate = marketSnapshot?.series?.DCOILBRENTEU?.observations?.at(-1)?.[0];
  const latestWtiDate = marketSnapshot?.series?.DCOILWTICO?.observations?.at(-1)?.[0];
  const content = {
    markets: {
      title: english ? "Oil market data" : "Нефть бозори маълумотлари",
      description: english
        ? marketSnapshot
          ? `A bundled historical snapshot of daily Brent and WTI spot prices from EIA, distributed by FRED. Latest observations: Brent ${formatMarketDate(latestBrentDate)}; WTI ${formatMarketDate(latestWtiDate)}. These are historical spot prices in USD per barrel—not live quotes, futures prices, or trading advice.`
          : "Historical Brent and WTI data is not available in this browser. No live market feed is connected."
        : marketSnapshot
          ? `EIA’нинг FRED орқали тарқатилган Brent ва WTI кунлик спот нархларининг тарихий snapshot’и. Охирги кузатувлар: Brent — ${formatMarketDate(latestBrentDate)}, WTI — ${formatMarketDate(latestWtiDate)}. Нархлар USD/баррель бирлигидаги тарихий спот нархлар; жонли котировка, фьючерс ёки савдо тавсияси эмас.`
          : "Brent ва WTI тарихий маълумотлари бу браузерда мавжуд эмас. Жонли бозор маълумоти уланмаган.",
      link: "#/petroleum/oil-market-terminal",
      action: english ? "Open market terminal" : "Бозор терминалини очиш",
      source: `<a href="https://fred.stlouisfed.org/series/DCOILBRENTEU" target="_blank" rel="noopener noreferrer">FRED · Brent</a> · <a href="https://fred.stlouisfed.org/series/DCOILWTICO" target="_blank" rel="noopener noreferrer">FRED · WTI</a>`,
      sourceLabel: english ? "Sources" : "Манбалар",
    },
    geology: {
      title: english ? "Fields, geology & reserves" : "Конлар, геология ва захиралар",
      description: english
        ? "Explore reference topics on petroleum geology, exploration, field profiles, and reserve classifications. NEFT has no verified field records connected yet, so it does not show field locations, reserve volumes, operators, or production figures."
        : "Нефть геологияси, қидирув, кон профиллари ва захира таснифларига оид маълумот мавзуларини ўрганинг. NEFT’га ҳали текширилган кон ёзувлари уланмаган; кон жойлашуви, захира ҳажми, оператор ва ишлаб чиқариш рақамлари кўрсатилмайди.",
      link: "#/petroleum/oilfield-database",
      action: english ? "View oilfield reference" : "Конлар маълумотномасини очиш",
      sourceLabel: english ? "Data status" : "Маълумот ҳолати",
      source: english ? "No verified oilfield dataset is connected." : "Текширилган конлар маълумот тўплами уланмаган.",
    },
    geography: {
      title: english ? "Global petroleum atlas" : "Жаҳон нефт атласи",
      description: english
        ? "NEFT Earth has an interactive OpenStreetMap basemap. Petroleum fields, pipelines, reserves, and other NEFT geographic datasets are not connected, so no petroleum objects are currently displayed."
        : "NEFT Earth интерактив OpenStreetMap базавий харитасига эга. Нефть конлари, қувурлар, захиралар ва NEFT’нинг бошқа географик маълумотлари уланмаган, шунинг учун ҳозирча нефт объектлари кўрсатилмайди.",
      link: "#/earth",
      action: english ? "Open NEFT Earth map" : "NEFT Earth харитасини очиш",
      sourceLabel: english ? "Basemap source" : "Базавий харита манбаси",
      source: `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>`,
    },
    engineering: {
      title: english ? "Engineering & technology" : "Муҳандислик ва технология",
      description: english
        ? "Browse educational references about drilling, well control and safety, completions, reservoir engineering, and offshore systems. These are general learning resources—not live operating data or site-specific operating instructions."
        : "Бурғилаш, қудуқ назорати ва хавфсизлиги, қудуқни тугаллаш, қатлам муҳандислиги ҳамда денгиздаги тизимларга оид ўқув маълумотларини кўринг. Бу умумий таълимий материаллар; жонли ишлаб чиқариш маълумоти ёки муайян объект учун йўриқнома эмас.",
      link: "#/petroleum/drilling-engineering",
      action: english ? "Explore engineering topics" : "Муҳандислик мавзуларини кўриш",
      sourceLabel: english ? "Content status" : "Мазмун ҳолати",
      source: english ? "Educational reference pages; no operational datasets connected." : "Таълимий маълумот саҳифалари; ишлаб чиқариш маълумотлари уланмаган.",
    },
  }[sectionId];

  if (!content) return "";
  return `<div class="petroleum-focus-details-content"><div class="petroleum-focus-details-copy"><span class="eyebrow">${english ? "SECTION DETAILS" : "БЎЛИМ ҲАҚИДА"}</span><h3>${content.title}</h3><p>${content.description}</p><p class="focus-data-status"><strong>${content.sourceLabel}:</strong> ${content.source}</p></div><div class="petroleum-focus-details-actions"><a class="text-link" href="${content.link}">${content.action} <span aria-hidden="true">→</span></a><button type="button" class="focus-details-close" data-close-petroleum-focus>${english ? "Close" : "Ёпиш"} <span aria-hidden="true">×</span></button></div></div>`;
}

function renderHome() {
  const featured = ["petroleum", "earth", "nature", "energy"].map((id) =>
    localizedPortal(portalById.get(id)),
  );
  const pathways = [
    "water",
    "forests",
    "minerals",
    "climate",
    "industry",
    "learn",
  ].map((id) => localizedPortal(portalById.get(id)));
  return `
    <section class="hero section-wrap">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> НЕФТЬ БЎЙИЧА ГЛОБАЛ БИЛИМ ПЛАТФОРМАСИ</div>
        <h1>Нефть саноатини <span>ягона тизим</span> сифатида англанг.</h1>
        <p class="hero-description">Геология, қазиб чиқариш, бозорлар ва технология — нефтни атроф-муҳит, илм ва бутун сайёра контекстида ўрганиш учун чуқур ихтисослашган платформа.</p>
        <div class="hero-actions"><a class="button button-primary" href="#/petroleum">Нефть платформаси <span aria-hidden="true">↗</span></a><a class="text-link" href="#/earth">NEFT Earth <span aria-hidden="true">→</span></a></div>
        <div class="hero-footnote"><span class="status-dot"></span> Нефть — NEFT’нинг асосий йўналиши · Маълумотлар манба улангач эълон қилинади</div>
      </div>
      <div class="hero-art" aria-label="Маълумот қатламларини ифодаловчи безакли айланма 3D глобус; бу аниқ харита эмас">
        <div class="hero-orbit hero-orbit-one"></div><div class="hero-orbit hero-orbit-two"></div><div class="hero-orbit hero-orbit-three"></div>
        <div class="hero-globe"><canvas class="globe-canvas" id="hero-globe-canvas" role="img" aria-label="Реал географик маълумотни акс эттирмайдиган айланма 3D глобус безаги">3D глобус</canvas><span class="globe-fallback" hidden>3D глобус бу браузерда қўллаб-қувватланмайди</span></div>
        <div class="orbit-label orbit-label-nature"><span class="orbit-icon">${icon("leaf")}</span><span>Табиат</span></div><div class="orbit-label orbit-label-science"><span class="orbit-icon">${icon("spark")}</span><span>Илм</span></div><div class="orbit-label orbit-label-energy"><span class="orbit-icon">${icon("sun")}</span><span>Энергия</span></div>
        <span class="art-caption">БИЛИМЛАР ЎЗАРО БОҒЛАНГАН</span><span class="art-coordinate">NEFT / 01</span>
      </div>
      <div class="hero-index"><span>01</span><i></i><span>04</span></div>
    </section>
    <section class="petroleum-home section-wrap">
      <div class="petroleum-home-heading"><div><span class="eyebrow">NEFT / НЕФТЬ ТИЗИМИ</span><h2>Ер ости қатламидан бозоргача.</h2></div><a class="text-link" href="#/petroleum">${locale === "en" ? `${petroleumTopics.length}-topic petroleum hub` : `${petroleumTopics.length} мавзули нефт маркази`} <span aria-hidden="true">→</span></a></div>
      <div class="petroleum-home-modules">
        <button class="petroleum-home-module" type="button" data-home-module="markets" aria-expanded="false" aria-controls="petroleum-module-details"><span>01 · БОЗОР</span><strong>Нефть бозори терминали</strong><small>EIA кунлик спот нархлар snapshot’и мавжуд; реал вақт маълумоти эмас.</small><span class="module-more">Батафсил <span aria-hidden="true">↓</span></span></button>
        <button class="petroleum-home-module" type="button" data-home-module="geology" aria-expanded="false" aria-controls="petroleum-module-details"><span>02 · ГЕОЛОГИЯ</span><strong>Конлар ва геология</strong><small>Тасдиқланган кон ёзувлари ҳали йўқ.</small><span class="module-more">Батафсил <span aria-hidden="true">↓</span></span></button>
        <button class="petroleum-home-module" type="button" data-home-module="engineering" aria-expanded="false" aria-controls="petroleum-module-details"><span>03 · ИНЖЕНЕРИЯ</span><strong>Муҳандислик ва технология</strong><small>Таълимий билим йўналишлари.</small><span class="module-more">Батафсил <span aria-hidden="true">↓</span></span></button>
        <button class="petroleum-home-module" type="button" data-home-module="geography" aria-expanded="false" aria-controls="petroleum-module-details"><span>04 · ГЕОГРАФИЯ</span><strong>Жаҳон нефть атласи</strong><small>Оммавий манбага асосланган қатламлар режада.</small><span class="module-more">Батафсил <span aria-hidden="true">↓</span></span></button>
      </div>
      <div class="petroleum-module-details" id="petroleum-module-details" aria-live="polite" hidden></div>
    </section>
    <section class="section-wrap home-market">
      <div class="section-heading"><div><div class="eyebrow">EIA · FRED</div><h2>Daily oil prices.<br><span>Sources in plain sight.</span></h2></div><p>Historical Brent and WTI spot-price observations, with dates and downloadable data. This is not a live market feed.</p></div>
      ${renderMarketTerminal()}
    </section>
    ${renderAdSlot("home-topics", "ПЛАТФОРМА БЎЙИЧА РЕКЛАМА ЖОЙИ", "Мавзули ҳамкорлик учун очиқ жой", "Табиат, геология, таълим ёки саноат технологиялари мавзусидаги реклама жойи. Ҳозирча ҳақиқий бренд ёки кампания йўқ.", "Намуна · ҳақиқий реклама эмас")}
    <section class="portal-strip section-wrap" aria-label="NEFT порталлари">
      <div class="strip-intro"><span>БИР САЙЁРА.</span><strong>КЎП ҚИРРАЛАР.</strong></div>
      ${featured.map((portal, index) => `<a class="strip-item" href="#/${portal.id}"><span class="strip-number">0${index + 1}</span><span class="strip-copy"><span>${portal.category}</span><strong>${portal.title}</strong></span>${icon("arrow")}</a>`).join("")}
    </section>
    <section class="earth-feature"><div class="section-wrap earth-feature-inner">
      <div class="earth-copy"><div class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span> САЙЁРАНЫ БОШҚАЧА КЎРИНГ</div><h2>NEFT <span>Earth</span></h2><p>Ресурслар, экотизимлар ва энергия тизимлари учун манбага асосланган интерактив атлас.</p><a class="button button-light" href="#/earth">Атлас ҳақида <span aria-hidden="true">↗</span></a><div class="earth-layer-preview"><span>РЕЖАЛАШТИРИЛГАН ҚАТЛАМЛАР</span><div>${layerNames.map(([, label]) => `<i>${label}</i>`).join("")}</div></div></div>
      <div class="earth-visual" aria-label="Ҳали маълумотлар билан тўлдирилмаган атлас интерфейси"><div class="earth-visual-top"><span><i></i> ИНТЕРАКТИВ АТЛАС</span><span>ТАНИШУВ ВЕРСИЯСИ</span></div><div class="earth-visual-lines"></div><div class="earth-visual-center"><span class="earth-visual-icon">${icon("globe")}</span><strong>Сайёра миқёсида фикрланг.</strong><p>Қатлам маълумотлари улангач харита шу ерда ишлайди.</p><span class="demo-label">РЕАЛ ХАРИТА МАЪЛУМОТИ ЙЎҚ</span></div><div class="earth-visual-controls"><span>ҚАТЛАМЛАР</span><i></i><i></i><i></i><b>ҲОЗИРЧА МАКЕТ</b></div><span class="earth-visual-corner">NEFT EARTH / 00.0°</span></div>
    </div></section>
    <section class="pathways-section section-wrap"><div class="section-heading"><div><div class="eyebrow">МУҲИМ МАВЗУЛАР</div><h2>Боғланган мавзулар.<br><span>Янги нуқтаи назар.</span></h2></div><p>Саволингиздан бошланг. Мавзу, ҳудуд ва ғоялар орасидаги аниқ боғланишларни кашф этинг.</p></div>
      <div class="pathways-grid">${pathways.map((portal, index) => `<a class="pathway-card pathway-card-${index + 1}" href="#/${portal.id}"><span class="pathway-number">0${index + 1} / ${portal.category}</span><span class="pathway-icon">${icon(portal.icon)}</span><strong>${portal.title}</strong><span class="pathway-description">${portal.description}</span><span class="pathway-link">Мавзуга ўтиш <span aria-hidden="true">↗</span></span></a>`).join("")}</div>
    </section>
    <section class="editorial-section"><div class="section-wrap editorial-inner"><div class="editorial-heading"><div class="eyebrow"><span class="eyebrow-dot"></span> БИЛИМГА ИШОНЧ</div><h2>Аввал манба.<br><span>Кейин хулоса.</span></h2></div><div class="editorial-body"><p>NEFT ҳақиқий маълумот ва текширилган тадқиқотлар билан ишлашни мақсад қилади. Манба, вақт, ўлчов ва чекловлар ҳар бир маълумот билан бирга кўрсатилади.</p><a href="#/trust" class="text-link">Ишонч тамойилларини ўқинг <span aria-hidden="true">→</span></a></div><div class="editorial-stamp">${icon("shield")}<span>ДАЪВО ЭМАС.<br>МАНБАГА АСОС.</span></div></div></section>
    <section class="next-section section-wrap"><div><div class="eyebrow">КЕЙИНГИ ҚАДАМ</div><h2>Сизни нима қизиқтиради?</h2></div><form class="inline-search" id="home-search"><label class="sr-only" for="home-search-input">Мавзуни қидириш</label>${icon("search")}<input id="home-search-input" type="search" placeholder="Мавзу, ресурс ёки савол..."><button type="submit" aria-label="Қидириш">→</button></form><p>Излаш мумкин: <a href="#/earth">Ер атласи</a>, <a href="#/nature">экотизимлар</a>, <a href="#/energy">энергия</a> ва <a href="#/science">тадқиқотлар</a>.</p></section>`;
}

function renderPortal(portal) {
  portal = localizedPortal(portal);
  const index = portals.findIndex((item) => item.id === portal.id);
  const related =
    portal.id === "earth"
      ? ["nature", "energy", "water", "forests", "climate", "minerals"]
      : ["earth", "science", "reports", "trust"].filter(
          (id) => id !== portal.id,
        );
  const relatedPortals = [...new Set(related)]
    .map((id) => localizedPortal(portalById.get(id)))
    .filter(Boolean)
    .slice(0, 4);
  if (portal.id === "earth") return renderEarth(portal);
  if (portal.id === "explore") return renderExplore(portal);
  return `
    <section class="portal-page section-wrap"><div class="breadcrumbs"><a href="#/">Бош саҳифа</a><span>/</span><span>${portal.category}</span></div>
      <div class="portal-hero"><div class="portal-hero-copy"><div class="eyebrow"><span class="eyebrow-dot"></span> ${portal.eyebrow}</div><h1>${portal.title}</h1><p class="portal-lead">${portal.description}</p><div class="portal-meta"><span>${String(index + 1).padStart(2, "0")}</span><i></i><span>NEFT МАВЗУВИЙ ПОРТАЛИ</span></div></div><div class="portal-symbol">${icon(portal.icon)}<span>NEFT / ${String(index + 1).padStart(2, "0")}</span><i class="symbol-ring symbol-ring-one"></i><i class="symbol-ring symbol-ring-two"></i></div></div>
      <div class="portal-content-grid"><div class="portal-main-column"><section class="portal-intro-panel"><div class="eyebrow">УШБУ БЎЛИМ ҲАҚИДА</div><p>${portal.description}</p><div class="planned-note"><span class="planned-icon">${icon("spark")}</span><div><strong>Очиқ ва шаффоф ҳолат</strong><p>${portal.note}</p></div></div></section><section class="portal-topics"><div class="section-heading compact-heading"><div><div class="eyebrow">ЙЎНАЛИШЛАР</div><h2>Мавзуларни ўрганиш</h2></div></div><div class="topic-list">${portal.links.map((item, i) => `<div class="topic-row"><span class="topic-row-number">${String(i + 1).padStart(2, "0")}</span><strong>${item}</strong><span class="topic-row-status">Режада</span></div>`).join("")}</div></section></div>
      <aside class="portal-sidebar"><div class="sidebar-card"><div class="eyebrow">МАНБАГА САДОҚАТ</div><span class="sidebar-icon">${icon("shield")}</span><h3>Аниқ маълумот.<br>Аниқ манба.</h3><p>Ҳар бир факт учун манба, сана ва маълумот чекловлари очиқ кўрсатилади.</p><a class="text-link" href="#/trust">Батафсил <span aria-hidden="true">→</span></a></div><div class="sidebar-card sidebar-related"><div class="eyebrow">БОҒЛИҚ БЎЛИМЛАР</div>${relatedPortals.map((item) => `<a href="#/${item.id}">${item.title}<span aria-hidden="true">↗</span></a>`).join("")}<a href="#/explore" class="related-all">Барча бўлимлар <span aria-hidden="true">→</span></a></div></aside></div>
      <section class="portal-next"><div><div class="eyebrow">ТАЯНЧ БЎЛИМ</div><h2>Ерни ўзаро боғланган<br>тизим сифатида ўрганинг.</h2></div><a class="button button-dark" href="#/earth">NEFT Earth’га ўтиш <span aria-hidden="true">↗</span></a></section></section>`;
}

function renderEarth(portal) {
  return `<section class="earth-page section-wrap"><div class="breadcrumbs"><a href="#/">Бош саҳифа</a><span>/</span><span>Интерактив атлас</span></div>
    <div class="earth-page-heading"><div><div class="eyebrow"><span class="eyebrow-dot"></span> ${portal.eyebrow}</div><h1>NEFT <span>Earth</span></h1><p>${portal.description}</p></div><span class="earth-version">АТЛАС / ТАНИШУВ</span></div>
    <div class="map-workspace"><aside class="map-layer-panel"><div class="layer-panel-heading"><div><span class="eyebrow">NEFT EARTH МАЪЛУМОТ ҚАТЛАМЛАРИ</span><h2>Қатламлар</h2></div></div><p class="layer-panel-help">Қатламни ёқиш учун белгиланг. Харита кўринаётган ҳудуддаги объектлар манбадан юкланади.</p>
      <div class="layer-list">${layerNames.map(([key, label, layerIcon]) => `<label class="layer-option" for="layer-${key}"><input id="layer-${key}" type="checkbox" name="layer" value="${key}"><span class="layer-toggle" aria-hidden="true"></span><span class="layer-icon">${icon(layerIcon)}</span><span>${label}</span></label>`).join("")}</div><div class="layer-selection" id="layer-selection" role="status" aria-live="polite">Қатламдан бирини танланг.</div><div class="filter-divider"></div>
      <div class="source-note">Манба: OpenStreetMap ҳисса қўшувчилари. Белгилар очиқ харита объектларининг марказини кўрсатади. Ҳар қатламда кўпи билан 80 та объект кўрсатилади. Ҳаво сифати қатлами станция жойларини кўрсатади, ўлчовларни эмас.</div></aside>
      <div class="map-canvas" role="region" aria-label="NEFT Earth интерактив дунё харитаси"><div id="earth-map" class="earth-map" aria-label="OpenStreetMap географик харитаси"></div><div class="map-coordinate coordinate-top">NEFT / EARTH SYSTEMS</div><div class="map-coordinate coordinate-bottom" id="map-coordinate-readout">БАЗАВИЙ ХАРИТА · OPENSTREETMAP</div><div class="map-status-notice" id="map-status-notice" role="status" hidden></div>
        <div class="map-zoom-controls" aria-label="Харита назорати"><button type="button" id="map-zoom-in" aria-label="Яқинлаштириш">+</button><button type="button" id="map-zoom-out" aria-label="Узоқлаштириш">−</button></div></div></div>
    <section class="earth-method"><div><div class="eyebrow">МАЪЛУМОТ МЕТОДОЛОГИЯСИ</div><h2>Манбалар билан бирга<br>кўрсатилган дунё.</h2></div><p>Танланган қатламлар OpenStreetMap’нинг очиқ белгиларидан ҳозирги харита ҳудуди бўйича юкланади. Объект саҳифасида асл OSM ёзувини очиш мумкин. Бу қатламлар ҳаво сифати каби ўлчовларни ўз ичига олмайди ва расмий NEFT маълумотлари ҳисобланмайди.</p><a class="text-link" href="#/trust">Ишонч ва манбалар <span aria-hidden="true">→</span></a></section></section>`;
}

function renderExplore(portal) {
  return `<section class="explore-page section-wrap"><div class="breadcrumbs"><a href="#/">Бош саҳифа</a><span>/</span><span>Кашф этиш</span></div><div class="explore-heading"><div class="eyebrow"><span class="eyebrow-dot"></span> ${portal.eyebrow}</div><h1>Билимга кириш йўлини<br><span>ўзингиз танланг.</span></h1><p>${portal.description}</p></div>
    ${navigationSections.map((section) => `<section class="directory-section"><div class="directory-label">${section.label}</div><div class="directory-links">${section.links.map(([id, label]) => `<a class="directory-link" href="${sectionHref(id)}"><span>${label}</span>${icon("arrow")}</a>`).join("")}</div></section>`).join("")}<div class="explore-integrity">${icon("shield")}<p>${portal.note}</p></div></section>`;
}

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
}

function renderSearch(query) {
  const normalized = normalizeLocaleSearch(query);
  const matches = normalized
    ? getSearchEntries().filter((entry) =>
        normalizeLocaleSearch(entry.title + " " + entry.searchText + " " + entry.description + " " + entry.category)
          .includes(normalized),
      )
    : [];
  return translateMarkup(`<section class="search-page section-wrap"><div class="breadcrumbs"><a href="#/">Бош саҳифа</a><span>/</span><span>Қидириш</span></div><div class="eyebrow"><span class="eyebrow-dot"></span> NEFT БИЛИМ КАТАЛОГИ</div><h1>Қидирув <span>натижалари.</span></h1>
    <form class="search-results-form" id="results-search"><label class="sr-only" for="results-search-input">Қидириш</label>${icon("search")}<input id="results-search-input" value="${escapeHtml(query)}" type="search" placeholder="Мавзуни киритинг..."><button class="button button-primary" type="submit">Қидириш <span aria-hidden="true">→</span></button></form>
    ${normalized ? `<p class="search-results-count">${matches.length ? `${matches.length} та бўлим топилди` : "Мос бўлим топилмади"} · “${escapeHtml(query)}” сўрови бўйича</p>` : `<p class="search-results-count">Мавзу номини ёзинг ёки бўлимлар каталоги билан танишинг.</p>`}
    ${matches.length ? `<div class="search-result-list">${matches.map((portal, i) => `<a class="search-result" href="#/${portal.route}"><span class="search-result-number">${String(i + 1).padStart(2, "0")}</span><span><small>${portal.category}</small><strong>${portal.title}</strong><span>${portal.description}</span></span>${icon("arrow")}</a>`).join("")}</div>` : `<div class="search-empty">${icon("search")}<h2>Бошқа сўз билан қидириб кўринг.</h2><p>NEFT ҳали ишлаб чиқилмоқда. Барча бўлимлар каталогда ва уларнинг иш ҳолати билан кўрсатилган.</p><a class="button button-dark" href="#/explore">Бўлимларни кўриш <span aria-hidden="true">↗</span></a></div>`}</section>`);
}

function renderHomeModuleDetails(moduleId) {
  const english = locale === "en";
  const marketSnapshot = window.NEFT_MARKET_DATA;
  const latestMarketDate = marketSnapshot?.series?.DCOILBRENTEU?.observations?.at(-1)?.[0];
  const details = {
    markets: {
      title: english ? "Historical oil-market data" : "Нефть бозори тарихий маълумотлари",
      description: english
        ? marketSnapshot
          ? `The bundled Brent and WTI series contains daily spot-price observations from EIA, distributed by FRED. Retrieved ${formatMarketDate(marketSnapshot.retrievalDate)}; the latest Brent observation is ${formatMarketDate(latestMarketDate)}. This is a historical snapshot—not a live quote, futures price, or trading service.`
          : "Historical Brent and WTI source data is not available in this browser right now. No live market feed is connected."
        : marketSnapshot
          ? `Brent ва WTI қаторларида EIA’нинг FRED орқали тарқатилган кунлик спот нархлари бор. ${formatMarketDate(marketSnapshot.retrievalDate)} куни олинган; Brent бўйича охирги кузатув санаси — ${formatMarketDate(latestMarketDate)}. Бу тарихий snapshot, жонли котировка ёки савдо хизмати эмас.`
          : "Тарихий Brent ва WTI маълумотлари ҳозир мавжуд эмас. Жонли бозор маълумотлари ҳам уланмаган.",
      route: "#/petroleum/oil-market-terminal",
      action: english ? "Open oil-market terminal" : "Нефть бозори терминалини очиш",
      source: `<a href="https://fred.stlouisfed.org/series/DCOILBRENTEU" target="_blank" rel="noopener noreferrer">FRED · Brent</a> · <a href="https://fred.stlouisfed.org/series/DCOILWTICO" target="_blank" rel="noopener noreferrer">FRED · WTI</a>`,
      sourceLabel: english ? "Sources" : "Манбалар",
    },
    geology: {
      title: english ? "Oilfields & geology" : "Нефть конлари ва геология",
      description: english
        ? "This section explains petroleum geology, exploration, reserves terminology, and field records. NEFT has not connected a verified oilfield dataset yet, so no field locations, operators, reserves, or production figures are shown."
        : "Бу бўлим нефт геологияси, қидирув, захира атамалари ва кон ёзувларини тушунтиради. Ҳозирча текширилган конлар тўплами уланмаган; шу сабаб кон координаталари, операторлар, захира ёки ишлаб чиқариш рақамлари кўрсатилмайди.",
      route: "#/petroleum/oilfield-database",
      action: english ? "View oilfield reference" : "Конлар маълумотномасини кўриш",
    },
    engineering: {
      title: english ? "Engineering & technology" : "Муҳандислик ва технология",
      description: english
        ? "Browse educational references on drilling, well control, completions, reservoir engineering, and offshore systems. These pages are learning material—not operating instructions, live equipment data, or verified site-specific guidance."
        : "Бурғилаш, қудуқ назорати, қудуқни тугаллаш, қатлам муҳандислиги ва денгиздаги тизимларга оид таълимий маълумотларни кўринг. Саҳифалар ўқув материали бўлиб, ишлаб чиқариш кўрсатмаси, жонли ускуна маълумоти ёки муайян объект бўйича тасдиқланган йўриқнома эмас.",
      route: "#/petroleum/drilling-engineering",
      action: english ? "Explore engineering topics" : "Муҳандислик мавзуларини кўриш",
    },
    geography: {
      title: english ? "Global petroleum atlas" : "Жаҳон нефть атласи",
      description: english
        ? "NEFT Earth includes selectable OpenStreetMap features, including tagged oil-and-gas objects where mapped. These are public map records, not verified NEFT datasets or reserve and production data."
        : "NEFT Earth’да OpenStreetMap’нинг танланадиган объектлари, жумладан харитага киритилган нефть-газ белгилари бор. Улар очиқ харита ёзувлари, текширилган NEFT тўплами ёки захира ва ишлаб чиқариш маълумоти эмас.",
      route: "#/earth",
      action: english ? "Open NEFT Earth map" : "NEFT Earth харитасини очиш",
      source: `<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>`,
      sourceLabel: english ? "Basemap attribution" : "Базавий харита манбаси",
    },
  }[moduleId];

  if (!details) return "";
  return `<div class="petroleum-module-details-content"><div class="petroleum-module-details-copy"><span class="eyebrow">${english ? "DETAILS" : "БАТАФСИЛ"}</span><h3>${details.title}</h3><p>${details.description}</p>${details.source ? `<p class="module-source"><strong>${details.sourceLabel}:</strong> ${details.source}</p>` : ""}</div><div class="petroleum-module-details-actions"><a class="text-link" href="${details.route}">${details.action} <span aria-hidden="true">→</span></a><button class="module-close" type="button" data-close-home-module>${english ? "Close" : "Ёпиш"} <span aria-hidden="true">×</span></button></div></div>`;
}

function getSearchEntries() {
  return [
    ...portals.map((sourcePortal) => {
      const portal = localizedPortal(sourcePortal);
      return ({
      route: portal.id,
      title: portal.title,
      description: portal.description,
      category: portal.category,
      searchText: `${portal.eyebrow} ${portal.links.join(" ")}`,
      icon: portal.icon,
    });}),
    ...petroleumTopics.map((sourceTopic) => {
      const topic = localizedTopic(sourceTopic);
      return ({
      route: `petroleum/${topic.id}`,
      title: topic.title,
      description: topic.description,
      category: `${locale === "en" ? "Petroleum" : "Нефть"} · ${topic.sectionLabel}`,
      searchText: `${topic.note} ${topic.sectionLabel}`,
      icon: "well",
    });}),
  ];
}

function routeFromHash() {
  const hash = window.location.hash.slice(1) || "/";
  const questionIndex = hash.indexOf("?");
  const path = questionIndex < 0 ? hash : hash.slice(0, questionIndex);
  const params = new URLSearchParams(
    questionIndex < 0 ? "" : hash.slice(questionIndex + 1),
  );
  const routeId = decodeURIComponent(path.replace(/^\/+/, "") || "home");
  return {
    id: petroleumTopicById.has(routeId) ? `petroleum/${routeId}` : routeId,
    query: params.get("q") || "",
  };
}

let disposeGlobe = () => {};
let disposeEarthMap = () => {};
let disposeLiveMarket = () => {};

function initializeEarthMap() {
  const mapElement = document.querySelector("#earth-map");
  if (!mapElement) return () => {};

  const notice = document.querySelector("#map-status-notice");
  const showNotice = (message) => {
    notice.textContent = translateMarkup(message);
    notice.hidden = false;
  };

  if (!window.L) {
    showNotice(locale === "en"
      ? "The map library could not be loaded. Check your internet connection."
      : "Харита кутубхонаси юкланмади. Интернет алоқасини текширинг.");
    return () => {};
  }

  const map = window.L.map(mapElement, {
    zoomControl: false,
    scrollWheelZoom: true,
    worldCopyJump: true,
  }).setView([41.3, 64.6], 4);
  const tiles = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
  }).addTo(map);
  window.L.control.scale({ imperial: false, metric: true }).addTo(map);

  tiles.on("tileerror", () => {
    showNotice(locale === "en"
      ? "Map tiles could not be loaded. Check your internet connection."
      : "Реал харита плиткалари юкланмади. Интернет алоқасини текширинг.");
  });

  document.querySelector("#map-zoom-in")?.addEventListener("click", () => map.zoomIn());
  document.querySelector("#map-zoom-out")?.addEventListener("click", () => map.zoomOut());
  const coordinateReadout = document.querySelector("#map-coordinate-readout");
  const updateCoordinateReadout = () => {
    const { lat, lng } = map.getCenter();
    coordinateReadout.textContent = translateMarkup(lat.toFixed(3) + "°, " + lng.toFixed(3) + "° · " + (locale === "en" ? "BASEMAP · OPENSTREETMAP" : "БАЗАВИЙ ХАРИТА · OPENSTREETMAP"));
  };
  const layerInputs = [...document.querySelectorAll('input[name="layer"]')];
  const layerStatus = document.querySelector("#layer-selection");
  const layerGroups = new Map();
  const layerCounts = new Map();
  const layerErrors = new Map();
  const activeRequests = new Set();
  const minimumDataZoom = 6;
  const maximumLayerArea = 1.25;
  let refreshTimer;
  let requestRevision = 0;

  const layerGroup = (key) => {
    if (!layerGroups.has(key)) layerGroups.set(key, window.L.layerGroup());
    return layerGroups.get(key);
  };
  const selectedLayers = () =>
    layerInputs.filter((input) => input.checked).map((input) => input.value);
  const updateLayerStatus = (message) => {
    if (layerStatus) layerStatus.textContent = translateMarkup(message);
  };
  const statusMessage = (kind, values = {}) => {
    const english = locale === "en";
    if (kind === "empty") return english ? "Select one or more layers to see mapped features." : "Қатламдан бирини танланг.";
    if (kind === "zoom") return english ? "Zoom in to load mapped features for this area." : "Қатлам объектларини юклаш учун харитани яқинлаштиринг.";
    if (kind === "loading") return english ? `Loading ${values.count} map layer${values.count === 1 ? "" : "s"}…` : `${values.count} та қатлам маълумотлари юкланмоқда…`;
    if (kind === "error") return english ? "Could not load layer data. Please try again later." : "Қатлам маълумотини юклаб бўлмади. Кейинроқ қайта уриниб кўринг.";
    if (kind === "none") return english ? "No matching OpenStreetMap features found in this area." : "Бу ҳудудда OpenStreetMap’да мос объект топилмади.";
    if (kind === "loaded") return english
      ? `${values.layers} layer${values.layers === 1 ? "" : "s"} selected · ${values.features} map feature${values.features === 1 ? "" : "s"} in view`
      : `${values.layers} та қатлам танланган · ${values.features} та харита объекти`;
    return "";
  };
  const showLayerFailure = (message) => {
    if (notice) {
      notice.textContent = translateMarkup(message);
      notice.hidden = false;
    }
  };
  const cancelLayerRequests = () => {
    requestRevision++;
    activeRequests.forEach((controller) => controller.abort());
    activeRequests.clear();
  };
  const getFeaturePosition = (element) => {
    const position = element.center || element;
    if (!Number.isFinite(position.lat) || !Number.isFinite(position.lon)) return null;
    if (position.lat < -90 || position.lat > 90 || position.lon < -180 || position.lon > 180) return null;
    return [position.lat, position.lon];
  };
  const makeFeatureMarker = (key, element) => {
    const position = getFeaturePosition(element);
    if (!position) return null;
    const tags = element.tags || {};
    const name = tags["name:en"] || tags.name || tags["name:uz"] || tags.operator || (locale === "en" ? "Unnamed mapped feature" : "Номсиз харита объекти");
    const osmUrl = `https://www.openstreetmap.org/${encodeURIComponent(element.type)}/${encodeURIComponent(element.id)}`;
    const marker = window.L.circleMarker(position, {
      radius: 6,
      color: earthLayerSources[key].color,
      fillColor: earthLayerSources[key].color,
      fillOpacity: 0.78,
      weight: 1.5,
    });
    const popupDescription = key === "air_quality"
      ? locale === "en"
        ? "Monitoring-station location only; measurement readings are not included in this map layer."
        : "Мониторинг станциясининг жойлашуви; ўлчов натижалари бу харита қатламида мавжуд эмас."
      : locale === "en"
        ? "The map marker shows the feature's mapped center, not its exact geometry."
        : "Харита белгиси объектнинг аниқ шаклини эмас, OSM маълумотидаги марказий нуқтани кўрсатади.";
    const safeName = escapeHtml(String(name));
    marker.bindPopup(`<strong>${safeName}</strong><p>${escapeHtml(popupDescription)}</p><a href="${osmUrl}" target="_blank" rel="noopener noreferrer">${locale === "en" ? "Open OpenStreetMap feature" : "OpenStreetMap объектини очиш"} ↗</a>`);
    return marker;
  };
  const fetchLayerElements = async (key, bounds, signal) => {
    const south = Math.max(-85, bounds.getSouth());
    const west = Math.min(180, Math.max(-180, bounds.getWest()));
    const north = Math.min(85, bounds.getNorth());
    const east = Math.min(180, Math.max(-180, bounds.getEast()));
    const params = new URLSearchParams({
      layer: key,
      south: south.toFixed(5),
      west: west.toFixed(5),
      north: north.toFixed(5),
      east: east.toFixed(5),
    });
    const response = await fetch(`/api/earth-layer?${params}`, { signal });
    let payload;
    try {
      payload = await response.json();
    } catch (error) {
      throw new Error(`Map data service returned an invalid response: ${error.message}`);
    }
    if (!response.ok) throw new Error(payload.message || "OpenStreetMap feature query failed");
    if (!Array.isArray(payload.elements)) throw new Error("OpenStreetMap returned an invalid feature list");
    return payload.elements;
  };
  const cancelScheduledRefresh = () => {
    clearTimeout(refreshTimer);
    cancelLayerRequests();
  };
  const refreshSelectedLayers = () => {
    cancelScheduledRefresh();
    const revision = requestRevision;
    const selected = selectedLayers();
    layerInputs.forEach((input) => {
      const group = layerGroups.get(input.value);
      if (group && !input.checked) {
        group.clearLayers();
        map.removeLayer(group);
        layerCounts.delete(input.value);
        layerErrors.delete(input.value);
      }
    });

    if (!selected.length) {
      if (notice) notice.hidden = true;
      updateLayerStatus(statusMessage("empty"));
      return;
    }
    const bounds = map.getBounds();
    const south = Math.max(-85, bounds.getSouth());
    const west = Math.min(180, Math.max(-180, bounds.getWest()));
    const north = Math.min(85, bounds.getNorth());
    const east = Math.min(180, Math.max(-180, bounds.getEast()));
    const viewportArea = south < north && west < east
      ? (north - south) * (east - west) * Math.cos(((south + north) / 2) * Math.PI / 180)
      : Number.POSITIVE_INFINITY;
    if (map.getZoom() < minimumDataZoom || viewportArea > maximumLayerArea) {
      selected.forEach((key) => {
        const group = layerGroups.get(key);
        if (group) {
          group.clearLayers();
          map.removeLayer(group);
        }
        layerCounts.delete(key);
      });
      updateLayerStatus(statusMessage("zoom"));
      return;
    }

    updateLayerStatus(statusMessage("loading", { count: selected.length }));
    refreshTimer = setTimeout(async () => {
      for (const key of selected) {
        if (revision !== requestRevision) return;
        const group = layerGroup(key);
        group.clearLayers();
        group.addTo(map);
        const controller = new AbortController();
        activeRequests.add(controller);
        const timeout = setTimeout(() => controller.abort(), 45000);
        try {
          const elements = await fetchLayerElements(key, map.getBounds(), controller.signal);
          if (revision !== requestRevision) return;
          let featureCount = 0;
          elements.forEach((element) => {
            const marker = makeFeatureMarker(key, element);
            if (marker) {
              group.addLayer(marker);
              featureCount++;
            }
          });
          layerCounts.set(key, featureCount);
          layerErrors.delete(key);
        } catch (error) {
          if (error.name === "AbortError") return;
          layerErrors.set(key, error);
          showLayerFailure(statusMessage("error"));
        } finally {
          clearTimeout(timeout);
          activeRequests.delete(controller);
        }
      }
      if (revision !== requestRevision) return;
      const failedCount = selected.filter((key) => layerErrors.has(key)).length;
      if (failedCount) {
        updateLayerStatus(statusMessage("error"));
        return;
      }
      const features = selected.reduce((sum, key) => sum + (layerCounts.get(key) || 0), 0);
      updateLayerStatus(features ? statusMessage("loaded", { layers: selected.length, features }) : statusMessage("none"));
      if (notice) notice.hidden = true;
    }, 300);
  };

  layerInputs.forEach((input) => input.addEventListener("change", refreshSelectedLayers));
  map.on("moveend", refreshSelectedLayers);
  map.on("moveend", updateCoordinateReadout);
  updateCoordinateReadout();

  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;
    cancelScheduledRefresh();
    map.off("moveend", updateCoordinateReadout);
    map.off("moveend", refreshSelectedLayers);
    map.remove();
  };
}

function render() {
  const cleanupGlobe = disposeGlobe;
  const cleanupEarthMap = disposeEarthMap;
  const cleanupLiveMarket = disposeLiveMarket;
  disposeGlobe = () => {};
  disposeEarthMap = () => {};
  disposeLiveMarket = () => {};
  cleanupGlobe();
  cleanupEarthMap();
  cleanupLiveMarket();
  const { id, query } = routeFromHash();
  const [routePrefix, topicId] = id.split("/");
  const sourcePortal = portalById.get(id);
  const sourceTopic = routePrefix === "petroleum" && topicId ? petroleumTopicById.get(topicId) : null;
  const portal = sourcePortal ? localizedPortal(sourcePortal) : null;
  const topic = sourceTopic ? localizedTopic(sourceTopic) : null;
  root.innerHTML = translateMarkup(
    id === "home"
      ? renderHome()
      : id === "search"
        ? renderSearch(query)
        : id === "petroleum"
          ? renderPetroleumDirectory()
          : topic
            ? renderPetroleumTopic(topic)
        : portal
          ? renderPortal(portal)
          : renderPortal(localizedPortal(portalById.get("explore"))),
  );
  disposeLiveMarket = initializeLiveMarketPanel();
  const pageTitle = locale === "en"
    ? id === "home" ? "NEFT — Global Petroleum Intelligence"
      : topic ? topic.title + " — NEFT Petroleum"
        : (portal?.title || (id === "search" ? "Search" : "Explore NEFT")) + " — NEFT"
    : id === "home" ? "NEFT — Neft sanoati, Yer va resurslar haqidagi bog‘langan bilim"
      : topic ? topic.title + " — NEFT neft sohasi"
        : (portal?.title || (id === "search" ? "Qidiruv" : "Bo‘limlar")) + " — NEFT";
  document.title = locale === "en" ? pageTitle : translateMarkup(pageTitle);
  applyStaticLocale();
  suggestions.hidden = true;
  mobileNavigation.hidden = true;
  petroleumMegaMenu.hidden = true;
  petroleumMenuButton.setAttribute("aria-expanded", "false");
  mobileMenuButton.setAttribute("aria-expanded", "false");
  mobileMenuButton.setAttribute("aria-label", localeMessages().openNav);
  bindRouteInteractions();
  if (id === "home") {
    const globe = document.querySelector("#hero-globe-canvas");
    if (globe) disposeGlobe = renderGlobe(globe);
  }
  if (id === "earth") disposeEarthMap = initializeEarthMap();
  if (topic?.id === "oil-market-terminal" || (id === "home" && document.querySelector("#market-chart"))) drawMarketChart();
  if (id === "petroleum") {
    document.querySelector("#petroleum-directory-search")
      ?.addEventListener("input", filterPetroleumDirectory);
  }
  if (id === "search")
    document
      .querySelector("#results-search")
      ?.addEventListener("submit", (event) => {
        event.preventDefault();
        openSearch(document.querySelector("#results-search-input").value);
      });
}

function filterPetroleumDirectory() {
  const query = normalizeLocaleSearch(document.querySelector("#petroleum-directory-search")?.value || "");
  let visibleCount = 0;
  document.querySelectorAll("[data-petroleum-topic]").forEach((card) => {
    const visible = normalizeLocaleSearch(card.dataset.petroleumTopic).includes(query);
    card.hidden = !visible;
    if (visible) visibleCount++;
  });
  document.querySelectorAll("[data-petroleum-section]").forEach((section) => {
    section.hidden = !section.querySelector("[data-petroleum-topic]:not([hidden])");
  });
  const noResults = document.querySelector("#petroleum-no-results");
  if (noResults) noResults.hidden = visibleCount > 0;
}

function bindRouteInteractions() {
  const focusDetails = document.querySelector("#petroleum-focus-details");
  const focusCards = [...document.querySelectorAll("[data-petroleum-focus]")];
  const closeFocusDetails = () => {
    focusCards.forEach((card) => card.setAttribute("aria-expanded", "false"));
    if (focusDetails) {
      focusDetails.hidden = true;
      focusDetails.innerHTML = "";
    }
  };
  focusCards.forEach((card) => {
    card.addEventListener("click", () => {
      const wasExpanded = card.getAttribute("aria-expanded") === "true";
      closeFocusDetails();
      if (wasExpanded || !focusDetails) return;
      card.setAttribute("aria-expanded", "true");
      focusDetails.innerHTML = translateMarkup(renderPetroleumFocusDetails(card.dataset.petroleumFocus));
      focusDetails.hidden = false;
      focusDetails.querySelector("[data-close-petroleum-focus]")?.addEventListener("click", closeFocusDetails);
    });
  });

  const moduleDetails = document.querySelector("#petroleum-module-details");
  const moduleCards = [...document.querySelectorAll("[data-home-module]")];
  const closeModuleDetails = () => {
    moduleCards.forEach((card) => card.setAttribute("aria-expanded", "false"));
    if (moduleDetails) {
      moduleDetails.hidden = true;
      moduleDetails.innerHTML = "";
    }
  };
  moduleCards.forEach((card) => {
    card.addEventListener("click", () => {
      const wasExpanded = card.getAttribute("aria-expanded") === "true";
      closeModuleDetails();
      if (wasExpanded || !moduleDetails) return;
      card.setAttribute("aria-expanded", "true");
      moduleDetails.innerHTML = translateMarkup(renderHomeModuleDetails(card.dataset.homeModule));
      moduleDetails.hidden = false;
      moduleDetails.querySelector("[data-close-home-module]")?.addEventListener("click", closeModuleDetails);
    });
  });
  document
    .querySelector("#home-search")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      openSearch(document.querySelector("#home-search-input").value);
    });
  document.querySelectorAll("[data-chart-range]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-chart-range]").forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
      const series = document.querySelector('[data-chart-series][aria-pressed="true"]')?.dataset.chartSeries || "both";
      drawMarketChart(Number(button.dataset.chartRange), series);
    });
  });
  document.querySelectorAll("[data-chart-series]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-chart-series]").forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
      const range = Number(document.querySelector('[data-chart-range][aria-pressed="true"]')?.dataset.chartRange || 365);
      drawMarketChart(range, button.dataset.chartSeries);
    });
  });
  document.querySelector("#download-market-csv")?.addEventListener("click", downloadMarketCsv);
}

function downloadMarketCsv() {
  const data = window.NEFT_MARKET_DATA;
  if (!data) return;
  const wti = new Map(data.series.DCOILWTICO.observations);
  const rows = [["date", "brent_europe_usd_per_barrel", "wti_cushing_usd_per_barrel"]];
  data.series.DCOILBRENTEU.observations.forEach(([date, brent]) => {
    rows.push([date, brent, wti.get(date) ?? ""]);
  });
  const blob = new Blob([rows.map((row) => row.join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `neft-oil-spot-prices-${data.retrievalDate}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openSearch(query) {
  const normalized = query.trim();
  if (!normalized) {
    searchInput.focus();
    return;
  }
  window.location.hash = `/search?q=${encodeURIComponent(normalized)}`;
}

function renderSuggestions(query) {
  const normalized = normalizeLocaleSearch(query);
  if (!normalized) {
    suggestions.hidden = true;
    suggestions.innerHTML = "";
    return;
  }
  const results = getSearchEntries()
    .filter((portal) =>
      normalizeLocaleSearch(portal.title + " " + portal.searchText + " " + portal.description + " " + portal.category)
        .includes(normalized),
    )
    .slice(0, 5);
  suggestions.innerHTML = translateMarkup(results.length
    ? `<span class="suggestion-caption">БЎЛИМЛАР</span>${results.map((portal) => `<a href="#/${portal.route}"><span>${icon(portal.icon)}</span><span><strong>${portal.title}</strong><small>${portal.category}</small></span>${icon("arrow")}</a>`).join("")}<button class="suggestion-all" type="button" data-search-query="${escapeHtml(query)}">“${escapeHtml(query)}” бўйича барча натижалар <span aria-hidden="true">→</span></button>`
    : `<span class="suggestion-caption">ҲОЗИРЧА НАТИЖА ЙЎҚ</span><a href="#/explore"><span>${icon("spark")}</span><span><strong>Бўлимлар каталоги</strong><small>Мавжуд мавзуларни кўриш</small></span>${icon("arrow")}</a>`);
  suggestions.hidden = false;
  suggestions
    .querySelector("[data-search-query]")
    ?.addEventListener("click", (event) =>
      openSearch(event.currentTarget.dataset.searchQuery),
    );
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  openSearch(searchInput.value);
});
searchInput.addEventListener("input", () =>
  renderSuggestions(searchInput.value),
);
searchInput.addEventListener("focus", () => {
  if (searchInput.value.trim()) renderSuggestions(searchInput.value);
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    suggestions.hidden = true;
    searchInput.blur();
  }
  if (event.key === "ArrowDown" && !suggestions.hidden) {
    suggestions.querySelector("a")?.focus();
    event.preventDefault();
  }
});
renderPetroleumMegaMenu();
petroleumMenuButton.addEventListener("click", () => {
  const expanded = petroleumMenuButton.getAttribute("aria-expanded") === "true";
  petroleumMenuButton.setAttribute("aria-expanded", String(!expanded));
  petroleumMegaMenu.hidden = expanded;
});
petroleumMenuButton.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" && petroleumMegaMenu.hidden) {
    event.preventDefault();
    petroleumMenuButton.click();
    petroleumMegaMenu.querySelector("a")?.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!searchForm.contains(event.target)) suggestions.hidden = true;
  if (!petroleumMegaMenu.contains(event.target) && !petroleumMenuButton.contains(event.target)) {
    petroleumMegaMenu.hidden = true;
    petroleumMenuButton.setAttribute("aria-expanded", "false");
  }
  if (
    !mobileNavigation.hidden &&
    !mobileNavigation.contains(event.target) &&
    !mobileMenuButton.contains(event.target)
  ) {
    mobileNavigation.hidden = true;
    mobileMenuButton.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !petroleumMegaMenu.hidden) {
    petroleumMegaMenu.hidden = true;
    petroleumMenuButton.setAttribute("aria-expanded", "false");
    petroleumMenuButton.focus();
  }
});
mobileMenuButton.addEventListener("click", () => {
  const expanded = mobileMenuButton.getAttribute("aria-expanded") === "true";
  mobileMenuButton.setAttribute("aria-expanded", String(!expanded));
  mobileMenuButton.setAttribute(
    "aria-label",
    locale === "en"
      ? localeMessages().openNav : localeMessages().closeNav,
  );
  mobileNavigation.hidden = expanded;
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    document.activeElement !== searchInput &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    event.preventDefault();
    searchInput.focus();
  }
});

function renderFooter() {
  document.querySelector("#copyright-year").textContent = String(
    new Date().getFullYear(),
  );
  document.querySelector("#footer-directory").innerHTML = translateMarkup(navigationSections
    .map(
      (section) =>
        `<div class="footer-column"><span>${section.label}</span>${section.links
          .slice(0, 4)
          .map(([id, label]) => `<a href="${sectionHref(id)}">${label}</a>`)
          .join("")}</div>`,
    )
    .join(""));
}

languagePicker.addEventListener("change", () => {
  const nextLocale = languagePicker.value;
  locale = supportedLocales.includes(nextLocale) ? nextLocale : "en";
  localStorage.setItem("neft-locale", locale);
  renderFooter();
  renderPetroleumMegaMenu();
  render();
});

window.addEventListener("hashchange", render);
renderFooter();
render();
