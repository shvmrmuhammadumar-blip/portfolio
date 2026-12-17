window.NEFT_LOCALES = window.NEFT_LOCALES || {};

(function registerGlobalLocales() {
  const sharedKeys = {
    "Бош саҳифа": ["Home", "首页", "الرئيسية", "Accueil", "Inicio", "Beranda", "मुखपृष्ठ"],
    "Нефть саноати": ["Petroleum", "石油行业", "صناعة النفط", "Industrie pétrolière", "Industria petrolera", "Industri minyak bumi", "पेट्रोलियम उद्योग"],
    "Табиат": ["Nature", "自然", "الطبيعة", "Nature", "Naturaleza", "Alam", "प्रकृति"],
    "Энергетика": ["Energy", "能源", "الطاقة", "Énergie", "Energía", "Energi", "ऊर्जा"],
    "Илм": ["Science", "科学", "العلوم", "Sciences", "Ciencia", "Sains", "विज्ञान"],
    "Нефть бўлимлари": ["Petroleum sectors", "石油领域", "قطاعات النفط", "Secteurs pétroliers", "Sectores petroleros", "Sektor minyak bumi", "पेट्रोलियम क्षेत्र"],
    "Қидириш...": ["Search...", "搜索...", "بحث...", "Rechercher...", "Buscar...", "Cari...", "खोजें..."],
    "Кашф этиш": ["Explore", "探索", "استكشف", "Explorer", "Explorar", "Jelajahi", "खोजें"],
    "Нефть платформаси": ["Petroleum platform", "石油平台", "منصة النفط", "Plateforme pétrolière", "Plataforma petrolera", "Platform minyak bumi", "पेट्रोलियम प्लेटफ़ॉर्म"],
    "Илм ва тадқиқот": ["Science & research", "科学与研究", "العلوم والبحث", "Sciences et recherche", "Ciencia e investigación", "Sains & penelitian", "विज्ञान और अनुसंधान"],
    "Янгиликлар": ["News", "新闻", "الأخبار", "Actualités", "Noticias", "Berita", "समाचार"],
    "Ташкилотлар": ["Organizations", "机构", "المنظمات", "Organisations", "Organizaciones", "Organisasi", "संगठन"],
    "Таълим": ["Learning", "学习", "التعلّم", "Apprentissage", "Aprendizaje", "Pembelajaran", "शिक्षा"],
    "NEFT ҳақида": ["About NEFT", "关于 NEFT", "حول NEFT", "À propos de NEFT", "Acerca de NEFT", "Tentang NEFT", "NEFT के बारे में"],
    "Манбалар ва методология": ["Sources & methodology", "来源与方法", "المصادر والمنهجية", "Sources et méthodologie", "Fuentes y metodología", "Sumber & metodologi", "स्रोत और कार्यप्रणाली"],
    "Нефть билим харитаси": ["Petroleum knowledge map", "石油知识图谱", "خريطة المعرفة النفطية", "Carte des connaissances pétrolières", "Mapa de conocimiento petrolero", "Peta pengetahuan minyak bumi", "पेट्रोलियम ज्ञान मानचित्र"],
    "Бозор терминали": ["Market terminal", "市场终端", "منصة السوق", "Terminal de marché", "Terminal de mercado", "Terminal pasar", "बाज़ार टर्मिनल"],
    "Жаҳон нефт атласи": ["Global petroleum atlas", "全球石油图集", "أطلس النفط العالمي", "Atlas pétrolier mondial", "Atlas petrolero mundial", "Atlas minyak bumi global", "वैश्विक पेट्रोलियम एटलस"],
    "ТЎЛИҚ ЙЎНАЛИШЛАР КАТАЛОГИ": ["FULL SUBJECT DIRECTORY", "完整主题目录", "دليل الموضوعات الكامل", "CATALOGUE COMPLET DES THÈMES", "CATÁLOGO COMPLETO DE TEMAS", "DIREKTORI TOPIK LENGKAP", "पूर्ण विषय निर्देशिका"],
    "Нефть мавзуларини қидириш": ["Search petroleum topics", "搜索石油主题", "ابحث في موضوعات النفط", "Rechercher des sujets pétroliers", "Buscar temas petroleros", "Cari topik minyak bumi", "पेट्रोलियम विषय खोजें"],
    "Мавзу бўйича қидириш...": ["Search topics...", "搜索主题...", "ابحث عن موضوع...", "Rechercher des sujets...", "Buscar temas...", "Cari topik...", "विषय खोजें..."],
    "Мос мавзулар топилмади. Бошқа сўз билан қидириб кўринг.": ["No matching topics. Try another search.", "没有找到匹配的主题，请尝试其他关键词。", "لم يتم العثور على موضوعات مطابقة. جرّب عبارة أخرى.", "Aucun sujet correspondant. Essayez une autre recherche.", "No se encontraron temas. Prueba otra búsqueda.", "Topik yang cocok tidak ditemukan. Coba kata lain.", "कोई मिलता-जुलता विषय नहीं मिला। दूसरा शब्द खोजें।"],
    "МАВЗУ": ["TOPICS", "主题", "الموضوعات", "SUJETS", "TEMAS", "TOPIK", "विषय"],
    "БУ БЎЛИМ НИМА УЧУН?": ["ABOUT THIS TOPIC", "关于此主题", "حول هذا الموضوع", "À PROPOS DE CE SUJET", "SOBRE ESTE TEMA", "TENTANG TOPIK INI", "इस विषय के बारे में"],
    "МАНБА ВА МЕТОДОЛОГИЯ": ["SOURCES & METHODOLOGY", "来源与方法", "المصادر والمنهجية", "SOURCES ET MÉTHODOLOGIE", "FUENTES Y METODOLOGÍA", "SUMBER & METODOLOGI", "स्रोत और कार्यप्रणाली"],
    "МАЪЛУМОТ ҲОЛАТИ": ["DATA STATUS", "数据状态", "حالة البيانات", "ÉTAT DES DONNÉES", "ESTADO DE LOS DATOS", "STATUS DATA", "डेटा स्थिति"],
    "Маълумот манбаси уланмаган": ["No data source connected", "尚未连接数据源", "لم يتم ربط مصدر بيانات", "Aucune source de données connectée", "No hay una fuente de datos conectada", "Sumber data belum terhubung", "कोई डेटा स्रोत कनेक्ट नहीं है"],
    "Маълумотлар босқичма-босқич уланади": ["Data connections are being added in stages", "数据源将分阶段接入", "سيتم ربط مصادر البيانات على مراحل", "Les sources de données seront ajoutées progressivement", "Las fuentes de datos se conectarán por etapas", "Sumber data akan dihubungkan secara bertahap", "डेटा स्रोत चरणों में जोड़े जा रहे हैं"],
    "Нефть спот нархлари": ["OIL SPOT PRICES", "原油现货价格", "أسعار النفط الفورية", "PRIX SPOT DU PÉTROLE", "PRECIOS AL CONTADO DEL PETRÓLEO", "HARGA SPOT MINYAK", "कच्चे तेल के हाजिर भाव"],
    "НЕФТЬ СПОТ НАРХЛАРИ": ["OIL SPOT PRICES", "原油现货价格", "أسعار النفط الفورية", "PRIX SPOT DU PÉTROLE", "PRECIOS AL CONTADO DEL PETRÓLEO", "HARGA SPOT MINYAK", "कच्चे तेल के हाजिर भाव"],
    "АҚШ доллари / баррель": ["USD / BARREL", "美元 / 桶", "دولار أمريكي / برميل", "USD / BARIL", "USD / BARRIL", "USD / BAREL", "अमेरिकी डॉलर / बैरल"],
    "ТАРИХИЙ КУЗАТУВЛАР": ["HISTORICAL OBSERVATIONS", "历史观测", "بيانات تاريخية", "OBSERVATIONS HISTORIQUES", "OBSERVACIONES HISTÓRICAS", "OBSERVASI HISTORIS", "ऐतिहासिक अवलोकन"],
    "Жонли савдо котировкаси эмас.": ["Not a live trading quote.", "非实时交易报价。", "ليس سعراً تداولياً مباشراً.", "Ce n’est pas une cotation de trading en direct.", "No es una cotización de trading en directo.", "Bukan kuotasi perdagangan langsung.", "यह लाइव ट्रेडिंग कोट नहीं है।"],
    "Нархлар динамикаси": ["Price history", "价格走势", "سجل الأسعار", "Historique des prix", "Historial de precios", "Riwayat harga", "मूल्य इतिहास"],
    "ХОМ НЕФТЬ СПОТ НАРХЛАРИ": ["CRUDE OIL SPOT PRICES", "原油现货价格", "أسعار النفط الخام الفورية", "PRIX SPOT DU PÉTROLE BRUT", "PRECIOS SPOT DEL CRUDO", "HARGA SPOT MINYAK MENTAH", "कच्चे तेल के हाजिर भाव"],
    "БЕНЧМАРКЛАР ТАҚҚОСЛАНИШИ": ["BENCHMARK COMPARISON", "基准价格比较", "مقارنة المؤشرات المرجعية", "COMPARAISON DES RÉFÉRENCES", "COMPARACIÓN DE REFERENCIAS", "PERBANDINGAN PATOKAN", "बेंचमार्क तुलना"],
    "Нархни контекстда ўқинг.": ["Read prices in context.", "结合背景解读价格。", "اقرأ الأسعار ضمن سياقها.", "Interprétez les prix dans leur contexte.", "Interpreta los precios en su contexto.", "Baca harga sesuai konteks.", "कीमतों को संदर्भ में समझें।"],
    "БЕНЧМАРК ФАРҚИ": ["BENCHMARK SPREAD", "基准价差", "فارق المؤشر المرجعي", "ÉCART ENTRE RÉFÉRENCES", "DIFERENCIAL ENTRE REFERENCIAS", "SELISIH PATOKAN", "बेंचमार्क अंतर"],
    "Брент минус WTI": ["Brent minus WTI", "布伦特减 WTI", "برنت ناقص غرب تكساس الوسيط", "Brent moins WTI", "Brent menos WTI", "Brent dikurangi WTI", "ब्रेंट घटा WTI"],
    "ҲОЗИР МАВЖУД": ["AVAILABLE NOW", "当前可用", "متاح حالياً", "DISPONIBLE", "DISPONIBLE", "TERSEDIA", "अभी उपलब्ध"],
    "ҲАЛИ УЛАНМАГАН": ["NOT CONNECTED YET", "尚未接入", "لم يتم الربط بعد", "PAS ENCORE CONNECTÉ", "AÚN NO CONECTADO", "BELUM TERHUBUNG", "अभी कनेक्ट नहीं"],
    "Бензин": ["Gasoline", "汽油", "البنزين", "Essence", "Gasolina", "Bensin", "पेट्रोल"],
    "Дизель": ["Diesel", "柴油", "الديزل", "Diesel", "Diésel", "Diesel", "डीज़ल"],
    "Фьючерслар": ["Futures", "期货", "العقود الآجلة", "Contrats à terme", "Futuros", "Futures", "वायदा"],
    "Фрахт индекси": ["Freight indices", "运费指数", "مؤشرات الشحن", "Indices de fret", "Índices de flete", "Indeks angkutan", "माल ढुलाई सूचकांक"],
    "Манба ва методология": ["Sources & methodology", "来源与方法", "المصادر والمنهجية", "Sources et méthodologie", "Fuentes y metodología", "Sumber & metodologi", "स्रोत और कार्यप्रणाली"],
    "Маълумотларни CSV сифатида юклаб олиш": ["Download data as CSV", "下载 CSV 数据", "تنزيل البيانات بصيغة CSV", "Télécharger les données au format CSV", "Descargar datos en CSV", "Unduh data sebagai CSV", "डेटा CSV के रूप में डाउनलोड करें"],
    "Нефть нархлари маълумотини юклаб бўлмади.": ["Oil-price data could not be loaded.", "无法加载油价数据。", "تعذر تحميل بيانات أسعار النفط.", "Impossible de charger les données sur les prix du pétrole.", "No se pudieron cargar los datos del precio del petróleo.", "Data harga minyak tidak dapat dimuat.", "तेल मूल्य डेटा लोड नहीं हो सका।"],
    "Манбага уланиш текширилмагунча нарх ёки диаграмма сохта рақам билан алмаштирилмайди.": ["Prices and charts are never replaced with fabricated values when a source is unavailable.", "数据源不可用时，不会用虚构数字替代价格或图表。", "لن تُستبدل الأسعار أو الرسوم البيانية بأرقام مختلقة عند تعذر المصدر.", "Les prix et graphiques ne seront jamais remplacés par des valeurs inventées si la source est indisponible.", "Los precios y gráficos nunca se sustituirán por cifras inventadas si la fuente no está disponible.", "Harga dan grafik tidak akan diganti dengan angka rekaan saat sumber tidak tersedia.", "स्रोत उपलब्ध न होने पर कीमतों या चार्ट में नकली आँकड़े नहीं दिखाए जाएँगे।"],
    "Иккаласи": ["Both", "两者", "كلاهما", "Les deux", "Ambos", "Keduanya", "दोनों"],
    "1 ой": ["1 month", "1个月", "شهر واحد", "1 mois", "1 mes", "1 bulan", "1 महीना"],
    "3 ой": ["3 months", "3个月", "3 أشهر", "3 mois", "3 meses", "3 bulan", "3 महीने"],
    "6 ой": ["6 months", "6个月", "6 أشهر", "6 mois", "6 meses", "6 bulan", "6 महीने"],
    "1 йил": ["1 year", "1年", "سنة واحدة", "1 an", "1 año", "1 tahun", "1 वर्ष"],
    "Бозорлар ва нарх меъёрлари": ["Markets & pricing", "市场与定价", "الأسواق والتسعير", "Marchés et prix", "Mercados y precios", "Pasar & harga", "बाज़ार और मूल्य निर्धारण"],
    "ГЕОЛОГИЯ ВА ҚИДИРУВ": ["GEOLOGY & EXPLORATION", "地质与勘探", "الجيولوجيا والاستكشاف", "GÉOLOGIE ET EXPLORATION", "GEOLOGÍA Y EXPLORACIÓN", "GEOLOGI & EKSPLORASI", "भूविज्ञान और अन्वेषण"],
    "МУҲАНДИСЛИК ВА ИШЛАБ ЧИҚАРИШ": ["ENGINEERING & OPERATIONS", "工程与运营", "الهندسة والعمليات", "INGÉNIERIE ET OPÉRATIONS", "INGENIERÍA Y OPERACIONES", "REKAYASA & OPERASI", "इंजीनियरिंग और संचालन"],
    "ИНФРАТУЗИЛМА ВА ҚАЙТА ИШЛАШ": ["INFRASTRUCTURE & REFINING", "基础设施与炼化", "البنية التحتية والتكرير", "INFRASTRUCTURES ET RAFFINAGE", "INFRAESTRUCTURA Y REFINACIÓN", "INFRASTRUKTUR & PENGOLAHAN", "अवसंरचना और शोधन"],
    "КОМПАНИЯЛАР ВА САРМОЯ": ["COMPANIES & INVESTMENT", "公司与投资", "الشركات والاستثمار", "ENTREPRISES ET INVESTISSEMENT", "EMPRESAS E INVERSIÓN", "PERUSAHAAN & INVESTASI", "कंपनियाँ और निवेश"],
    "Аниқ маълумот.": ["Clear information.", "清晰的信息。", "معلومات واضحة.", "Des informations claires.", "Información clara.", "Informasi yang jelas.", "स्पष्ट जानकारी।"],
    "Аниқ манба.": ["Clear sources.", "明确的来源。", "مصادر واضحة.", "Des sources claires.", "Fuentes claras.", "Sumber yang jelas.", "स्पष्ट स्रोत।"],
    "АВВАЛ МАНБА.": ["SOURCES FIRST.", "来源优先。", "المصادر أولاً.", "LES SOURCES D’ABORD.", "LAS FUENTES PRIMERO.", "UTAMAKAN SUMBER.", "पहले स्रोत।"],
    "Кейин хулоса.": ["Then conclusions.", "然后得出结论。", "ثم الاستنتاجات.", "Puis les conclusions.", "Después, las conclusiones.", "Lalu kesimpulan.", "फिर निष्कर्ष।"],
    "Боғланган мавзулар.": ["Connected topics.", "关联主题。", "موضوعات مترابطة.", "Sujets liés.", "Temas relacionados.", "Topik terkait.", "जुड़े हुए विषय।"],
    "Янги нуқтаи назар.": ["A new perspective.", "新的视角。", "منظور جديد.", "Un nouveau regard.", "Una nueva perspectiva.", "Perspektif baru.", "एक नया दृष्टिकोण।"],
    "Мавзуга ўтиш": ["Explore topic", "查看主题", "استكشف الموضوع", "Explorer le sujet", "Explorar tema", "Jelajahi topik", "विषय देखें"],
    "Бошқа мавзуларни кашф этинг": ["Explore related topics", "探索相关主题", "استكشف موضوعات ذات صلة", "Explorer les sujets associés", "Explora temas relacionados", "Jelajahi topik terkait", "संबंधित विषय देखें"],
    "БАТАФСИЛ": ["LEARN MORE", "了解更多", "اعرف المزيد", "EN SAVOIR PLUS", "MÁS INFORMACIÓN", "PELAJARI LEBIH LANJUT", "और जानें"],
    "БОҒЛИҚ БЎЛИМЛАР": ["RELATED SECTIONS", "相关栏目", "الأقسام ذات الصلة", "SECTIONS ASSOCIÉES", "SECCIONES RELACIONADAS", "BAGIAN TERKAIT", "संबंधित अनुभाग"],
    "Маълумот мавжуд эмас": ["Data unavailable", "暂无数据", "البيانات غير متاحة", "Données indisponibles", "Datos no disponibles", "Data tidak tersedia", "डेटा उपलब्ध नहीं"],
    "Ҳали маълумот йўқ": ["No dataset connected yet", "尚未接入数据集", "لا توجد مجموعة بيانات متصلة بعد", "Aucun jeu de données connecté pour le moment", "Aún no hay un conjunto de datos conectado", "Belum ada kumpulan data yang terhubung", "अभी कोई डेटासेट कनेक्ट नहीं है"],
    "Автоматик бозор оқими": ["AUTOMATED MARKET FEED", "自动市场数据流", "تدفق بيانات السوق التلقائي", "FLUX AUTOMATIQUE DU MARCHÉ", "FLUJO AUTOMÁTICO DEL MERCADO", "FEED PASAR OTOMATIS", "स्वचालित बाज़ार फ़ीड"],
    "Нархлар автоматик янгиланади": ["Prices update automatically", "价格自动更新", "تتحدث الأسعار تلقائياً", "Les prix sont actualisés automatiquement", "Los precios se actualizan automáticamente", "Harga diperbarui otomatis", "कीमतें अपने आप अपडेट होती हैं"],
    "Маълумот кечикиши биржа ва маълумот лицензиясига боғлиқ.": ["Data delays depend on the exchange and its market-data licence.", "数据延迟取决于交易所及其市场数据许可。", "يعتمد تأخر البيانات على البورصة وترخيص بيانات السوق.", "Le délai des données dépend de la bourse et de sa licence de données de marché.", "El retraso de los datos depende de la bolsa y de su licencia de datos de mercado.", "Keterlambatan data bergantung pada bursa dan lisensi data pasarnya.", "डेटा में देरी एक्सचेंज और उसके मार्केट-डेटा लाइसेंस पर निर्भर करती है।"],
    "Бу диаграмма маълумот провайдери орқали келади; у савдо буюртмаси эмас.": ["This chart is supplied by a market-data provider; it does not place trades.", "此图表由市场数据提供商提供；它不执行交易。", "يُعرض هذا الرسم عبر مزود بيانات السوق ولا ينفذ أوامر تداول.", "Ce graphique est fourni par un fournisseur de données de marché ; il ne passe aucun ordre.", "Este gráfico procede de un proveedor de datos de mercado; no ejecuta operaciones.", "Grafik ini disediakan oleh penyedia data pasar dan tidak mengeksekusi transaksi.", "यह चार्ट मार्केट-डेटा प्रदाता से आता है; यह कोई ट्रेड नहीं करता।"],
    "Нарх маълумоти ҳозирча юкланмади.": ["Market data is not available right now.", "当前无法加载市场数据。", "بيانات السوق غير متاحة حالياً.", "Les données de marché ne sont pas disponibles pour le moment.", "Los datos de mercado no están disponibles ahora.", "Data pasar belum tersedia saat ini.", "बाज़ार डेटा अभी उपलब्ध नहीं है।"],
    "Провайдер оқими": ["PROVIDER FEED", "数据提供商行情流", "تدفق مزود البيانات", "FLUX DU FOURNISSEUR", "FLUJO DEL PROVEEDOR", "FEED PENYEDIA", "प्रदाता फ़ीड"],
    "ПРОВАЙДЕР ОҚИМИ": ["PROVIDER FEED", "数据提供商行情流", "تدفق مزود البيانات", "FLUX DU FOURNISSEUR", "FLUJO DEL PROVEEDOR", "FEED PENYEDIA", "प्रदाता फ़ीड"],
    "АВТОМАТИК БОЗОР ОҚИМИ": ["AUTOMATED MARKET FEED", "自动市场数据流", "تدفق بيانات السوق التلقائي", "FLUX AUTOMATIQUE DU MARCHÉ", "FLUJO AUTOMÁTICO DEL MERCADO", "FEED PASAR OTOMATIS", "स्वचालित बाज़ार फ़ीड"],
    "Brent ва WTI — фьючерс бозори": ["Brent and WTI futures market", "布伦特与 WTI 期货市场", "سوق عقود برنت وغرب تكساس الوسيط الآجلة", "Marché à terme du Brent et du WTI", "Mercado de futuros Brent y WTI", "Pasar futures Brent dan WTI", "ब्रेंट और WTI वायदा बाज़ार"],
    "Котировкани очиш ↗": ["Open quote ↗", "查看报价 ↗", "فتح عرض السعر ↗", "Ouvrir la cotation ↗", "Abrir cotización ↗", "Buka kuotasi ↗", "कोटेशन खोलें ↗"],
    "Маълумот биржа қоидаларига кўра реал вақтда ёки кечикиб келиши мумкин. Бу таҳлил ва кузатув интерфейси; савдо буюртмаларини жойлаштирмайди.": ["Depending on exchange rules, data may be real-time or delayed. This is an analysis and monitoring interface; it does not place trades.", "根据交易所规则，数据可能为实时或延迟数据。本页面用于分析和监测，不会执行交易。", "وفقاً لقواعد البورصة، قد تكون البيانات مباشرة أو متأخرة. هذه واجهة للتحليل والمتابعة ولا تنفذ صفقات.", "Selon les règles de la bourse, les données peuvent être en temps réel ou différées. Cette interface sert à l’analyse et au suivi ; elle ne passe pas d’ordres.", "Según las normas de la bolsa, los datos pueden ser en tiempo real o retrasados. Esta interfaz sirve para análisis y seguimiento; no ejecuta operaciones.", "Sesuai aturan bursa, data dapat bersifat real-time atau tertunda. Antarmuka ini untuk analisis dan pemantauan; tidak mengeksekusi transaksi.", "एक्सचेंज के नियमों के अनुसार डेटा वास्तविक समय का या विलंबित हो सकता है। यह विश्लेषण और निगरानी इंटरफ़ेस है; इसमें ट्रेड नहीं किए जाते।"],
  };

  Object.assign(sharedKeys, {
    "Кунлик расмий спот нархларининг манбали snapshot’и. Энг сўнгги манба кузатуви:": [
      "A sourced snapshot of daily spot prices. Latest source observation:",
      "每日现货价格的来源快照。最新来源观测日期：",
      "لقطة موثقة لأسعار السوق الفورية اليومية. أحدث رصد من المصدر:",
      "Instantané sourcé des prix spot quotidiens. Dernière observation disponible :",
      "Instantánea documentada de los precios spot diarios. Última observación de la fuente:",
      "Cuplikan bersumber dari harga spot harian. Observasi sumber terbaru:",
      "दैनिक हाजिर कीमतों का स्रोत-आधारित स्नैपशॉट। स्रोत का नवीनतम अवलोकन:"
    ],
    "Европа хом нефть спот нархи": [
      "European crude oil spot price", "欧洲原油现货价格", "سعر النفط الخام الفوري في أوروبا",
      "Prix spot du pétrole brut européen", "Precio spot del crudo europeo", "Harga spot minyak mentah Eropa", "यूरोपीय कच्चे तेल का हाजिर भाव"
    ],
    "расмий кунлик спот кузатуви": [
      "official daily spot-price observation", "官方每日现货价格观测", "رصد يومي رسمي للسعر الفوري",
      "observation officielle quotidienne du prix spot", "observación oficial diaria del precio spot", "observasi harga spot harian resmi", "आधिकारिक दैनिक हाजिर मूल्य अवलोकन"
    ],
    "олдинги савдо кунига нисбатан": [
      "vs. previous trading day", "较上一交易日", "مقارنة بيوم التداول السابق",
      "par rapport à la séance précédente", "frente al día hábil anterior", "dibanding hari perdagangan sebelumnya", "पिछले कारोबारी दिन की तुलना में"
    ],
    "ДАВР МИНИМУМИ": [
      "PERIOD LOW", "期间最低", "أدنى سعر خلال الفترة", "MINIMUM DE LA PÉRIODE", "MÍNIMO DEL PERÍODO", "TERENDAH PERIODE", "अवधि का न्यूनतम"
    ],
    "ДАВР МАКСИМУМИ": [
      "PERIOD HIGH", "期间最高", "أعلى سعر خلال الفترة", "MAXIMUM DE LA PÉRIODE", "MÁXIMO DEL PERÍODO", "TERTINGGI PERIODE", "अवधि का अधिकतम"
    ],
    "ДАВР БОШИДАН": [
      "CHANGE SINCE PERIOD START", "较期初变化", "التغير منذ بداية الفترة",
      "VARIATION DEPUIS LE DÉBUT", "CAMBIO DESDE EL INICIO", "PERUBAHAN SEJAK AWAL PERIODE", "अवधि की शुरुआत से बदलाव"
    ],
    "Нархлар динамикаси": [
      "Price history", "价格走势", "سجل الأسعار", "Historique des prix", "Historial de precios", "Riwayat harga", "मूल्य इतिहास"
    ],
    "Нархни контекстда ўқинг.": [
      "Put prices in context.", "结合背景解读价格。", "اقرأ الأسعار ضمن سياقها.",
      "Interprétez les prix dans leur contexte.", "Interpreta los precios en su contexto.", "Baca harga sesuai konteks.", "कीमतों को संदर्भ में समझें।"
    ],
    "Брент ва WTI баҳолари турли ҳудудлардаги спот бозор кўрсаткичлари бўлиб, фьючерс шартномаси ёки чакана ёқилғи нархи эмас.": [
      "Brent and WTI are spot-market indicators for different locations, not futures contracts or retail fuel prices.",
      "Brent 和 WTI 是不同地区的现货市场指标，并非期货合约价格或零售燃油价格。",
      "يمثل سعرا برنت وغرب تكساس الوسيط مؤشرين فوريين لمناطق مختلفة، وليسا أسعار عقود آجلة أو وقود التجزئة.",
      "Le Brent et le WTI sont des indicateurs spot de régions différentes, et non des contrats à terme ou des prix de carburant à la pompe.",
      "Brent y WTI son indicadores del mercado spot de distintas regiones, no contratos de futuros ni precios minoristas de combustible.",
      "Brent dan WTI adalah indikator pasar spot dari wilayah berbeda, bukan harga kontrak futures atau harga BBM eceran.",
      "Brent और WTI अलग-अलग क्षेत्रों के हाजिर बाज़ार संकेतक हैं, वायदा अनुबंध या खुदरा ईंधन की कीमतें नहीं।"
    ],
    "Брент минус WTI": [
      "Brent minus WTI", "Brent 减 WTI", "برنت ناقص غرب تكساس الوسيط",
      "Brent moins WTI", "Brent menos WTI", "Brent dikurangi WTI", "Brent घटा WTI"
    ],
    "Unit: USD/barrel. Frequency: daily, not seasonally adjusted. This page ends at the latest available observation and does not show real-time prices.": [
      "Unit: USD/barrel. Frequency: daily, not seasonally adjusted. Historical observations only.",
      "单位：美元/桶。频率：每日，未作季节性调整。仅显示历史观测数据。",
      "الوحدة: دولار أمريكي/برميل. التكرار: يومي دون تعديل موسمي. البيانات تاريخية فقط.",
      "Unité : USD/baril. Fréquence : quotidienne, non corrigée des variations saisonnières. Données historiques uniquement.",
      "Unidad: USD/barril. Frecuencia: diaria, sin ajuste estacional. Solo datos históricos.",
      "Satuan: USD/barel. Frekuensi: harian, tidak disesuaikan secara musiman. Hanya data historis.",
      "इकाई: अमेरिकी डॉलर/बैरल। आवृत्ति: दैनिक, मौसमी समायोजन के बिना। केवल ऐतिहासिक डेटा।"
    ],
    "АҚШ EIA спот нархлар жадвали": [
      "U.S. EIA spot-price table", "美国 EIA 现货价格表", "جدول أسعار السوق الفورية لإدارة معلومات الطاقة الأمريكية",
      "Table des prix spot de l’EIA américaine", "Tabla de precios spot de la EIA de EE. UU.", "Tabel harga spot EIA AS", "अमेरिकी EIA हाजिर मूल्य तालिका"
    ],
    "Танланган даврда манбага тегишли етарли кузатув йўқ.": [
      "Not enough source observations for the selected period.",
      "所选期间的来源观测数据不足。", "لا توجد مشاهدات كافية من المصدر للفترة المحددة.",
      "Nombre d’observations insuffisant pour la période sélectionnée.",
      "No hay suficientes observaciones de la fuente para el período seleccionado.",
      "Observasi sumber tidak cukup untuk periode yang dipilih.",
      "चयनित अवधि के लिए स्रोत के पर्याप्त अवलोकन उपलब्ध नहीं हैं।"
    ],
    "Котировка реал вақтда янгиланмайди.": [
      "This quote is not updated in real time.", "此报价并非实时更新。", "لا يتم تحديث هذا السعر في الوقت الفعلي.",
      "Cette cotation n’est pas actualisée en temps réel.", "Esta cotización no se actualiza en tiempo real.",
      "Kuotasi ini tidak diperbarui secara real-time.", "यह कोटेशन रीयल-टाइम में अपडेट नहीं होता।"
    ],
    "Маълумотларни CSV сифатида юклаб олиш": [
      "Download data as CSV", "将数据下载为 CSV", "تنزيل البيانات بصيغة CSV",
      "Télécharger les données au format CSV", "Descargar datos en CSV", "Unduh data sebagai CSV", "डेटा CSV के रूप में डाउनलोड करें"
    ],
    "Нефть нархлари маълумотини юклаб бўлмади.": [
      "Could not load oil-price data.", "无法加载油价数据。", "تعذر تحميل بيانات أسعار النفط.",
      "Impossible de charger les données sur les prix du pétrole.", "No se pudieron cargar los datos del precio del petróleo.",
      "Data harga minyak tidak dapat dimuat.", "तेल मूल्य डेटा लोड नहीं हो सका।"
    ],
    "Манбага уланиш текширилмагунча нарх ёки диаграмма сохта рақам билан алмаштирилмайди.": [
      "Prices and charts will not be replaced with fabricated values if the source is unavailable.",
      "数据源不可用时，不会用虚构数值替代价格或图表。",
      "لن تُستبدل الأسعار أو الرسوم البيانية بأرقام مختلقة إذا تعذر الوصول إلى المصدر.",
      "Les prix et graphiques ne seront pas remplacés par des valeurs inventées si la source est indisponible.",
      "Los precios y gráficos no se sustituirán por cifras inventadas si la fuente no está disponible.",
      "Harga dan grafik tidak akan diganti dengan angka rekaan jika sumber tidak tersedia.",
      "स्रोत उपलब्ध न होने पर कीमतों या चार्ट में मनगढ़ंत आँकड़े नहीं दिखाए जाएँगे।"
    ],
    "Нархлар автоматик янгиланади": [
      "Prices update automatically", "价格自动更新", "تتحدث الأسعار تلقائياً",
      "Les prix sont actualisés automatiquement", "Los precios se actualizan automáticamente",
      "Harga diperbarui otomatis", "कीमतें अपने आप अपडेट होती हैं"
    ]
  });

  Object.assign(sharedKeys, {
    "Нефть ва нефт саноати": [
      "Petroleum & the Oil Industry", "石油与石油工业", "النفط وصناعة النفط", "Pétrole et industrie pétrolière", "Petróleo e industria petrolera", "Minyak bumi dan industri perminyakan", "पेट्रोलियम और तेल उद्योग"
    ],
    "NEFT’НИНГ АСОСИЙ МАВЗУСИ": [
      "NEFT’S CORE SUBJECT", "NEFT 的核心主题", "الموضوع الأساسي لمنصة NEFT", "THÈME CENTRAL DE NEFT", "TEMA CENTRAL DE NEFT", "TOPIK UTAMA NEFT", "NEFT का मुख्य विषय"
    ],
    "Нефть геологияси, қидирув, қазиб чиқариш, бозорлар, қайта ишлаш ва саноат технологиялари — бир-бирига уланган билим платформасида.": [
      "Explore petroleum geology, exploration, production, markets, refining and industrial technologies in one connected knowledge platform.",
      "在一个互联的知识平台中探索石油地质、勘探、开采、市场、炼化和工业技术。",
      "استكشف جيولوجيا النفط والاستكشاف والإنتاج والأسواق والتكرير والتقنيات الصناعية ضمن منصة معرفية مترابطة.",
      "Explorez la géologie pétrolière, l’exploration, la production, les marchés, le raffinage et les technologies industrielles sur une plateforme de connaissances connectée.",
      "Explora la geología del petróleo, la exploración, la producción, los mercados, el refinado y las tecnologías industriales en una plataforma de conocimiento conectada.",
      "Jelajahi geologi minyak bumi, eksplorasi, produksi, pasar, pengolahan, dan teknologi industri dalam satu platform pengetahuan yang saling terhubung.",
      "एक जुड़े हुए ज्ञान मंच पर पेट्रोलियम भूविज्ञान, अन्वेषण, उत्पादन, बाज़ार, शोधन और औद्योगिक तकनीकों को समझें।"
    ],
    "NEFT Earth": [
      "NEFT Earth", "NEFT Earth", "NEFT Earth", "NEFT Earth", "NEFT Earth", "NEFT Earth", "NEFT Earth"
    ],
    "САЙЁРАНИНГ ИНТЕРАКТИВ АТЛАСИ": [
      "INTERACTIVE ATLAS OF THE PLANET", "地球互动地图集", "أطلس تفاعلي لكوكب الأرض", "ATLAS INTERACTIF DE LA PLANÈTE", "ATLAS INTERACTIVO DEL PLANETA", "ATLAS INTERAKTIF PLANET", "ग्रह का इंटरैक्टिव एटलस"
    ],
    "Табиий ресурслар, экотизимлар ва инфратузилмани манбага боғланган географик контекстда ўрганинг.": [
      "Explore natural resources, ecosystems and infrastructure in geographic context with source-linked information.",
      "结合地理背景和来源信息，探索自然资源、生态系统与基础设施。",
      "استكشف الموارد الطبيعية والنظم البيئية والبنية التحتية ضمن سياق جغرافي مرتبط بالمصادر.",
      "Explorez les ressources naturelles, les écosystèmes et les infrastructures dans un contexte géographique avec des informations liées aux sources.",
      "Explora los recursos naturales, los ecosistemas y la infraestructura en un contexto geográfico con información vinculada a sus fuentes.",
      "Jelajahi sumber daya alam, ekosistem, dan infrastruktur dalam konteks geografis dengan informasi yang terhubung ke sumber.",
      "स्रोत-संबद्ध जानकारी के साथ प्राकृतिक संसाधनों, पारिस्थितिक तंत्र और अवसंरचना को भौगोलिक संदर्भ में देखें।"
    ],
    "Табиат ва биохилма-хиллик": [
      "Nature & Biodiversity", "自然与生物多样性", "الطبيعة والتنوع البيولوجي", "Nature et biodiversité", "Naturaleza y biodiversidad", "Alam dan keanekaragaman hayati", "प्रकृति और जैव विविधता"
    ],
    "ТАБИИЙ ТИЗИМЛАР": [
      "NATURAL SYSTEMS", "自然系统", "النظم الطبيعية", "SYSTÈMES NATURELS", "SISTEMAS NATURALES", "SISTEM ALAM", "प्राकृतिक प्रणालियाँ"
    ],
    "Ўрмонлар, сув ҳавзалари, яшаш муҳитлари ва уларни асраш ташаббусларини боғланган тарзда кашф этинг.": [
      "Discover forests, water bodies, habitats and conservation initiatives as connected topics.",
      "以关联主题的方式了解森林、水体、栖息地和保护倡议。",
      "اكتشف الغابات والمسطحات المائية والموائل ومبادرات الحفاظ عليها بوصفها موضوعات مترابطة.",
      "Découvrez les forêts, les plans d’eau, les habitats et les initiatives de conservation comme des sujets interconnectés.",
      "Descubre bosques, masas de agua, hábitats e iniciativas de conservación como temas relacionados.",
      "Jelajahi hutan, badan air, habitat, dan inisiatif konservasi sebagai topik yang saling terkait.",
      "वनों, जल निकायों, आवासों और संरक्षण पहलों को आपस में जुड़े विषयों के रूप में जानें।"
    ],
    "Энергетика": [
      "Energy", "能源", "الطاقة", "Énergie", "Energía", "Energi", "ऊर्जा"
    ],
    "ЭНЕРГИЯ ТИЗИМЛАРИ": [
      "ENERGY SYSTEMS", "能源系统", "أنظمة الطاقة", "SYSTÈMES ÉNERGÉTIQUES", "SISTEMAS ENERGÉTICOS", "SISTEM ENERGI", "ऊर्जा प्रणालियाँ"
    ],
    "Энергия манбалари ва технологияларини ҳудудий, илмий ва саноат контекстида англанг.": [
      "Understand energy sources and technologies in regional, scientific and industrial context.",
      "从区域、科学和工业角度理解能源来源与技术。",
      "افهم مصادر الطاقة وتقنياتها ضمن سياقات إقليمية وعلمية وصناعية.",
      "Comprenez les sources d’énergie et les technologies dans leurs contextes régionaux, scientifiques et industriels.",
      "Comprende las fuentes de energía y sus tecnologías en contextos regionales, científicos e industriales.",
      "Pahami sumber energi dan teknologinya dalam konteks wilayah, ilmu pengetahuan, dan industri.",
      "क्षेत्रीय, वैज्ञानिक और औद्योगिक संदर्भ में ऊर्जा स्रोतों और तकनीकों को समझें।"
    ],
    "Минераллар ва кончилик": [
      "Minerals & Mining", "矿产与采矿", "المعادن والتعدين", "Minéraux et exploitation minière", "Minerales y minería", "Mineral dan pertambangan", "खनिज और खनन"
    ],
    "ГЕОЛОГИЯ ВА РЕСУРСЛАР": [
      "GEOLOGY & RESOURCES", "地质与资源", "الجيولوجيا والموارد", "GÉOLOGIE ET RESSOURCES", "GEOLOGÍA Y RECURSOS", "GEOLOGI & SUMBER DAYA", "भूविज्ञान और संसाधन"
    ],
    "Минераллар, қазиб олиш усуллари ва таъминот занжирларини масъулиятли, манбага асосланган маълумотлар орқали ўрганинг.": [
      "Explore minerals, extraction methods and supply chains through responsible, source-based information.",
      "通过负责任且有来源依据的信息，了解矿产、开采方法和供应链。",
      "استكشف المعادن وطرق الاستخراج وسلاسل الإمداد من خلال معلومات مسؤولة ومرتبطة بالمصادر.",
      "Explorez les minéraux, les méthodes d’extraction et les chaînes d’approvisionnement à partir d’informations responsables et sourcées.",
      "Explora los minerales, los métodos de extracción y las cadenas de suministro mediante información responsable y documentada.",
      "Pelajari mineral, metode ekstraksi, dan rantai pasok melalui informasi yang bertanggung jawab dan bersumber jelas.",
      "जिम्मेदार और स्रोत-आधारित जानकारी के माध्यम से खनिजों, निष्कर्षण विधियों और आपूर्ति शृंखलाओं को समझें।"
    ],
    "Сув": [
      "Water", "水资源", "المياه", "Eau", "Agua", "Air", "जल"
    ],
    "ЧУЧУК СУВ ВА ҲАВЗАЛАР": [
      "FRESHWATER & BASINS", "淡水与流域", "المياه العذبة والأحواض", "EAU DOUCE ET BASSINS", "AGUA DULCE Y CUENCAS", "AIR TAWAR & DAERAH ALIRAN", "मीठा पानी और जलग्रहण क्षेत्र"
    ],
    "Дарёлар, кўллар ва ҳавзаларни улар ҳақидаги илмий изоҳлар ва текшириладиган кузатувлар билан боғланг.": [
      "Connect rivers, lakes and basins with scientific explanations and verifiable observations.",
      "通过科学说明和可核查的观测数据，了解河流、湖泊和流域。",
      "اربط الأنهار والبحيرات والأحواض بالشروحات العلمية والمشاهدات القابلة للتحقق.",
      "Reliez les rivières, les lacs et les bassins aux explications scientifiques et aux observations vérifiables.",
      "Relaciona ríos, lagos y cuencas con explicaciones científicas y observaciones verificables.",
      "Hubungkan sungai, danau, dan daerah aliran dengan penjelasan ilmiah serta pengamatan yang dapat diverifikasi.",
      "नदियों, झीलों और जलग्रहण क्षेत्रों को वैज्ञानिक व्याख्याओं और सत्यापन योग्य अवलोकनों से जोड़ें।"
    ],
    "Ўрмонлар": [
      "Forests", "森林", "الغابات", "Forêts", "Bosques", "Hutan", "वन"
    ],
    "ЎРМОНЛАР ВА ЭКОТИЗИМАЛАР": [
      "FORESTS & ECOSYSTEMS", "森林与生态系统", "الغابات والنظم البيئية", "FORÊTS ET ÉCOSYSTÈMES", "BOSQUES Y ECOSISTEMAS", "HUTAN & EKOSISTEM", "वन और पारिस्थितिकी तंत्र"
    ],
    "Ўрмон турлари, тиклаш ишлари ва улар ҳақидаги тадқиқотлар орқали табиатга оид мавзуларни ўрганинг.": [
      "Explore nature through forest types, restoration work and related research.",
      "通过森林类型、恢复工作及相关研究探索自然主题。",
      "استكشف موضوعات الطبيعة من خلال أنواع الغابات وأعمال استعادتها والأبحاث المرتبطة بها.",
      "Explorez les sujets liés à la nature à travers les types de forêts, les travaux de restauration et la recherche associée.",
      "Explora temas de naturaleza mediante los tipos de bosques, las labores de restauración y las investigaciones relacionadas.",
      "Jelajahi topik alam melalui jenis hutan, upaya pemulihan, dan penelitian terkait.",
      "वनों के प्रकार, पुनर्स्थापन कार्य और संबंधित शोध के माध्यम से प्रकृति के विषयों को जानें।"
    ],
    "Иқлим ва атмосфера": [
      "Climate & Atmosphere", "气候与大气", "المناخ والغلاف الجوي", "Climat et atmosphère", "Clima y atmósfera", "Iklim dan atmosfer", "जलवायु और वायुमंडल"
    ],
    "ИҚЛИМШУНОСЛИК": [
      "CLIMATE SCIENCE", "气候科学", "علوم المناخ", "SCIENCE DU CLIMAT", "CIENCIA DEL CLIMA", "ILMU IKLIM", "जलवायु विज्ञान"
    ],
    "Атмосфера, иқлим кўрсаткичлари ва атроф-муҳит ўзгаришларини тушунтирувчи билимлар билан танишинг.": [
      "Learn about the atmosphere, climate indicators and knowledge explaining environmental change.",
      "了解大气、气候指标以及解释环境变化的相关知识。",
      "تعرّف على الغلاف الجوي ومؤشرات المناخ والمعارف التي تفسر التغيرات البيئية.",
      "Découvrez l’atmosphère, les indicateurs climatiques et les connaissances qui expliquent les changements environnementaux.",
      "Conoce la atmósfera, los indicadores climáticos y los conocimientos que explican los cambios ambientales.",
      "Pelajari atmosfer, indikator iklim, dan pengetahuan yang menjelaskan perubahan lingkungan.",
      "वायुमंडल, जलवायु संकेतकों और पर्यावरणीय बदलावों को समझाने वाले ज्ञान के बारे में जानें।"
    ],
    "Саноат ва инфратузилма": [
      "Industry & Infrastructure", "工业与基础设施", "الصناعة والبنية التحتية", "Industrie et infrastructures", "Industria e infraestructura", "Industri dan infrastruktur", "उद्योग और अवसंरचना"
    ],
    "САНОАТ ТИЗИМЛАРИ": [
      "INDUSTRIAL SYSTEMS", "工业系统", "الأنظمة الصناعية", "SYSTÈMES INDUSTRIELS", "SISTEMAS INDUSTRIALES", "SISTEM INDUSTRI", "औद्योगिक प्रणालियाँ"
    ],
    "Тармоқлар, технологиялар ва жамоатга очиқ инфратузилма ҳақидаги маълумотларни бирлаштирувчи мавзулар.": [
      "Topics connecting information about industries, technologies and publicly available infrastructure.",
      "整合行业、技术和公开基础设施信息的主题。",
      "موضوعات تجمع المعلومات حول القطاعات والتقنيات والبنية التحتية المتاحة للجمهور.",
      "Des sujets qui rassemblent des informations sur les secteurs, les technologies et les infrastructures accessibles au public.",
      "Temas que reúnen información sobre sectores, tecnologías e infraestructura de acceso público.",
      "Topik yang menghubungkan informasi tentang sektor industri, teknologi, dan infrastruktur yang tersedia untuk publik.",
      "उद्योगों, तकनीकों और सार्वजनिक रूप से उपलब्ध अवसंरचना की जानकारी को जोड़ने वाले विषय।"
    ],
    "Илм ва тадқиқот": [
      "Science & Research", "科学与研究", "العلوم والبحث", "Sciences et recherche", "Ciencia e investigación", "Sains dan penelitian", "विज्ञान और अनुसंधान"
    ],
    "ИЛМИЙ БИЛИМЛАР": [
      "SCIENTIFIC KNOWLEDGE", "科学知识", "المعرفة العلمية", "CONNAISSANCES SCIENTIFIQUES", "CONOCIMIENTO CIENTÍFICO", "PENGETAHUAN ILMIAH", "वैज्ञानिक ज्ञान"
    ],
    "Тадқиқотлар, ҳисоботлар, тушунтирувчи материаллар ва маълумот манбалари орқали чуқурроқ ўрганинг.": [
      "Explore topics in greater depth through research, reports, explainers and data sources.",
      "通过研究、报告、说明材料和数据来源深入探索各类主题。",
      "تعمق في الموضوعات من خلال الأبحاث والتقارير والمواد التوضيحية ومصادر البيانات.",
      "Approfondissez les sujets grâce à la recherche, aux rapports, aux dossiers explicatifs et aux sources de données.",
      "Profundiza en los temas mediante investigaciones, informes, materiales explicativos y fuentes de datos.",
      "Pelajari topik secara lebih mendalam melalui riset, laporan, materi penjelasan, dan sumber data.",
      "शोध, रिपोर्ट, व्याख्यात्मक सामग्री और डेटा स्रोतों के माध्यम से विषयों को गहराई से जानें।"
    ],
    "БОЗОРЛАР ВА НАРХ МЕЪЁРЛАРИ": [
      "MARKETS & PRICING", "市场与定价", "الأسواق والتسعير", "MARCHÉS ET PRIX", "MERCADOS Y PRECIOS", "PASAR & HARGA", "बाज़ार और मूल्य निर्धारण"
    ],
    "НЕФТЬ МУҲАНДИСЛИГИ": [
      "PETROLEUM ENGINEERING", "石油工程", "هندسة النفط", "INGÉNIERIE PÉTROLIÈRE", "INGENIERÍA PETROLERA", "TEKNIK PERMINYAKAN", "पेट्रोलियम इंजीनियरिंग"
    ],
    "Нефть билимлари ва манбалар": [
      "Petroleum knowledge & sources", "石油知识与来源", "المعرفة النفطية والمصادر", "Connaissances et sources pétrolières", "Conocimiento y fuentes del petróleo", "Pengetahuan dan sumber perminyakan", "पेट्रोलियम ज्ञान और स्रोत"
    ],
    "Тўлиқ йўналишлар каталоги": [
      "Full subject directory", "完整主题目录", "دليل الموضوعات الكامل", "Catalogue complet des thèmes", "Catálogo completo de temas", "Direktori topik lengkap", "पूर्ण विषय निर्देशिका"
    ]
  });

  Object.assign(sharedKeys, {
    "Нефть бозори терминали": [
      "Oil Market Terminal", "石油市场终端", "منصة سوق النفط", "Terminal du marché pétrolier", "Terminal del mercado petrolero", "Terminal pasar minyak bumi", "तेल बाज़ार टर्मिनल"
    ],
    "Нефть бозори маълумотларини, кўрсаткичларнинг бирликлари ва вақт даврларини тушунтирувчи аналитик иш макони.": [
      "An analytical workspace for petroleum-market data, indicator units and time periods.",
      "用于分析石油市场数据、指标单位和时间区间的工作空间。",
      "مساحة تحليلية لبيانات سوق النفط ووحدات المؤشرات والفترات الزمنية.",
      "Un espace d’analyse consacré aux données du marché pétrolier, aux unités des indicateurs et aux périodes.",
      "Un espacio de análisis para datos del mercado petrolero, unidades de los indicadores y períodos de tiempo.",
      "Ruang analisis untuk data pasar minyak bumi, satuan indikator, dan rentang waktu.",
      "पेट्रोलियम बाज़ार डेटा, संकेतक इकाइयों और समयावधियों के विश्लेषण के लिए कार्यक्षेत्र।"
    ],
    "Бозорлар ва бенчмарклар": [
      "Markets & Benchmarks", "市场与基准", "الأسواق والمؤشرات المرجعية", "Marchés et références", "Mercados y referencias", "Pasar dan patokan", "बाज़ार और बेंचमार्क"
    ],
    "Хом нефть бенчмарклари": [
      "Crude Oil Benchmarks", "原油基准", "المؤشرات المرجعية للنفط الخام", "Références du pétrole brut", "Referencias del crudo", "Patokan minyak mentah", "कच्चे तेल के बेंचमार्क"
    ],
    "Brent, WTI ва бошқа бенчмарк тушунчаларини таъриф, бирлик ва кузатув даври бўйича солиштириш учун маълумот саҳифаси.": [
      "A reference page for comparing Brent, WTI and other benchmarks by definition, unit and observation period.",
      "用于按定义、单位和观测期间比较 Brent、WTI 及其他基准的参考页面。",
      "صفحة مرجعية لمقارنة برنت وغرب تكساس الوسيط والمؤشرات الأخرى بحسب التعريف والوحدة وفترة الرصد.",
      "Une page de référence pour comparer le Brent, le WTI et d’autres références selon leur définition, leur unité et leur période d’observation.",
      "Una página de referencia para comparar Brent, WTI y otros indicadores según su definición, unidad y período de observación.",
      "Halaman referensi untuk membandingkan Brent, WTI, dan patokan lain berdasarkan definisi, satuan, dan periode pengamatan.",
      "Brent, WTI और अन्य बेंचमार्क की परिभाषा, इकाई और अवलोकन अवधि के आधार पर तुलना करने वाला संदर्भ पृष्ठ।"
    ],
    "Нефть бозори маълумотлари": [
      "Oil market data", "石油市场数据", "بيانات سوق النفط", "Données du marché pétrolier", "Datos del mercado petrolero", "Data pasar minyak", "तेल बाज़ार डेटा"
    ],
    "Котировкалар": [
      "Quotes", "报价", "الأسعار", "Cotations", "Cotizaciones", "Kuotasi", "कोटेशन"
    ],
    "Манба янгиланган вақти": [
      "Source update time", "数据源更新时间", "وقت تحديث المصدر", "Heure de mise à jour de la source", "Hora de actualización de la fuente", "Waktu pembaruan sumber", "स्रोत अपडेट समय"
    ]
  });

  Object.assign(sharedKeys, {
    "ПРОВАЙДЕР ОҚИМИ": ["PROVIDER FEED", "数据提供商行情流", "تدفق مزود البيانات", "FLUX DU FOURNISSEUR", "FLUJO DEL PROVEEDOR", "FEED PENYEDIA", "प्रदाता फ़ीड"],
    "Brent (Европа)": ["Brent (Europe)", "布伦特（欧洲）", "برنت (أوروبا)", "Brent (Europe)", "Brent (Europa)", "Brent (Eropa)", "ब्रेंट (यूरोप)"],
    "Атлас ҳақида": ["About the atlas", "关于地图集", "حول الأطلس", "À propos de l’atlas", "Acerca del atlas", "Tentang atlas", "एटलस के बारे में"],
    "БИЛИМГА ИШОНЧ": ["TRUST IN KNOWLEDGE", "相信知识", "الثقة بالمعرفة", "CONFIANCE DANS LE SAVOIR", "CONFIANZA EN EL CONOCIMIENTO", "KEPERCAYAAN PADA PENGETAHUAN", "ज्ञान में विश्वास"],
    "Trust тамойилларини ўқинг": ["Read the trust principles", "阅读信任原则", "اقرأ مبادئ الثقة", "Lire les principes de confiance", "Lee los principios de confianza", "Baca prinsip kepercayaan", "विश्वास के सिद्धांत पढ़ें"],
    "ДАЪВО ЭМАС.": ["NO UNSUPPORTED CLAIMS.", "不作无依据的声明。", "لا ادعاءات بلا دليل.", "AUCUNE AFFIRMATION SANS PREUVE.", "NO SE HACEN AFIRMACIONES SIN PRUEBAS.", "TANPA KLAIM TANPA BUKTI.", "बिना प्रमाण के कोई दावा नहीं।"],
    "МАНБАГА АСОС.": ["SOURCE-BASED.", "以来源为依据。", "الاستناد إلى المصادر.", "FONDÉ SUR DES SOURCES.", "BASADO EN FUENTES.", "BERDASARKAN SUMBER.", "स्रोत-आधारित।"],
    "Излаш мумкин: Earth atlas, ecosystems, energy and research.": ["Try searching: Earth atlas, ecosystems, energy and research.", "可尝试搜索：地球地图集、生态系统、能源和研究。", "جرّب البحث عن: أطلس الأرض والنظم البيئية والطاقة والأبحاث.", "Essayez : atlas de la Terre, écosystèmes, énergie et recherche.", "Prueba a buscar: atlas de la Tierra, ecosistemas, energía e investigación.", "Coba cari: atlas Bumi, ekosistem, energi, dan penelitian.", "खोजें: पृथ्वी एटलस, पारिस्थितिकी तंत्र, ऊर्जा और अनुसंधान।"]
  });

  Object.assign(sharedKeys, {
    "Ишонч тамойилларини ўқинг": ["Read the trust principles", "阅读信任原则", "اقرأ مبادئ الثقة", "Lire les principes de confiance", "Lee los principios de confianza", "Baca prinsip kepercayaan", "विश्वास के सिद्धांत पढ़ें"],
    "Излаш мумкин:": ["Try searching:", "可以搜索：", "جرّب البحث عن:", "Essayez :", "Prueba a buscar:", "Coba cari:", "खोजें:"],
    "Ер атласи": ["Earth atlas", "地球地图集", "أطلس الأرض", "Atlas de la Terre", "Atlas de la Tierra", "Atlas Bumi", "पृथ्वी एटलस"],
    "экотизимлар": ["ecosystems", "生态系统", "النظم البيئية", "écosystèmes", "ecosistemas", "ekosistem", "पारिस्थितिकी तंत्र"],
    "энергия": ["energy", "能源", "الطاقة", "énergie", "energía", "energi", "ऊर्जा"],
    "тадқиқотлар": ["research", "研究", "الأبحاث", "recherche", "investigación", "penelitian", "अनुसंधान"],
    "NEFT ҳақиқий маълумот ва текширилган тадқиқотлар билан ишлашни мақсад қилади.": ["NEFT aims to work with real data and verified research.", "NEFT 致力于使用真实数据和经过核实的研究。", "تهدف NEFT إلى العمل ببيانات حقيقية وأبحاث موثوقة.", "NEFT vise à travailler avec des données réelles et des recherches vérifiées.", "NEFT busca trabajar con datos reales e investigaciones verificadas.", "NEFT bertujuan menggunakan data nyata dan riset terverifikasi.", "NEFT वास्तविक डेटा और सत्यापित शोध के साथ काम करने का लक्ष्य रखता है।"],
    "Аввал манба.": ["Sources first.", "来源优先。", "المصادر أولاً.", "Les sources d’abord.", "Primero las fuentes.", "Utamakan sumber.", "पहले स्रोत।"]
  });

  const localeMeta = {
    zh: {
      htmlLang: "zh-CN", dir: "ltr", skipLink: "跳转到主要内容", brandHome: "NEFT 首页",
      primaryNav: "主导航", mobileNav: "移动导航", openNav: "打开导航", closeNav: "关闭导航",
      primaryLinks: ["石油行业", "NEFT Earth", "自然", "能源", "科学"], petroleumMenu: "石油领域",
      searchPlaceholder: "搜索...", explore: "探索",
      mobileLinks: ["石油平台", "NEFT Earth", "自然", "能源", "科学与研究", "新闻", "机构", "学习"],
      footerDescription: "连接地球、自然资源以及塑造未来的思想与知识。",
      about: "关于 NEFT", footerBottom: " NEFT 是一个持续发展的项目；数据源将分阶段接入。", sources: "来源与方法"
    },
    ar: {
      htmlLang: "ar", dir: "rtl", skipLink: "انتقل إلى المحتوى الرئيسي", brandHome: "الصفحة الرئيسية لـ NEFT",
      primaryNav: "التنقل الرئيسي", mobileNav: "التنقل على الهاتف", openNav: "فتح قائمة التنقل", closeNav: "إغلاق قائمة التنقل",
      primaryLinks: ["صناعة النفط", "NEFT Earth", "الطبيعة", "الطاقة", "العلوم"], petroleumMenu: "قطاعات النفط",
      searchPlaceholder: "بحث...", explore: "استكشف",
      mobileLinks: ["منصة النفط", "NEFT Earth", "الطبيعة", "الطاقة", "العلوم والبحث", "الأخبار", "المنظمات", "التعلّم"],
      footerDescription: "مساحة معرفية مترابطة عن الأرض ومواردها والأفكار التي تشكّل مستقبلها.",
      about: "حول NEFT", footerBottom: " NEFT مشروع قيد التطوير؛ ستتم إضافة مصادر البيانات على مراحل.", sources: "المصادر والمنهجية"
    },
    fr: {
      htmlLang: "fr", dir: "ltr", skipLink: "Aller au contenu principal", brandHome: "Accueil NEFT",
      primaryNav: "Navigation principale", mobileNav: "Navigation mobile", openNav: "Ouvrir la navigation", closeNav: "Fermer la navigation",
      primaryLinks: ["Pétrole", "NEFT Earth", "Nature", "Énergie", "Sciences"], petroleumMenu: "Secteurs pétroliers",
      searchPlaceholder: "Rechercher...", explore: "Explorer",
      mobileLinks: ["Plateforme pétrolière", "NEFT Earth", "Nature", "Énergie", "Sciences et recherche", "Actualités", "Organisations", "Apprentissage"],
      footerDescription: "Un espace de connaissance reliant la Terre, ses ressources et les idées qui façonnent leur avenir.",
      about: "À propos de NEFT", footerBottom: " NEFT est un projet en développement ; les sources de données sont ajoutées progressivement.", sources: "Sources et méthodologie"
    },
    es: {
      htmlLang: "es", dir: "ltr", skipLink: "Ir al contenido principal", brandHome: "Inicio de NEFT",
      primaryNav: "Navegación principal", mobileNav: "Navegación móvil", openNav: "Abrir navegación", closeNav: "Cerrar navegación",
      primaryLinks: ["Petróleo", "NEFT Earth", "Naturaleza", "Energía", "Ciencia"], petroleumMenu: "Sectores petroleros",
      searchPlaceholder: "Buscar...", explore: "Explorar",
      mobileLinks: ["Plataforma petrolera", "NEFT Earth", "Naturaleza", "Energía", "Ciencia e investigación", "Noticias", "Organizaciones", "Aprendizaje"],
      footerDescription: "Un espacio de conocimiento que conecta la Tierra, sus recursos y las ideas que dan forma a su futuro.",
      about: "Acerca de NEFT", footerBottom: " NEFT es un proyecto en desarrollo; las fuentes de datos se incorporan por etapas.", sources: "Fuentes y metodología"
    },
    id: {
      htmlLang: "id", dir: "ltr", skipLink: "Lewati ke konten utama", brandHome: "Beranda NEFT",
      primaryNav: "Navigasi utama", mobileNav: "Navigasi seluler", openNav: "Buka navigasi", closeNav: "Tutup navigasi",
      primaryLinks: ["Minyak bumi", "NEFT Earth", "Alam", "Energi", "Sains"], petroleumMenu: "Sektor minyak bumi",
      searchPlaceholder: "Cari...", explore: "Jelajahi",
      mobileLinks: ["Platform minyak bumi", "NEFT Earth", "Alam", "Energi", "Sains & penelitian", "Berita", "Organisasi", "Pembelajaran"],
      footerDescription: "Ruang pengetahuan terpadu tentang Bumi, sumber dayanya, dan gagasan yang membentuk masa depannya.",
      about: "Tentang NEFT", footerBottom: " NEFT adalah proyek yang terus dikembangkan; sumber data ditambahkan secara bertahap.", sources: "Sumber & metodologi"
    },
    hi: {
      htmlLang: "hi-IN", dir: "ltr", skipLink: "मुख्य सामग्री पर जाएँ", brandHome: "NEFT मुखपृष्ठ",
      primaryNav: "मुख्य नेविगेशन", mobileNav: "मोबाइल नेविगेशन", openNav: "नेविगेशन खोलें", closeNav: "नेविगेशन बंद करें",
      primaryLinks: ["पेट्रोलियम", "NEFT Earth", "प्रकृति", "ऊर्जा", "विज्ञान"], petroleumMenu: "पेट्रोलियम क्षेत्र",
      searchPlaceholder: "खोजें...", explore: "देखें",
      mobileLinks: ["पेट्रोलियम प्लेटफ़ॉर्म", "NEFT Earth", "प्रकृति", "ऊर्जा", "विज्ञान और अनुसंधान", "समाचार", "संगठन", "शिक्षा"],
      footerDescription: "पृथ्वी, उसके संसाधनों और उनके भविष्य को आकार देने वाले विचारों का एक जुड़ा हुआ ज्ञान केंद्र।",
      about: "NEFT के बारे में", footerBottom: " NEFT एक विकसित हो रही परियोजना है; डेटा स्रोत चरणों में जोड़े जा रहे हैं।", sources: "स्रोत और कार्यप्रणाली"
    }
  };

  Object.assign(sharedKeys, {
    "Brent ва WTI — жонли спот нархлари": [
      "Brent and WTI live spot prices", "Brent 与 WTI 实时现货价格", "أسعار برنت وغرب تكساس الوسيط الفورية المباشرة",
      "Cours spot en direct du Brent et du WTI", "Precios spot en vivo de Brent y WTI", "Harga spot langsung Brent dan WTI", "ब्रेंट और WTI के लाइव हाजिर भाव"
    ],
    "NEFT’нинг мустақил бозор панели. Нархлар провайдердан келган ҳақиқий тиклар асосида янгиланади; бу фьючерс котировкаси эмас.": [
      "NEFT’s independent market panel. Prices update from genuine provider ticks; these are not futures quotes.",
      "NEFT 独立行情面板。价格根据数据提供商的真实报价跳动更新；这些不是期货报价。",
      "لوحة السوق المستقلة من NEFT. تُحدّث الأسعار استناداً إلى تحديثات الأسعار الفعلية من المزود؛ وهذه ليست أسعار عقود آجلة.",
      "Panneau de marché indépendant de NEFT. Les prix évoluent à partir des ticks réels du fournisseur ; il ne s’agit pas de cotations à terme.",
      "Panel de mercado independiente de NEFT. Los precios se actualizan con ticks reales del proveedor; no son cotizaciones de futuros.",
      "Panel pasar independen NEFT. Harga diperbarui berdasarkan tick asli dari penyedia; ini bukan kuotasi futures.",
      "NEFT का स्वतंत्र बाज़ार पैनल। कीमतें प्रदाता से मिले वास्तविक टिक के आधार पर अपडेट होती हैं; ये वायदा भाव नहीं हैं।"
    ],
    "API калити созланмаган": [
      "API key not configured", "尚未配置 API 密钥", "مفتاح API غير مُعدّ",
      "Clé API non configurée", "Clave API no configurada", "Kunci API belum dikonfigurasi", "API कुंजी कॉन्फ़िगर नहीं है"
    ],
    "Маълумот кутилмоқда": [
      "Waiting for data", "等待数据", "بانتظار البيانات",
      "En attente de données", "Esperando datos", "Menunggu data", "डेटा की प्रतीक्षा"
    ],
    "Spot нархлар фарқи": [
      "Spot price spread", "现货价差", "فرق الأسعار الفورية",
      "Écart des prix spot", "Diferencial de precios spot", "Selisih harga spot", "हाजिर कीमतों का अंतर"
    ],
    "Иккала манбада ҳам янги нарх бўлганда ҳисобланади.": [
      "Calculated only when both instruments have a current quote.",
      "仅在两个品种都有最新报价时计算。",
      "يُحسب فقط عند توفر سعر حديث لكلا الأصلين.",
      "Calculé uniquement lorsque les deux instruments disposent d’une cotation récente.",
      "Se calcula solo cuando ambos instrumentos tienen una cotización reciente.",
      "Dihitung hanya saat kedua instrumen memiliki kuotasi terbaru.",
      "दोनों साधनों की ताज़ा कीमत उपलब्ध होने पर ही गणना होती है।"
    ],
    "ЖОНЛИ НАРХ ГРАФИГИ": [
      "LIVE PRICE CHART", "实时价格图表", "مخطط الأسعار المباشر",
      "GRAPHIQUE DES PRIX EN DIRECT", "GRÁFICO DE PRECIOS EN VIVO", "GRAFIK HARGA LANGSUNG", "लाइव मूल्य चार्ट"
    ],
    "Тиклардан йиғилган шамли диаграмма": [
      "Tick-built candlestick chart", "由报价跳动生成的蜡烛图", "مخطط شموع مبني على تحديثات الأسعار",
      "Graphique en chandeliers construit à partir des ticks", "Gráfico de velas generado a partir de ticks",
      "Grafik candlestick yang dibentuk dari tick", "टिक से बना कैंडलस्टिक चार्ट"
    ],
    "1 дақиқалик тиклардан NEFT ҳисоблайдиган шамлар; расмий биржа OHLC маълумоти эмас.": [
      "Candles aggregated by NEFT from one-minute ticks; not official exchange OHLC data.",
      "NEFT 根据一分钟报价跳动汇总生成的蜡烛；并非交易所官方 OHLC 数据。",
      "شموع يجمعها NEFT من تحديثات دقيقة واحدة؛ وليست بيانات OHLC رسمية من البورصة.",
      "Chandeliers agrégés par NEFT à partir de ticks d’une minute ; il ne s’agit pas de données OHLC officielles de la bourse.",
      "Velas agregadas por NEFT a partir de ticks de un minuto; no son datos OHLC oficiales de la bolsa.",
      "Candlestick yang dihimpun NEFT dari tick satu menit; bukan data OHLC resmi bursa.",
      "एक मिनट के टिक से NEFT द्वारा बनाए गए कैंडल; यह एक्सचेंज का आधिकारिक OHLC डेटा नहीं है।"
    ],
    "Инструментни танлаш": [
      "Select instrument", "选择品种", "اختر الأداة",
      "Choisir l’instrument", "Seleccionar instrumento", "Pilih instrumen", "इंस्ट्रूमेंट चुनें"
    ],
    "График даври": [
      "Chart range", "图表区间", "النطاق الزمني للرسم",
      "Période du graphique", "Período del gráfico", "Rentang grafik", "चार्ट अवधि"
    ],
    "Ҳақиқий нарх оқими улангандан кейин график шу ерда кўринади.": [
      "The chart appears here when a verified price feed is connected.",
      "连接经过验证的价格数据流后，图表将在此显示。",
      "سيظهر المخطط هنا بعد ربط تدفق أسعار موثوق.",
      "Le graphique apparaîtra ici lorsqu’un flux de prix vérifié sera connecté.",
      "El gráfico aparecerá aquí cuando se conecte un flujo de precios verificado.",
      "Grafik akan muncul di sini setelah feed harga terverifikasi tersambung.",
      "सत्यापित मूल्य फ़ीड कनेक्ट होने पर चार्ट यहाँ दिखाई देगा।"
    ],
    "Охирги янгиланиш": [
      "Last update", "最近更新", "آخر تحديث",
      "Dernière mise à jour", "Última actualización", "Pembaruan terakhir", "अंतिम अपडेट"
    ],
    "Охирги тикдан ўзгариш": [
      "change since last tick", "较上一跳动变化", "التغير منذ آخر تحديث للسعر",
      "variation depuis le dernier tick", "cambio desde el último tick", "perubahan sejak tick terakhir", "पिछले टिक से बदलाव"
    ],
    "Нарх оқими келмоқда": [
      "LIVE · PRICE FEED ACTIVE", "实时 · 价格数据流已启动", "مباشر · تدفق الأسعار نشط",
      "DIRECT · FLUX DE PRIX ACTIF", "EN VIVO · FLUJO DE PRECIOS ACTIVO", "LIVE · FEED HARGA AKTIF", "लाइव · मूल्य फ़ीड सक्रिय"
    ],
    "Уланмоқда": [
      "Connecting", "正在连接", "جارٍ الاتصال",
      "Connexion en cours", "Conectando", "Menghubungkan", "कनेक्ट हो रहा है"
    ],
    "Маълумот эскирган": [
      "Quote is stale", "报价已过期", "السعر قديم",
      "Cotation périmée", "Cotización desactualizada", "Kuotasi sudah usang", "भाव पुराना है"
    ],
    "Уланишда хато": [
      "Connection error", "连接错误", "خطأ في الاتصال",
      "Erreur de connexion", "Error de conexión", "Kesalahan koneksi", "कनेक्शन त्रुटि"
    ],
    "Уланган эмас": [
      "Not connected", "未连接", "غير متصل",
      "Non connecté", "No conectado", "Tidak terhubung", "कनेक्ट नहीं है"
    ],
    "Символ мавжуд эмас": [
      "Symbol unavailable", "品种不可用", "الرمز غير متاح",
      "Symbole indisponible", "Símbolo no disponible", "Simbol tidak tersedia", "सिंबल उपलब्ध नहीं है"
    ],
    "Бозор маълумоти сервердан келмади": [
      "Market data could not be read from the server.", "无法从服务器读取市场数据。", "تعذرت قراءة بيانات السوق من الخادم.",
      "Impossible de lire les données de marché depuis le serveur.", "No se pudieron leer los datos del mercado desde el servidor.",
      "Data pasar tidak dapat dibaca dari server.", "सर्वर से बाज़ार डेटा नहीं पढ़ा जा सका।"
    ],
    "Бозор оқимида нотўғри маълумот келди": [
      "The market stream returned an invalid message.", "市场数据流返回了无效消息。", "أعاد تدفق السوق رسالة غير صالحة.",
      "Le flux de marché a renvoyé un message invalide.", "El flujo del mercado devolvió un mensaje no válido.",
      "Feed pasar mengirim pesan yang tidak valid.", "मार्केट स्ट्रीम ने अमान्य संदेश लौटाया।"
    ],
    "Қайта уланишга ҳаракат қилинмоқда": [
      "Reconnecting", "正在重新连接", "تجري إعادة الاتصال",
      "Reconnexion en cours", "Reconectando", "Menghubungkan kembali", "फिर से कनेक्ट हो रहा है"
    ],
    "Браузер бозор оқимини қўлламайди": [
      "This browser does not support the market stream.", "此浏览器不支持市场数据流。", "هذا المتصفح لا يدعم تدفق بيانات السوق.",
      "Ce navigateur ne prend pas en charge le flux de marché.", "Este navegador no admite el flujo del mercado.",
      "Browser ini tidak mendukung feed pasar.", "यह ब्राउज़र मार्केट स्ट्रीम का समर्थन नहीं करता।"
    ],
    "Brent spot нархлари": [
      "Brent spot prices", "布伦特现货价格", "أسعار برنت الفورية",
      "Prix spot du Brent", "Precios spot de Brent", "Harga spot Brent", "ब्रेंट के हाजिर भाव"
    ],
    "WTI spot нархлари": [
      "WTI spot prices", "WTI 现货价格", "أسعار غرب تكساس الوسيط الفورية",
      "Prix spot du WTI", "Precios spot de WTI", "Harga spot WTI", "WTI के हाजिर भाव"
    ],
    "баррель": [
      "barrel", "桶", "برميل", "baril", "barril", "barel", "बैरल"
    ],
    "Тариф рухсати керак": [
      "Plan access required", "需要套餐权限", "تتطلب هذه الأداة خطة مؤهلة",
      "Un forfait compatible est requis", "Se requiere un plan compatible", "Memerlukan paket yang sesuai", "उपयुक्त प्लान आवश्यक है"
    ],
    "Twelve Data жорий тарифда WTI/USD ва XBR/USD обунасини қабул қилмади.": [
      "Twelve Data did not accept WTI/USD and XBR/USD subscriptions on the current plan.",
      "Twelve Data 当前套餐不允许订阅 WTI/USD 和 XBR/USD。",
      "لم يسمح اشتراك Twelve Data الحالي بالاشتراك في WTI/USD وXBR/USD.",
      "L’offre Twelve Data actuelle n’autorise pas les abonnements WTI/USD et XBR/USD.",
      "El plan actual de Twelve Data no permite suscribirse a WTI/USD y XBR/USD.",
      "Paket Twelve Data saat ini tidak mengizinkan langganan WTI/USD dan XBR/USD.",
      "Twelve Data का मौजूदा प्लान WTI/USD और XBR/USD की सदस्यता की अनुमति नहीं देता।"
    ],
    "Провайдер: Twelve Data. WTI/USD ва XBR/USD — жамланган спот benchmark котировкалари. Маълумот нарх лицензияси ва тарифга боғлиқ; NEFT савдо буюртмаси бермайди.": [
      "Provider: Twelve Data. WTI/USD and XBR/USD are aggregated spot benchmark quotes. Availability and latency depend on the data plan; NEFT does not place trades.",
      "数据提供商：Twelve Data。WTI/USD 和 XBR/USD 是综合现货基准报价。数据可用性和延迟取决于套餐；NEFT 不执行交易。",
      "مزود البيانات: Twelve Data. ‏WTI/USD وXBR/USD أسعار مرجعية فورية مجمعة. يعتمد توفر البيانات وتأخرها على الخطة؛ ولا تنفذ NEFT صفقات.",
      "Fournisseur : Twelve Data. WTI/USD et XBR/USD sont des cotations de référence spot agrégées. La disponibilité et le délai dépendent de l’offre ; NEFT ne passe aucun ordre.",
      "Proveedor: Twelve Data. WTI/USD y XBR/USD son cotizaciones spot de referencia agregadas. La disponibilidad y el retraso dependen del plan; NEFT no ejecuta operaciones.",
      "Penyedia: Twelve Data. WTI/USD dan XBR/USD adalah kuotasi patokan spot agregat. Ketersediaan dan jeda data bergantung pada paket; NEFT tidak mengeksekusi transaksi.",
      "प्रदाता: Twelve Data। WTI/USD और XBR/USD समेकित हाजिर बेंचमार्क भाव हैं। उपलब्धता और देरी प्लान पर निर्भर करती है; NEFT ट्रेड निष्पादित नहीं करता।"
    ]
  });

  Object.assign(sharedKeys, {
    "Манбаларга уланмоқда": [
      "Connecting to data sources", "正在连接数据源", "جارٍ الاتصال بمصادر البيانات",
      "Connexion aux sources de données", "Conectando con las fuentes de datos", "Menghubungkan ke sumber data", "डेटा स्रोतों से जुड़ रहा है"
    ],
    "OilPriceAPI demo ишлаяпти": [
      "OilPriceAPI demo is active", "OilPriceAPI 演示数据已连接", "بيانات OilPriceAPI التجريبية متصلة",
      "La démo OilPriceAPI est active", "La demo de OilPriceAPI está activa", "Demo OilPriceAPI aktif", "OilPriceAPI डेमो सक्रिय है"
    ],
    "Манба созланмаган": [
      "Data source is not configured", "尚未配置数据源", "لم يتم إعداد مصدر البيانات",
      "La source de données n’est pas configurée", "La fuente de datos no está configurada", "Sumber data belum dikonfigurasi", "डेटा स्रोत कॉन्फ़िगर नहीं है"
    ],
    "Кузатилган вақт": [
      "Observed at", "观测时间", "وقت الرصد", "Heure d’observation", "Hora de observación", "Waktu pengamatan", "अवलोकन समय"
    ],
    "Жорий котировка": [
      "Current quote", "当前报价", "السعر الحالي", "Cotation actuelle", "Cotización actual", "Kuotasi terkini", "वर्तमान भाव"
    ],
    "Маълумот кечиккан ёки эскирган": [
      "Data is delayed or stale", "数据已延迟或过期", "البيانات متأخرة أو قديمة",
      "Données retardées ou obsolètes", "Datos retrasados o desactualizados", "Data terlambat atau kedaluwarsa", "डेटा विलंबित या पुराना है"
    ],
    "Манба ҳолати номаълум": [
      "Source status unknown", "数据源状态未知", "حالة المصدر غير معروفة",
      "État de la source inconnu", "Estado de la fuente desconocido", "Status sumber tidak diketahui", "स्रोत की स्थिति अज्ञात"
    ],
    "Кунлик spot нархлар тарихи": [
      "Daily spot price history", "每日现货价格历史", "السجل اليومي لأسعار السوق الفورية",
      "Historique quotidien des prix spot", "Historial diario de precios spot", "Riwayat harga spot harian", "दैनिक हाजिर मूल्य इतिहास"
    ],
    "FRED кунлик тарихий маълумотлари ҳозирча мавжуд эмас.": [
      "FRED daily historical data is not available yet.", "FRED 每日历史数据暂不可用。", "بيانات FRED التاريخية اليومية غير متاحة بعد.",
      "Les données historiques quotidiennes de FRED ne sont pas encore disponibles.", "Los datos históricos diarios de FRED aún no están disponibles.",
      "Data historis harian FRED belum tersedia.", "FRED का दैनिक ऐतिहासिक डेटा अभी उपलब्ध नहीं है।"
    ],
    "Brent кунлик spot нархлари": [
      "Brent daily spot prices", "布伦特每日现货价格", "أسعار برنت الفورية اليومية",
      "Prix spot quotidiens du Brent", "Precios spot diarios de Brent", "Harga spot harian Brent", "ब्रेंट के दैनिक हाजिर भाव"
    ],
    "WTI кунлик spot нархлари": [
      "WTI daily spot prices", "WTI 每日现货价格", "أسعار غرب تكساس الوسيط الفورية اليومية",
      "Prix spot quotidiens du WTI", "Precios spot diarios de WTI", "Harga spot harian WTI", "WTI के दैनिक हाजिर भाव"
    ],
    "Brent ва WTI — бозор котировкалари": [
      "Brent and WTI — market quotes", "布伦特和WTI市场报价", "أسعار السوق لبرنت وغرب تكساس الوسيط",
      "Cotations du marché Brent et WTI", "Cotizaciones de mercado de Brent y WTI", "Kuotasi pasar Brent dan WTI", "ब्रेंट और WTI के बाजार भाव"
    ],
    "OilPriceAPI демо манбасидан фронт-ой фьючерс котировкалари. Автоматик янгиланиш тахминан ҳар 60 дақиқада.": [
      "Front-month futures quotes from the OilPriceAPI demo. Automatically refreshed about every 60 minutes.",
      "来自 OilPriceAPI 演示接口的近月期货报价。约每 60 分钟自动更新。",
      "أسعار العقود الآجلة للشهر القريب من النسخة التجريبية لـ OilPriceAPI. يتم التحديث تلقائيًا كل 60 دقيقة تقريبًا.",
      "Cotations des contrats à terme du premier mois via la démo OilPriceAPI. Actualisation automatique environ toutes les 60 minutes.",
      "Cotizaciones de futuros del primer vencimiento desde la demo de OilPriceAPI. Se actualizan automáticamente cada 60 minutos aproximadamente.",
      "Kuotasi futures bulan terdekat dari demo OilPriceAPI. Diperbarui otomatis sekitar setiap 60 menit.",
      "OilPriceAPI डेमो से निकटतम माह के वायदा भाव। लगभग हर 60 मिनट में स्वतः अपडेट।"
    ],
    "FRED’даги кунлик кузатувлар. Бу фьючерс котировкалари эмас ва жонли тик графиги эмас.": [
      "Daily observations from FRED. This is not a futures quote or a live tick chart.",
      "FRED 每日观测数据。这不是期货报价，也不是实时逐笔图表。",
      "بيانات يومية من FRED. هذه ليست أسعار عقود آجلة ولا مخطط تداول لحظي.",
      "Observations quotidiennes de FRED. Il ne s’agit ni de cotations à terme ni d’un graphique en temps réel.",
      "Observaciones diarias de FRED. No son cotizaciones de futuros ni un gráfico de ticks en vivo.",
      "Pengamatan harian dari FRED. Ini bukan kuotasi futures atau grafik tick langsung.",
      "FRED के दैनिक अवलोकन। यह वायदा भाव या लाइव टिक चार्ट नहीं है।"
    ],
    "Фронт-ой котировкалари фарқи": [
      "Front-month futures spread", "近月期货价差", "فرق أسعار العقود الآجلة للشهر القريب",
      "Écart des contrats à terme du premier mois", "Diferencial de futuros del primer vencimiento",
      "Selisih futures bulan terdekat", "निकटतम माह के वायदा भावों का अंतर"
    ]
  });

  Object.entries(sharedKeys).forEach(([key, values]) => {
    if (window.NEFT_LOCALES.en?.translations && typeof values[0] === "string") {
      window.NEFT_LOCALES.en.translations[key] = values[0];
    }
  });

  const codes = ["en", "zh", "ar", "fr", "es", "id", "hi"];
  codes.slice(1).forEach((code, index) => {
    const meta = localeMeta[code];
    const translations = {};
    Object.entries(sharedKeys).forEach(([key, values]) => {
      translations[key] = values[index + 1];
    });
    window.NEFT_LOCALES[code] = { messages: meta, translations };
  });
})();