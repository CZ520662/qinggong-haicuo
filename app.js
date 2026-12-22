"use strict";

const HALLS = {
  bony: { start: 2, end: 54 },
  soft: { start: 55, end: 76 },
  other: { start: 77, end: 95 }
};

const REGIONS = {
  bohai: { x: 40.4, y: 14.0, zh: "渤海", en: "Bohai Sea", de: "Bohai-Meer", ja: "渤海", fr: "mer de Bohai", ru: "Бохайский залив" },
  liaodong: { x: 43.2, y: 18.3, zh: "黄海北部", en: "Northern Yellow Sea", de: "Nördliches Gelbes Meer", ja: "黄海北部", fr: "nord de la mer Jaune", ru: "север Жёлтого моря" },
  shandong: { x: 43.0, y: 21.5, zh: "山东半岛近海", en: "Shandong coast", de: "Küste Shandong", ja: "山東半島沿岸", fr: "côte du Shandong", ru: "побережье Шаньдуна" },
  yellowSea: { x: 46.5, y: 19.5, zh: "黄海", en: "Yellow Sea", de: "Gelbes Meer", ja: "黄海", fr: "mer Jaune", ru: "Жёлтое море" },
  jiangsu: { x: 44.2, y: 25.9, zh: "黄海南部", en: "Southern Yellow Sea", de: "Südliches Gelbes Meer", ja: "黄海南部", fr: "sud de la mer Jaune", ru: "юг Жёлтого моря" },
  yangtze: { x: 44.6, y: 28.0, zh: "长江口", en: "Yangtze estuary", de: "Jangtse-Mündung", ja: "長江口", fr: "estuaire du Yangtsé", ru: "устье Янцзы" },
  zhejiang: { x: 43.5, y: 30.5, zh: "浙江近海", en: "Zhejiang coast", de: "Küste Zhejiang", ja: "浙江沿岸", fr: "côte du Zhejiang", ru: "побережье Чжэцзяна" },
  eastChinaSea: { x: 47.5, y: 29.5, zh: "东海", en: "East China Sea", de: "Ostchinesisches Meer", ja: "東シナ海", fr: "mer de Chine orientale", ru: "Восточно-Китайское море" },
  fujian: { x: 42.0, y: 34.5, zh: "福建近海", en: "Fujian coast", de: "Küste Fujian", ja: "福建沿岸", fr: "côte du Fujian", ru: "побережье Фуцзяни" },
  taiwanStrait: { x: 42.0, y: 38.5, zh: "台湾海峡", en: "Taiwan Strait", de: "Taiwanstraße", ja: "台湾海峡", fr: "détroit de Taïwan", ru: "Тайваньский пролив" },
  taiwanEast: { x: 46.0, y: 40.0, zh: "台湾东部海域", en: "Waters east of Taiwan", de: "Gewässer östlich Taiwans", ja: "台湾東部海域", fr: "eaux à l’est de Taïwan", ru: "воды к востоку от Тайваня" },
  guangdong: { x: 35.5, y: 43.2, zh: "广东近海", en: "Guangdong coast", de: "Küste Guangdong", ja: "広東沿岸", fr: "côte du Guangdong", ru: "побережье Гуандуна" },
  beibuGulf: { x: 26.8, y: 49.4, zh: "北部湾", en: "Gulf of Tonkin", de: "Golf von Tonkin", ja: "トンキン湾", fr: "golfe du Tonkin", ru: "Тонкинский залив" },
  hainan: { x: 31.5, y: 49.8, zh: "海南岛近海", en: "Hainan waters", de: "Gewässer um Hainan", ja: "海南島近海", fr: "eaux de Hainan", ru: "воды Хайнаня" },
  scsNorth: { x: 34.5, y: 52.5, zh: "南海北部", en: "Northern South China Sea", de: "Nördliches Südchinesisches Meer", ja: "南シナ海北部", fr: "nord de la mer de Chine méridionale", ru: "север Южно-Китайского моря" },
  scs: { x: 35.5, y: 56.3, zh: "南海中部", en: "Central South China Sea", de: "Mittleres Südchinesisches Meer", ja: "南シナ海中部", fr: "centre de la mer de Chine méridionale", ru: "центр Южно-Китайского моря" },
  nansha: { x: 33.5, y: 65.0, zh: "南沙海域", en: "Nansha waters", de: "Nansha-Gewässer", ja: "南沙海域", fr: "eaux de Nansha", ru: "воды Наньша" },
  korea: { x: 46.0, y: 21.2, zh: "朝鲜半岛近海", en: "Korean waters", de: "Gewässer um Korea", ja: "朝鮮半島近海", fr: "eaux coréennes", ru: "воды Кореи" },
  japan: { x: 63.5, y: 22.5, zh: "日本南部海域", en: "Southern Japan", de: "Südjapan", ja: "日本南部海域", fr: "sud du Japon", ru: "юг Японии" },
  ryukyu: { x: 52.0, y: 35.0, zh: "琉球群岛海域", en: "Ryukyu waters", de: "Ryukyu-Gewässer", ja: "琉球列島海域", fr: "eaux des Ryukyu", ru: "воды Рюкю" },
  nwPacific: { x: 74.5, y: 13.0, zh: "西北太平洋", en: "Northwest Pacific", de: "Nordwestpazifik", ja: "北西太平洋", fr: "Pacifique nord-ouest", ru: "северо-запад Тихого океана" },
  indochina: { x: 22.0, y: 59.5, zh: "中南半岛近海", en: "Indochina coast", de: "Küste Indochinas", ja: "インドシナ半島近海", fr: "côte indochinoise", ru: "побережье Индокитая" },
  malay: { x: 21.8, y: 75.0, zh: "马来半岛海域", en: "Malay Peninsula waters", de: "Gewässer der Malaiischen Halbinsel", ja: "マレー半島海域", fr: "eaux de la péninsule malaise", ru: "воды Малайского полуострова" },
  inlandChina: { x: 28.0, y: 22.0, zh: "中国内陆", en: "Inland China", de: "Binnenchina", ja: "中国内陸", fr: "intérieur de la Chine", ru: "внутренний Китай" }
};

const RANGE_NOTES = {
  77: { zh: "东北繁殖，沿海与河口越冬。", en: "Breeds in the northeast and winters along coasts and estuaries.", de: "Brütet im Nordosten und überwintert an Küsten und Flussmündungen.", ja: "北東部で繁殖し、沿岸と河口で越冬する。", fr: "Se reproduit dans le nord-est et hiverne le long des côtes et des estuaires.", ru: "Гнездится на северо-востоке, зимует у побережий и в эстуариях." },
  78: { zh: "中国境内为罕见迷鸟，非常年分布。", en: "A rare vagrant in China rather than a resident population.", de: "In China ein seltener Irrgast, keine ständige Population.", ja: "中国ではまれな迷鳥で、定着した分布ではない。", fr: "Oiseau errant rare en Chine, non résident.", ru: "В Китае редкий залётный вид, а не оседлая популяция." },
  80: { zh: "见于华南与东南亚草地，非海产。", en: "Found in grasslands of South China and Southeast Asia; not a marine species.", de: "In Grasländern Südchinas und Südostasiens; keine Meeresart.", ja: "華南と東南アジアの草地に見られ、海産ではない。", fr: "Présent dans les prairies du sud de la Chine et d’Asie du Sud-Est ; espèce non marine.", ru: "Обитает в травянистых местообитаниях Южного Китая и Юго-Восточной Азии; не морской вид." },
  81: { zh: "陆生雉类，图示其在中国内陆的广布。", en: "A terrestrial pheasant; the mark shows its wide inland range in China.", de: "Ein Landfasan; die Markierung zeigt seine weite Verbreitung im Binnenland Chinas.", ja: "陸生のキジ類で、図は中国内陸における広い分布を示す。", fr: "Faisan terrestre ; la marque indique sa vaste aire de répartition intérieure en Chine.", ru: "Наземный фазан; отметка показывает его широкий ареал во внутреннем Китае." },
  82: { zh: "中国近海无自然种群，今分布于北太平洋沿岸。", en: "No natural population in Chinese waters; it lives along the North Pacific coast.", de: "Keine natürliche Population in chinesischen Gewässern; verbreitet an der Nordpazifikküste.", ja: "中国近海に自然個体群はなく、現在は北太平洋沿岸に分布する。", fr: "Aucune population naturelle dans les eaux chinoises ; il vit aujourd’hui sur les côtes du Pacifique Nord.", ru: "В китайских водах естественных популяций нет; ныне обитает у побережий северной части Тихого океана." },
  83: { zh: "繁殖于北太平洋，中国黄海、东海偶见。", en: "Breeds in the North Pacific and is occasionally seen in the Yellow and East China Seas.", de: "Brütet im Nordpazifik und erscheint gelegentlich im Gelben und Ostchinesischen Meer.", ja: "北太平洋で繁殖し、中国の黄海・東シナ海でまれに観察される。", fr: "Se reproduit dans le Pacifique Nord et s’observe parfois en mer Jaune et en mer de Chine orientale.", ru: "Гнездится в северной части Тихого океана, изредка встречается в Жёлтом и Восточно-Китайском морях." },
  89: { zh: "今分布于东南亚淡水，中国无野生种群。", en: "Now restricted to Southeast Asian freshwaters; there is no wild population in China.", de: "Heute auf Südostasiens Süßwasser beschränkt; keine Wildpopulation in China.", ja: "現在は東南アジアの淡水域に分布し、中国に野生個体群はいない。", fr: "Aujourd’hui limité aux eaux douces d’Asie du Sud-Est ; aucune population sauvage en Chine.", ru: "Ныне обитает только в пресных водах Юго-Восточной Азии; диких популяций в Китае нет." },
  85: { zh: "原图未定今名，分类与分布俱不可考。", en: "The original has no verified modern identification; classification and range are unverified.", de: "Keine gesicherte moderne Bestimmung; Klassifikation und Verbreitung sind nicht belegt.", ja: "原図に今名の同定がなく、分類も分布も考証できない。", fr: "L’identification moderne fait défaut ; classification et répartition restent incertaines.", ru: "Современное определение отсутствует; классификация и ареал не установлены." }
};

const IUCN_LABEL = {
  zh: { LC: "无危", NT: "近危", VU: "易危", EN: "濒危", CR: "极危", EW: "野外灭绝", EX: "灭绝", DD: "数据缺乏" },
  en: { LC: "Least Concern", NT: "Near Threatened", VU: "Vulnerable", EN: "Endangered", CR: "Critically Endangered", EW: "Extinct in the Wild", EX: "Extinct", DD: "Data Deficient" },
  de: { LC: "Nicht gefährdet", NT: "Potenziell gefährdet", VU: "Gefährdet", EN: "Stark gefährdet", CR: "Vom Aussterben bedroht", EW: "In der Wildnis ausgestorben", EX: "Ausgestorben", DD: "Daten unzureichend" },
  ja: { LC: "低危", NT: "準絶滅危惧", VU: "危急", EN: "絶滅危惧", CR: "絶滅危惧IA類", EW: "野生絶滅", EX: "絶滅", DD: "情報不足" },
  fr: { LC: "Préoccupation mineure", NT: "Quasi menacée", VU: "Vulnérable", EN: "En danger", CR: "En danger critique", EW: "Éteinte à l’état sauvage", EX: "Éteinte", DD: "Données insuffisantes" },
  ru: { LC: "Вызывающие наименьшие опасения", NT: "Близкие к уязвимому положению", VU: "Уязвимые", EN: "Исчезающие", CR: "В критической опасности", EW: "Исчезнувшие в дикой природе", EX: "Исчезнувшие", DD: "Недостаточно данных" }
};

const EXTRA_NAMES = {
  7: ["河鲀", "河豚鱼"],
  30: ["大黄花", "黄花鱼"],
  32: ["小黄花"],
  37: ["江猪"],
  49: ["美人鱼", "儒艮"],
  62: ["鲟鱼"],
  66: ["刺参"],
  72: ["八爪鱼"],
  75: ["乌贼", "墨斗鱼"],
  84: ["砗磲"],
  88: ["石鳖"],
  90: ["珊瑚"],
  92: ["鼋", "癞头鼋"],
  94: ["鲎", "中华鲎"],
  95: ["海豹"]
};

const TRAD_TO_SIMP = { "魚": "鱼", "貝": "贝", "鯨": "鲸", "鮫": "鲛", "蝦": "虾", "龜": "龟", "鰻": "鳗", "鯛": "鲷", "鮑": "鲍", "鯉": "鲤", "鯽": "鲫", "鱈": "鳕", "鮭": "鲑", "鱒": "鳟", "魷": "鱿", "蠔": "蚝", "鱉": "鳖", "鼈": "鳖", "鱷": "鳄", "蠣": "蛎", "蜆": "蚬", "鯧": "鲳", "鰣": "鲥", "鱸": "鲈" };

const UI = {
  zh: {
    skip: "跳至正文", siteTitle: "清宫海错馆", siteSubtitle: "清宫海错图 · 数字博物志", menu: "展开导航",
    navIntro: "潜入海水·前言", navReturnFishing: "返回垂钓", navBony: "硬骨类厅", navSoft: "软骨&软体类厅", navOther: "其他海兽厅", navChat: "与聂璜对话",
    heroEyebrow: "故宫经典 · 数字博物志", heroTitleTop: "清宫", heroTitleBottom: "海错馆",
    heroMotto: "一卷海错，半部沧溟。<br>循聂璜之笔，观古今之物。", enter: "潜入海水", readPreface: "展卷前言",
    statOriginal: "原录海错", statDigital: "编号馆藏", statLanguages: "阅览语言", prefaceEyebrow: "卷首 · 入海之前",
    prefaceTitle: "海物惟错，万象入海", quote: "“厥贡盐縘，海物惟错。”<cite>——《尚书·禹贡》</cite>",
    prefaceClosing: "准备好了吗？那么让我们从此刻潜入海水！", sourcesTitle: "资料与考证来源",
    sourcesText: "《清宫海错图》2014年版 · 故宫博物院 · 维基百科 · 鱼书网站", imageSources: "真实肖像来源：维基百科、Google、鱼书网站",
    bonyEyebrow: "第一展厅 · 鳞甲有骨", bonySubtitle: "从虎鲉到海鲤，观硬骨游鱼之形，读康熙年间之笔。",
    softEyebrow: "第二展厅 · 柔形千变", softSubtitle: "鲛鲨、鲻鲷与介族并陈，辨认软骨游鱼及软体海族。",
    otherEyebrow: "第三展厅 · 沧海异兽", otherSubtitle: "海鸟、海兽与水边异类，皆入聂璜浩渺的博物世界。",
    items: "编号馆藏", searchPlaceholder: "检索古称、今称或拉丁学名", swipeHint: "左右滑动，点窗入藏", previous: "向前浏览", next: "向后浏览",
    noResults: "未寻得相应海错，请更换检索词。", unverified: "不可考", viewRecord: "展阅馆藏",
    catalogButton: "目录", catalogEyebrow: "全馆索引", catalogTitle: "馆藏目录", catalogHint: "馆藏编号 · 古称与学名", catalogVisited: "已展阅", catalogClose: "关闭目录",
    quizEyebrow: "格物小问", quizQuestion: "以下哪一种生物是{name}的近亲？", quizCorrect: "答对", quizWrong: "答错", quizAnswer: "正确答案：{name}", quizSource: "分类依据：GBIF 物种名录", quizWiki: "维基百科", avatarPick: "设置我的头像", atlasTitle: "海错分布图", atlasHint: "红点编号即馆藏序号，点按红点可直接展阅该物种；分布依馆藏所载海域整理。",
    motionStatic: "静态展厅", motionDynamic: "动态展厅", motionModeLabel: "展厅浏览模式", motionKicker: "水墨沧海 · 循号观物", motionHint: "点按跃起的海错，展阅它的馆藏档案", motionPause: "暂停", motionResume: "继续", motionOpen: "展阅此物",
    backToHall: "返回展厅", collectionRecord: "馆藏档案", historicalName: "物种古称", alias: "物种古别称", modernName: "物种今称",
    englishName: "物种英文名称", latinName: "物种拉丁学名", painting: "《海错图》绘画", realPhoto: "物种真实肖像",
    originalDescription: "物种原文描述", translation: "原文描述翻译", originalNumber: "原", translationNumber: "译",
    facsimile: "展开《海错图》原文书影", unavailable: "不存在或不可考", unavailableHint: "现存素材未提供可核实的现代肖像",
    archiveNote: "识读说明", openExternal: "查阅公开延伸资料", chatEyebrow: "第五展厅 · 隔世问学",
    chatIntro: "夫海错之道，在乎格物。请君问鱼名、典故、分类与原文，璜当以馆藏为据，从容作答。", scholarName: "聂璜",
    scholarStatus: "馆内典籍与延伸阅读", webExtension: "维基百科延伸检索", webExtensionHint: "馆藏未载时，联网查阅公开条目",
    clearChat: "清屏重问", inputLabel: "向聂璜提问", chatPlaceholder: "不妨问：鱼虎因何得名？", send: "发送", you: "访客",
    chatDisclaimer: "答复以馆藏整理与公开资料为据；原文辨识及现代译释宜与纸本互校。",
    greeting: "夫海纳百川，物各有名。在下聂璜，字存庵。君可问我馆藏海错之名、其形、原文与今释；若馆中未载，亦可借维基百科稍事延伸。然术业有专攻，璜所治者惟海错一途，凡与鱼族水物无涉之问，恕不奉答。不知君欲先观何物哉？",
    quickQuestions: ["鱼虎因何得名？", "哪些物种不可考？", "馆中收录多少种海错？"],
    localPrefix: "夫此物馆藏有录，谨为君陈之也。", openSpecimen: "展阅此物档案", source: "资料来源",
    noLocal: "夫此问暂未在馆藏中寻得相应条目也。君可换用物种古称、今称或拉丁学名再问，或启用维基百科延伸检索。",
    wikiPrefix: "夫馆中虽未直载此条，然公开维基条目有可相参者：", wikiSuffix: "此段来自公开网络，仍宜与专书互证也。",
    vaguePrefix: "你的描述不太清晰，但至少我可以告诉你……",
    noAnswer: "夫此问未能在馆藏及公开条目中寻得确解也。君可改用更具体的物种名称，或循下列入口继续检索。",
    networkError: "网络延伸检索暂不可用，以下入口可供君自行查阅也。", googleSearch: "Google 检索", wikiSearch: "维基百科检索",
    wikiEntry: "维基百科条目", thinking: "聂璜正在查阅",
    modelTitle: "3D还原模型", modelNote: "sketchfab 素材 · 循环播放", modelSource: "3D模型来源：sketchfab",
    noModel: "物种不可考，无对应模型", noModelHint: "现存素材未提供此物种的三维模型", noModelKnown: "此物种暂无对应模型",
    distributionTitle: "物种中国海域分布", distributionSource: "底图：中国及周边国家海岸线地图",
    distUnverified: "分布不可考", distUnverifiedHint: "原录未定今名，暂不能确指其分布海域",
    distNote: "红圈为依馆藏考证与维基百科所推的大致分布，非精确边界。",
    iucnTitle: "濒危等级", iucnSource: "维基百科 · IUCN 红色名录", iucnUnknown: "未评估", iucnUnknownHint: "维基百科未载此物种的濒危等级",
    offTopic: [
      "我乃老清朝人，这个问题超纲了。",
      "善哉。这个问题老夫不知道呀，等你弄明白了，欢迎穿越回清朝告诉我。",
      "老夫只好鱼，不工于他物。你换个问题吧！",
      "夫老夫所读者，海错一编耳。此问非鱼非介，恕难奉答也。"
    ],
    offTopicHint: "君可问我馆中海物之名、其形、原文、分布与濒危之状焉。"
  },
  en: {
    skip: "Skip to content", siteTitle: "The Qing Marine Cabinet", siteSubtitle: "Catalog of Marine Creatures · A Digital Natural History", menu: "Open navigation",
    navIntro: "Dive In · Preface", navReturnFishing: "Back to fishing", navBony: "Bony Fish", navSoft: "Cartilaginous & Molluscan", navOther: "Other Marine Animals", navChat: "Dialogue with Nie Huang",
    heroEyebrow: "A Palace Museum Classic · Digital Natural History", heroTitleTop: "Qing Marine", heroTitleBottom: "Cabinet",
    heroMotto: "An album of wonders, an ocean of knowledge.<br>Follow Nie Huang’s brush across centuries.", enter: "Dive into the sea", readPreface: "Unroll the preface",
    statOriginal: "original entries", statDigital: "catalogued exhibits", statLanguages: "reading languages", prefaceEyebrow: "Prologue · Before the descent",
    prefaceTitle: "The sea holds endless variety", quote: "“The tribute was salt and fine hemp; the sea offered things in profusion.”<cite>— The Book of Documents, Tribute of Yu</cite>",
    prefaceClosing: "Are you ready? Let us now dive beneath the waves.", sourcesTitle: "Sources and taxonomic research",
    sourcesText: "Catalog of Marine Creatures Collected in the Qing Palace (2014) · The Palace Museum · Wikipedia · FishBook", imageSources: "Modern portraits: Wikipedia, Google and FishBook",
    bonyEyebrow: "Gallery I · Fins and bones", bonySubtitle: "From stingfish to sea carp: observe bony fishes through a Kangxi-era eye.",
    softEyebrow: "Gallery II · Forms in flux", softSubtitle: "Sharks, rays and shellfish reveal the variety of cartilaginous fishes and molluscs.",
    otherEyebrow: "Gallery III · Creatures of the coast", otherSubtitle: "Seabirds, marine mammals and coastal curiosities enter Nie Huang’s boundless natural world.",
    items: "catalogued exhibits", searchPlaceholder: "Search historical, modern or Latin names", swipeHint: "Scroll sideways; select a window", previous: "Previous specimens", next: "Next specimens",
    noResults: "No matching specimen. Please try another search.", unverified: "Unverified", viewRecord: "Open collection record",
    catalogButton: "Catalogue", catalogEyebrow: "Whole cabinet", catalogTitle: "Collection catalogue", catalogHint: "Number · Historical name & Latin", catalogVisited: "Viewed", catalogClose: "Close catalogue",
    quizEyebrow: "A small question", quizQuestion: "Which of these creatures is a close relative of {name}?", quizCorrect: "Correct", quizWrong: "Not quite", quizAnswer: "Correct answer: {name}", quizSource: "Classification: GBIF species backbone", quizWiki: "Wikipedia", avatarPick: "Set my portrait", atlasTitle: "Distribution atlas", atlasHint: "Each red dot carries a collection number — tap it to open that species. Ranges follow the waters recorded in the collection.",
    motionStatic: "Static gallery", motionDynamic: "Living gallery", motionModeLabel: "Gallery viewing mode", motionKicker: "An ink-wash sea · In collection order", motionHint: "Select a leaping creature to open its collection record", motionPause: "Pause", motionResume: "Resume", motionOpen: "View this specimen",
    backToHall: "Back to gallery", collectionRecord: "Collection record", historicalName: "Historical name", alias: "Historical alias", modernName: "Modern name",
    englishName: "English name", latinName: "Latin scientific name", painting: "Painting from the Hai Cuo Tu", realPhoto: "Modern portrait",
    originalDescription: "Original description", translation: "Translation and interpretation", originalNumber: "文", translationNumber: "译",
    facsimile: "View the original manuscript excerpt", unavailable: "Nonexistent or unverifiable", unavailableHint: "No verified modern portrait is present in the supplied material",
    archiveNote: "Reading note", openExternal: "Consult public reference material", chatEyebrow: "Gallery V · A conversation across time",
    chatIntro: "To study nature is to look closely. Ask about a name, a story, a classification or the original text; I shall answer from the cabinet’s records.", scholarName: "Nie Huang",
    scholarStatus: "Collection records and extended reading", webExtension: "Extended Wikipedia search", webExtensionHint: "Consult public entries when the collection has no record",
    clearChat: "Clear conversation", inputLabel: "Ask Nie Huang a question", chatPlaceholder: "Try: Why is the fish tiger so named?", send: "Send", you: "Visitor",
    chatDisclaimer: "Answers draw on the collection and public references. Transcriptions and translations should be checked against the printed volumes.",
    greeting: "Greetings. I am Nie Huang, courtesy name Cun’an. Ask me about the names, forms, original accounts and modern identities of the creatures in this cabinet. If an entry is not held here, I can consult Wikipedia for further reading. Yet every craft has its own specialty: my learning covers marine creatures alone, so please pardon me for declining questions unrelated to fish and the sea. What shall we examine first?",
    quickQuestions: ["Why is the fish tiger so named?", "Which species are unverified?", "How many entries are in the cabinet?"],
    localPrefix: "This creature is recorded in our collection. Allow me to present its entry.", openSpecimen: "Open this collection record", source: "Sources",
    noLocal: "I cannot find a corresponding entry in the cabinet. Try a historical, modern or Latin species name, or enable the extended Wikipedia search.",
    wikiPrefix: "Although the cabinet has no direct entry, a public Wikipedia article offers relevant reading:", wikiSuffix: "This passage comes from a public online source and should be checked against specialist literature.",
    vaguePrefix: "Your description is not quite clear, but at least I can tell you this…",
    noAnswer: "I could not find a firm answer in the collection or public entries. Try a more specific species name, or continue with the links below.",
    networkError: "Extended online search is temporarily unavailable; these links will let you continue your research.", googleSearch: "Search Google", wikiSearch: "Search Wikipedia",
    wikiEntry: "Wikipedia entry", thinking: "Nie Huang is consulting the records",
    modelTitle: "3D reconstruction", modelNote: "Sketchfab asset · looping playback", modelSource: "3D models: Sketchfab",
    noModel: "Species unverifiable; no model available", noModelHint: "The supplied material contains no 3D model for this entry", noModelKnown: "No model is available for this species",
    distributionTitle: "Distribution in Chinese waters", distributionSource: "Base map: coastline map of China and neighbouring countries",
    distUnverified: "Distribution unverifiable", distUnverifiedHint: "The historical name has no verified modern identification, so its waters cannot be marked",
    distNote: "Red circles show the approximate range inferred from the collection and Wikipedia; they are not precise boundaries.",
    iucnTitle: "Conservation status", iucnSource: "Wikipedia · IUCN Red List", iucnUnknown: "Not assessed", iucnUnknownHint: "Wikipedia lists no conservation status for this entry",
    offTopic: [
      "I am a man of the old Qing dynasty; this question lies beyond my ken.",
      "Alas, this old fellow does not know. Once you have solved it, pray travel back to the Qing and tell me.",
      "This old man knows only fish, and is not versed in other matters. Ask me something else."
    ],
    offTopicHint: "Ask me about the names, forms, original accounts, ranges and conservation status of the creatures in this cabinet."
  },
  de: {
    skip: "Zum Inhalt springen", siteTitle: "Das Qing-Meereskabinett", siteSubtitle: "Katalog der Meereswesen · Digitale Naturkunde", menu: "Navigation öffnen",
    navIntro: "Abtauchen · Vorwort", navReturnFishing: "Zurück zum Angeln", navBony: "Knochenfische", navSoft: "Knorpelfische & Weichtiere", navOther: "Weitere Meerestiere", navChat: "Gespräch mit Nie Huang",
    heroEyebrow: "Ein Klassiker des Palastmuseums · Digitale Naturkunde", heroTitleTop: "Qing-Meeres", heroTitleBottom: "kabinett",
    heroMotto: "Ein Album voller Wunder, ein Ozean des Wissens.<br>Folgen Sie Nie Huangs Pinsel durch die Jahrhunderte.", enter: "In das Meer eintauchen", readPreface: "Vorwort aufrollen",
    statOriginal: "ursprüngliche Einträge", statDigital: "katalogisierte Exponate", statLanguages: "Sprachen", prefaceEyebrow: "Prolog · Vor dem Abtauchen",
    prefaceTitle: "Das Meer birgt unendliche Vielfalt", quote: "„Salz und feiner Hanf waren der Tribut; das Meer bot eine Fülle von Dingen.“<cite>— Buch der Urkunden, Tribut des Yu</cite>",
    prefaceClosing: "Sind Sie bereit? Tauchen wir nun unter die Wellen.", sourcesTitle: "Quellen und taxonomische Forschung",
    sourcesText: "Katalog der Meereswesen im Qing-Palast (2014) · Palastmuseum · Wikipedia · FishBook", imageSources: "Moderne Abbildungen: Wikipedia, Google und FishBook",
    bonyEyebrow: "Galerie I · Flossen und Knochen", bonySubtitle: "Vom Drachenfisch bis zur Meereskarpfe: Knochenfische mit den Augen der Kangxi-Zeit.",
    softEyebrow: "Galerie II · Wandelbare Formen", softSubtitle: "Haie, Rochen und Schalentiere zeigen die Vielfalt der Knorpelfische und Weichtiere.",
    otherEyebrow: "Galerie III · Wesen der Küste", otherSubtitle: "Seevögel, Meeressäuger und küstennahe Seltsamkeiten in Nie Huangs grenzenloser Naturwelt.",
    items: "katalogisierte Exponate", searchPlaceholder: "Historische, moderne oder lateinische Namen suchen", swipeHint: "Seitwärts blättern; Fenster auswählen", previous: "Frühere Exponate", next: "Weitere Exponate",
    noResults: "Kein passendes Exponat. Bitte ändern Sie den Suchbegriff.", unverified: "Nicht belegt", viewRecord: "Sammlungseintrag öffnen",
    catalogButton: "Katalog", catalogEyebrow: "Gesamtbestand", catalogTitle: "Sammlungskatalog", catalogHint: "Nummer · Historischer Name & Latein", catalogVisited: "Gesehen", catalogClose: "Katalog schließen",
    quizEyebrow: "Kleine Frage", quizQuestion: "Welches dieser Wesen ist ein naher Verwandter von {name}?", quizCorrect: "Richtig", quizWrong: "Leider falsch", quizAnswer: "Richtige Antwort: {name}", quizSource: "Systematik: GBIF-Artenverzeichnis", quizWiki: "Wikipedia", avatarPick: "Mein Porträt wählen", atlasTitle: "Verbreitungsatlas", atlasHint: "Jeder rote Punkt trägt die Sammlungsnummer – Antippen öffnet die Art. Die Areale folgen den im Bestand genannten Gewässern.",
    motionStatic: "Statische Galerie", motionDynamic: "Lebendige Galerie", motionModeLabel: "Ansicht der Galerie", motionKicker: "Tuschemeer · In Reihenfolge des Bestands", motionHint: "Wählen Sie ein springendes Wesen, um seinen Sammlungseintrag zu öffnen", motionPause: "Pause", motionResume: "Fortsetzen", motionOpen: "Dieses Exponat öffnen",
    backToHall: "Zurück zur Galerie", collectionRecord: "Sammlungsdokument", historicalName: "Historischer Name", alias: "Historischer Nebenname", modernName: "Moderner Name",
    englishName: "Englischer Name", latinName: "Lateinischer Artname", painting: "Malerei aus dem Hai Cuo Tu", realPhoto: "Moderne Abbildung",
    originalDescription: "Ursprüngliche Beschreibung", translation: "Übersetzung und Erläuterung", originalNumber: "文", translationNumber: "译",
    facsimile: "Faksimile des Originaltextes ansehen", unavailable: "Nicht vorhanden oder nicht belegbar", unavailableHint: "Das gelieferte Material enthält keine gesicherte moderne Abbildung",
    archiveNote: "Anmerkung zur Lesung", openExternal: "Öffentliche Referenzen aufrufen", chatEyebrow: "Galerie V · Ein Gespräch über die Zeiten",
    chatIntro: "Naturkunde beginnt mit genauer Beobachtung. Fragen Sie nach Namen, Geschichten, Klassifikation oder Originaltext; ich antworte auf Grundlage der Sammlung.", scholarName: "Nie Huang",
    scholarStatus: "Sammlung und weiterführende Lektüre", webExtension: "Erweiterte Wikipedia-Suche", webExtensionHint: "Öffentliche Einträge hinzuziehen, wenn die Sammlung keine Angabe enthält",
    clearChat: "Gespräch löschen", inputLabel: "Nie Huang eine Frage stellen", chatPlaceholder: "Zum Beispiel: Warum heißt der Fischtiger so?", send: "Senden", you: "Besucher",
    chatDisclaimer: "Antworten beruhen auf der Sammlung und öffentlichen Quellen. Transkriptionen und Übersetzungen sollten mit den gedruckten Bänden abgeglichen werden.",
    greeting: "Seien Sie willkommen. Ich bin Nie Huang, mit dem Beinamen Cun’an. Fragen Sie mich nach Namen, Gestalt, Originalberichten und heutiger Bestimmung der Wesen in diesem Kabinett. Fehlt ein Eintrag, kann ich Wikipedia für weiterführende Lektüre hinzuziehen. Doch jedes Fach hat seine eigene Kunst: Mein Wissen gilt allein den Meereswesen, und für Fragen ohne Bezug zu Fischen und Meer bitte ich um Verständnis. Was möchten Sie zuerst betrachten?",
    quickQuestions: ["Warum heißt der Fischtiger so?", "Welche Arten sind nicht belegt?", "Wie viele Einträge enthält das Kabinett?"],
    localPrefix: "Dieses Wesen ist in unserer Sammlung verzeichnet. Gerne zeige ich Ihnen den Eintrag.", openSpecimen: "Diesen Sammlungseintrag öffnen", source: "Quellen",
    noLocal: "In der Sammlung finde ich keinen entsprechenden Eintrag. Versuchen Sie einen historischen, modernen oder lateinischen Namen oder aktivieren Sie die erweiterte Wikipedia-Suche.",
    wikiPrefix: "Die Sammlung enthält keinen direkten Eintrag, doch ein öffentlicher Wikipedia-Artikel bietet passende Lektüre:", wikiSuffix: "Dieser Auszug stammt aus einer öffentlichen Onlinequelle und sollte mit Fachliteratur abgeglichen werden.",
    vaguePrefix: "Ihre Beschreibung ist nicht ganz klar, aber zumindest kann ich Ihnen Folgendes sagen …",
    noAnswer: "Weder in der Sammlung noch in öffentlichen Einträgen fand ich eine gesicherte Antwort. Versuchen Sie einen genaueren Artnamen oder nutzen Sie die folgenden Links.",
    networkError: "Die erweiterte Online-Suche ist vorübergehend nicht verfügbar; über diese Links können Sie Ihre Recherche fortsetzen.", googleSearch: "Bei Google suchen", wikiSearch: "Wikipedia durchsuchen",
    wikiEntry: "Wikipedia-Eintrag", thinking: "Nie Huang schlägt in den Aufzeichnungen nach",
    modelTitle: "3D-Rekonstruktion", modelNote: "Sketchfab-Material · Endlosschleife", modelSource: "3D-Modelle: Sketchfab",
    noModel: "Art nicht belegt; kein Modell vorhanden", noModelHint: "Das gelieferte Material enthält für diesen Eintrag kein 3D-Modell", noModelKnown: "Für diese Art liegt kein Modell vor",
    distributionTitle: "Verbreitung in chinesischen Gewässern", distributionSource: "Karte: Küstenkarte Chinas und der Nachbarländer",
    distUnverified: "Verbreitung nicht belegt", distUnverifiedHint: "Der historische Name ist nicht gesichert bestimmt, daher lassen sich keine Gewässer markieren",
    distNote: "Rote Kreise zeigen die ungefähre, aus Sammlung und Wikipedia abgeleitete Verbreitung; keine exakten Grenzen.",
    iucnTitle: "Gefährdungsstatus", iucnSource: "Wikipedia · IUCN-Rote Liste", iucnUnknown: "Nicht bewertet", iucnUnknownHint: "Wikipedia nennt für diesen Eintrag keinen Gefährdungsstatus",
    offTopic: [
      "Ich bin ein Mann der alten Qing-Zeit; diese Frage geht über meinen Horizont.",
      "Ach, das weiß dieser alte Mann nicht. Wenn Ihr es ergründet habt, kommt gern in die Qing-Zeit zurück und erzählt es mir.",
      "Dieser Alte kennt nur Fische und versteht sich nicht auf anderes. Fragt mich etwas anderes."
    ],
    offTopicHint: "Fragt mich nach Namen, Gestalt, Originaltext, Verbreitung und Gefährdung der Wesen dieser Sammlung."
  },
  ja: {
    skip: "本文へ移動", siteTitle: "清宮海錯館", siteSubtitle: "清宮海錯図 · デジタル博物誌", menu: "ナビゲーションを開く",
    navIntro: "海に潜る・前言", navReturnFishing: "釣りに戻る", navBony: "硬骨類の間", navSoft: "軟骨＆軟体類の間", navOther: "その他の海獣の間", navChat: "聶璜と語る",
    heroEyebrow: "故宮の古典 · デジタル博物誌", heroTitleTop: "清宮", heroTitleBottom: "海錯館",
    heroMotto: "一巻の海錯、半部の滄溟。<br>聶璜の筆をたどり、古今の物を見る。", enter: "海に潜る", readPreface: "前言をひらく",
    statOriginal: "原録の海錯", statDigital: "収蔵番号", statLanguages: "閲覧言語", prefaceEyebrow: "巻頭 · 海に入る前に",
    prefaceTitle: "海物惟錯、万象海に入る", quote: "「厥貢塩縘、海物惟錯。」<cite>——『尚書・禹貢』</cite>",
    prefaceClosing: "準備はよろしいか。それでは今この時から海に潜りましょう。", sourcesTitle: "資料と考証の出典",
    sourcesText: "『清宮海錯図』2014年版 · 故宮博物院 · ウィキペディア · FishBook", imageSources: "実写画像の出典：ウィキペディア、Google、FishBook",
    bonyEyebrow: "第一展示室 · 鱗甲に骨あり", bonySubtitle: "虎鲉から海鯉まで、硬骨魚の姿を康熙年間の筆で読む。",
    softEyebrow: "第二展示室 · 柔らかな形の千変", softSubtitle: "鮫・鰩・貝類を並べ、軟骨魚と軟体動物を見分ける。",
    otherEyebrow: "第三展示室 · 滄海の異獣", otherSubtitle: "海鳥、海獣、水辺の異類までもが聶璜の広大な博物世界に入る。",
    items: "収蔵番号", searchPlaceholder: "古称・今称・ラテン名で検索", swipeHint: "左右にスクロールし、窓を選ぶ", previous: "前を見る", next: "次を見る",
    noResults: "該当する海錯が見つかりません。検索語を変えてください。", unverified: "考証不能", viewRecord: "館蔵を開く",
    catalogButton: "目録", catalogEyebrow: "全館索引", catalogTitle: "館蔵目録", catalogHint: "館蔵番号・古称と学名", catalogVisited: "既覧", catalogClose: "目録を閉じる",
    quizEyebrow: "格物の問い", quizQuestion: "次のうち、{name}の近縁種はどれか？", quizCorrect: "正解", quizWrong: "不正解", quizAnswer: "正解：{name}", quizSource: "分類根拠：GBIF 種名録", quizWiki: "ウィキペディア", avatarPick: "自分の肖像を設定", atlasTitle: "海錯分布図", atlasHint: "赤い点の番号は館蔵番号です。点を押すとその生物の小窓が開きます。分布は館蔵の記載海域によります。",
    motionStatic: "静態展示室", motionDynamic: "動態展示室", motionModeLabel: "展示室の閲覧形式", motionKicker: "水墨の海 · 館蔵番号順", motionHint: "跳ねる海錯を選ぶと、その館蔵記録が開きます", motionPause: "一時停止", motionResume: "再開", motionOpen: "この館蔵を開く",
    backToHall: "展示室に戻る", collectionRecord: "館蔵記録", historicalName: "種の古称", alias: "種の古別称", modernName: "種の今称",
    englishName: "種の英語名", latinName: "種のラテン学名", painting: "『海錯図』の絵画", realPhoto: "種の実写画像",
    originalDescription: "種の原文記述", translation: "原文の翻訳", originalNumber: "文", translationNumber: "訳",
    facsimile: "『海錯図』原文の書影を開く", unavailable: "存在しないか考証不能", unavailableHint: "現存資料には検証可能な現代の画像がない",
    archiveNote: "読み解きの注記", openExternal: "公開の参考資料を見る", chatEyebrow: "第五展示室 · 隔世の問学",
    chatIntro: "海錯の道は格物にあり。魚名、典故、分類、原文をお尋ねください。璜は館蔵に拠り、ゆるりとお答えいたします。", scholarName: "聶璜",
    scholarStatus: "館内典籍と関連資料", webExtension: "ウィキペディアでの追加検索", webExtensionHint: "館蔵にない場合は公開記事を参照します",
    clearChat: "画面を消して問い直す", inputLabel: "聶璜への質問", chatPlaceholder: "例：魚虎はなぜその名を得たか", send: "送信", you: "来客",
    chatDisclaimer: "回答は館蔵の整理と公開資料に基づきます。原文の識読と現代語訳は紙本と照合してください。",
    greeting: "海は百川を納め、物にはそれぞれ名がある。拙者は聶璜、字は存庵。館蔵の海錯の名、その姿、原文と今の解釈をお尋ねあれ。館中になければ、ウィキペディアで少し広げることもできよう。されど術業に専攻あり。拙者が究むるは海錯の一道のみ、魚介と関わらぬ問いにはお答えいたしかねる。まずは何をご覧になりたいか。",
    quickQuestions: ["魚虎はなぜその名を得たか", "どの種が考証不能か", "館には何種が収められているか"],
    localPrefix: "この物は館蔵に記録がございます。謹んで申し上げましょう。", openSpecimen: "この館蔵記録を開く", source: "出典",
    noLocal: "この問いに該当する館蔵の項目は見つかりませんでした。古称・今称・ラテン学名で問い直すか、ウィキペディアの追加検索をお使いください。",
    wikiPrefix: "館中に直接の記載はありませんが、公開のウィキペディア記事に参照できるものがあります：", wikiSuffix: "この部分は公開のネット資料によるもので、専門書と照合するのがよいでしょう。",
    vaguePrefix: "ご説明はやや不明瞭ですが、少なくともこれだけはお伝えできます……",
    noAnswer: "館蔵にも公開項目にも確たる答えが見つかりませんでした。より具体的な種名で問うか、以下の入口から検索を続けてください。",
    networkError: "ネット検索が一時的に利用できません。以下の入口からご自身でお調べください。", googleSearch: "Google 検索", wikiSearch: "ウィキペディア検索",
    wikiEntry: "ウィキペディア項目", thinking: "聶璜が資料を調べています",
    modelTitle: "3D復元模型", modelNote: "sketchfab 素材 · ループ再生", modelSource: "3D模型の出典：sketchfab",
    noModel: "種は考証不能、対応する模型なし", noModelHint: "現存資料にはこの種の3D模型がない", noModelKnown: "この種には対応する模型がまだありません",
    distributionTitle: "種の中国海域分布", distributionSource: "底図：中国および周辺国の海岸線地図",
    distUnverified: "分布は考証不能", distUnverifiedHint: "原図に今名の同定がなく、分布海域を特定できない",
    distNote: "赤い円は館蔵の考証とウィキペディアによるおおよその分布で、正確な境界ではありません。",
    iucnTitle: "絶滅危険度", iucnSource: "ウィキペディア · IUCN レッドリスト", iucnUnknown: "未評価", iucnUnknownHint: "ウィキペディアにこの種の絶滅危険度の記載がない",
    offTopic: [
      "拙者は昔の清の者にて、この問は埒外にござる。",
      "いやはや。この問いは老夫には分からぬ。解き明かしたなら、清の世へ戻って教えてくだされ。",
      "老夫は魚ばかりを好み、他のことは苦手にござる。別の問いを願おう。"
    ],
    offTopicHint: "館中の海物の名、その姿、原文、分布、絶滅危険度をお尋ねあれ。"
  },
  fr: {
    skip: "Aller au contenu", siteTitle: "Le Cabinet maritime Qing", siteSubtitle: "Catalogue des créatures marines · Histoire naturelle numérique", menu: "Ouvrir la navigation",
    navIntro: "Plonger · Préface", navReturnFishing: "Retour à la pêche", navBony: "Poissons osseux", navSoft: "Cartilagineux & mollusques", navOther: "Autres animaux marins", navChat: "Dialogue avec Nie Huang",
    heroEyebrow: "Un classique du Musée du Palais · Histoire naturelle numérique", heroTitleTop: "Cabinet", heroTitleBottom: "maritime Qing",
    heroMotto: "Un album de merveilles, un océan de savoirs.<br>Suivre le pinceau de Nie Huang à travers les siècles.", enter: "Plonger dans la mer", readPreface: "Dérouler la préface",
    statOriginal: "entrées d’origine", statDigital: "pièces cataloguées", statLanguages: "langues de lecture", prefaceEyebrow: "Prologue · Avant la descente",
    prefaceTitle: "La mer offre une diversité infinie", quote: "« Le tribut était de sel et de chanvre fin ; la mer offrait des choses en abondance. »<cite>— Livre des Documents, Tribut de Yu</cite>",
    prefaceClosing: "Êtes-vous prêt ? Plongeons maintenant sous les vagues.", sourcesTitle: "Sources et recherches taxinomiques",
    sourcesText: "Catalogue des créatures marines du palais des Qing (2014) · Musée du Palais · Wikipédia · FishBook", imageSources: "Portraits modernes : Wikipédia, Google et FishBook",
    bonyEyebrow: "Galerie I · Écailles et arêtes", bonySubtitle: "De la rascasse au carpe de mer : regarder les poissons osseux avec les yeux de l’ère Kangxi.",
    softEyebrow: "Galerie II · Formes changeantes", softSubtitle: "Requins, raies et coquillages révèlent la variété des poissons cartilagineux et des mollusques.",
    otherEyebrow: "Galerie III · Créatures du littoral", otherSubtitle: "Oiseaux marins, mammifères et curiosités côtières entrent dans le monde naturaliste de Nie Huang.",
    items: "pièces cataloguées", searchPlaceholder: "Rechercher un nom ancien, moderne ou latin", swipeHint: "Faites défiler horizontalement, choisissez une fenêtre", previous: "Pièces précédentes", next: "Pièces suivantes",
    noResults: "Aucune pièce correspondante. Veuillez modifier la recherche.", unverified: "Non vérifié", viewRecord: "Ouvrir la fiche",
    catalogButton: "Catalogue", catalogEyebrow: "Index général", catalogTitle: "Catalogue des collections", catalogHint: "Numéro · Nom ancien & latin", catalogVisited: "Consulté", catalogClose: "Fermer le catalogue",
    quizEyebrow: "Petite question", quizQuestion: "Lequel de ces êtres est un proche parent de {name} ?", quizCorrect: "Bonne réponse", quizWrong: "Mauvaise réponse", quizAnswer: "Bonne réponse : {name}", quizSource: "Classification : référentiel GBIF", quizWiki: "Wikipédia", avatarPick: "Choisir mon portrait", atlasTitle: "Atlas de répartition", atlasHint: "Chaque point rouge porte un numéro de collection : cliquez pour ouvrir l’espèce. Les aires suivent les mers mentionnées dans la collection.",
    motionStatic: "Galerie statique", motionDynamic: "Galerie vivante", motionModeLabel: "Mode de visite de la galerie", motionKicker: "Mer à l’encre · Dans l’ordre de la collection", motionHint: "Choisissez une créature jaillissante pour ouvrir sa fiche de collection", motionPause: "Pause", motionResume: "Reprendre", motionOpen: "Voir cette pièce",
    backToHall: "Retour à la galerie", collectionRecord: "Fiche de collection", historicalName: "Nom historique", alias: "Alias historique", modernName: "Nom moderne",
    englishName: "Nom anglais", latinName: "Nom scientifique latin", painting: "Peinture du Hai Cuo Tu", realPhoto: "Portrait moderne",
    originalDescription: "Description originale", translation: "Traduction et commentaire", originalNumber: "文", translationNumber: "译",
    facsimile: "Voir l’extrait du manuscrit", unavailable: "Inexistant ou non vérifiable", unavailableHint: "Le matériel fourni ne contient aucun portrait moderne vérifiable",
    archiveNote: "Note de lecture", openExternal: "Consulter des références publiques", chatEyebrow: "Galerie V · Un dialogue à travers les siècles",
    chatIntro: "Étudier la nature, c’est observer de près. Interrogez-moi sur un nom, une anecdote, une classification ou le texte original ; je répondrai d’après les archives du cabinet.", scholarName: "Nie Huang",
    scholarStatus: "Archives du cabinet et lectures complémentaires", webExtension: "Recherche Wikipédia élargie", webExtensionHint: "Consulter des articles publics lorsque le cabinet n’a pas d’entrée",
    clearChat: "Effacer la conversation", inputLabel: "Poser une question à Nie Huang", chatPlaceholder: "Par exemple : pourquoi le poisson-tigre porte-t-il ce nom ?", send: "Envoyer", you: "Visiteur",
    chatDisclaimer: "Les réponses s’appuient sur la collection et des sources publiques. Transcriptions et traductions gagnent à être vérifiées sur les volumes imprimés.",
    greeting: "La mer accueille mille fleuves, et chaque être a son nom. Je suis Nie Huang, nom de courtoisie Cun’an. Interrogez-moi sur les noms, les formes, les récits originaux et les identifications actuelles des créatures de ce cabinet. Si une entrée manque, je puis consulter Wikipédia. Pourtant, chaque métier a sa spécialité : mon savoir ne porte que sur les êtres marins, et je vous prie de m’excuser pour les questions sans rapport avec les poissons et la mer. Que souhaitez-vous voir d’abord ?",
    quickQuestions: ["Pourquoi le poisson-tigre porte-t-il ce nom ?", "Quelles espèces ne sont pas vérifiées ?", "Combien d’entrées compte le cabinet ?"],
    localPrefix: "Cette créature figure dans nos archives. Permettez-moi de vous présenter sa fiche.", openSpecimen: "Ouvrir cette fiche", source: "Sources",
    noLocal: "Je ne trouve aucune entrée correspondante. Essayez un nom ancien, moderne ou latin, ou activez la recherche Wikipédia élargie.",
    wikiPrefix: "Le cabinet n’a pas d’entrée directe, mais un article public de Wikipédia offre une lecture utile :", wikiSuffix: "Ce passage provient d’une source en ligne publique et mérite d’être confronté à la littérature spécialisée.",
    vaguePrefix: "Votre description n’est pas très claire, mais je peux au moins vous dire ceci…",
    noAnswer: "Je n’ai trouvé de réponse ferme ni dans la collection ni dans les articles publics. Essayez un nom d’espèce plus précis ou poursuivez avec les liens ci-dessous.",
    networkError: "La recherche en ligne est momentanément indisponible ; ces liens vous permettront de poursuivre.", googleSearch: "Rechercher sur Google", wikiSearch: "Rechercher sur Wikipédia",
    wikiEntry: "Article Wikipédia", thinking: "Nie Huang consulte les archives",
    modelTitle: "Reconstruction 3D", modelNote: "Ressource Sketchfab · lecture en boucle", modelSource: "Modèles 3D : Sketchfab",
    noModel: "Espèce non vérifiable ; aucun modèle", noModelHint: "Le matériel fourni ne contient aucun modèle 3D pour cette entrée", noModelKnown: "Aucun modèle n’est disponible pour cette espèce",
    distributionTitle: "Répartition dans les mers chinoises", distributionSource: "Fond de carte : carte des côtes de la Chine et des pays voisins",
    distUnverified: "Répartition non vérifiable", distUnverifiedHint: "Le nom historique n’a pas d’identification moderne, l’aire ne peut être marquée",
    distNote: "Les cercles rouges indiquent une aire approximative déduite de la collection et de Wikipédia ; ce ne sont pas des limites exactes.",
    iucnTitle: "Statut de conservation", iucnSource: "Wikipédia · Liste rouge de l’UICN", iucnUnknown: "Non évaluée", iucnUnknownHint: "Wikipédia n’indique aucun statut de conservation pour cette entrée",
    offTopic: [
      "Je suis un homme du vieux Qing ; cette question dépasse mon savoir.",
      "Hélas, ce vieil homme l’ignore. Quand vous l’aurez éclairci, revenez donc au temps des Qing me le dire.",
      "Ce vieillard n’aime que les poissons et ne s’y connaît en rien d’autre. Posez-moi une autre question."
    ],
    offTopicHint: "Interrogez-moi sur les noms, les formes, les textes originaux, la répartition et le statut des créatures du cabinet."
  },
  ru: {
    skip: "Перейти к содержанию", siteTitle: "Морской кабинет Цин", siteSubtitle: "Каталог морских существ · Цифровая натуральная история", menu: "Открыть навигацию",
    navIntro: "Погружение · Предисловие", navReturnFishing: "Вернуться к рыбалке", navBony: "Костные рыбы", navSoft: "Хрящевые и моллюски", navOther: "Прочие морские животные", navChat: "Беседа с Не Хуаном",
    heroEyebrow: "Классика Музея Гугун · Цифровая натуральная история", heroTitleTop: "Морской", heroTitleBottom: "кабинет Цин",
    heroMotto: "Один альбом чудес — половина океана.<br>За кистью Не Хуана сквозь века.", enter: "Погрузиться в море", readPreface: "Развернуть предисловие",
    statOriginal: "записей в оригинале", statDigital: "каталогизированных экспонатов", statLanguages: "языков чтения", prefaceEyebrow: "Пролог · Перед погружением",
    prefaceTitle: "Море полно бесконечного разнообразия", quote: "«Данью были соль и тонкое пеньковое полотно; море дарило вещи в изобилии».<cite>— Книга документов, Дань Юя</cite>",
    prefaceClosing: "Готовы? Тогда погрузимся под волны.", sourcesTitle: "Источники и таксономические исследования",
    sourcesText: "Каталог морских существ цинского дворца (2014) · Музей Гугун · Википедия · FishBook", imageSources: "Современные изображения: Википедия, Google и FishBook",
    bonyEyebrow: "Зал I · Чешуя и кости", bonySubtitle: "От скарпенового до морского карпа: костные рыбы глазами эпохи Канси.",
    softEyebrow: "Зал II · Изменчивые формы", softSubtitle: "Акулы, скаты и раковины раскрывают разнообразие хрящевых рыб и моллюсков.",
    otherEyebrow: "Зал III · Обитатели побережья", otherSubtitle: "Морские птицы, звери и прибрежные диковины входят в безбрежный мир Не Хуана.",
    items: "каталогизированных экспонатов", searchPlaceholder: "Поиск по древнему, современному или латинскому названию", swipeHint: "Прокрутите вбок и выберите окно", previous: "Предыдущие экспонаты", next: "Следующие экспонаты",
    noResults: "Подходящих экспонатов нет. Измените запрос.", unverified: "Не установлено", viewRecord: "Открыть запись",
    catalogButton: "Каталог", catalogEyebrow: "Общий указатель", catalogTitle: "Каталог коллекции", catalogHint: "Номер · Древнее название и латынь", catalogVisited: "Просмотрено", catalogClose: "Закрыть каталог",
    quizEyebrow: "Небольшой вопрос", quizQuestion: "Кто из перечисленных — близкий родственник {name}?", quizCorrect: "Верно", quizWrong: "Неверно", quizAnswer: "Правильный ответ: {name}", quizSource: "Систематика: справочник GBIF", quizWiki: "Википедия", avatarPick: "Загрузить свой портрет", atlasTitle: "Атлас распространения", atlasHint: "Каждая красная точка несёт номер экспоната: нажмите, чтобы открыть вид. Ареалы даны по водам, указанным в собрании.",
    motionStatic: "Статичный зал", motionDynamic: "Живой зал", motionModeLabel: "Режим просмотра зала", motionKicker: "Тушевое море · В порядке собрания", motionHint: "Нажмите на выпрыгнувшее существо, чтобы открыть его музейную запись", motionPause: "Пауза", motionResume: "Продолжить", motionOpen: "Открыть экспонат",
    backToHall: "Вернуться в зал", collectionRecord: "Музейная запись", historicalName: "Древнее название", alias: "Древнее второе название", modernName: "Современное название",
    englishName: "Английское название", latinName: "Латинское научное название", painting: "Рисунок из «Хай цо ту»", realPhoto: "Современное изображение",
    originalDescription: "Оригинальное описание", translation: "Перевод и пояснение", originalNumber: "文", translationNumber: "译",
    facsimile: "Открыть фрагмент рукописи", unavailable: "Не существует или не установлено", unavailableHint: "В предоставленных материалах нет проверяемого современного изображения",
    archiveNote: "Примечание к прочтению", openExternal: "Открыть публичные источники", chatEyebrow: "Зал V · Беседа сквозь века",
    chatIntro: "Постижение природы начинается с внимательного взгляда. Спросите о названии, истории, классификации или оригинальном тексте — отвечу по собранию кабинета.", scholarName: "Не Хуан",
    scholarStatus: "Собрание и дополнительное чтение", webExtension: "Расширенный поиск в Википедии", webExtensionHint: "Обращаться к публичным статьям, если в собрании нет записи",
    clearChat: "Очистить беседу", inputLabel: "Задать вопрос Не Хуану", chatPlaceholder: "Например: почему рыбу-тигра так назвали?", send: "Отправить", you: "Посетитель",
    chatDisclaimer: "Ответы опираются на собрание и публичные источники. Транскрипции и переводы стоит сверять с печатными томами.",
    greeting: "Море принимает тысячи рек, и у каждой твари есть имя. Я Не Хуан, второе имя Цуньань. Спрашивайте о названиях, облике, старинных описаниях и нынешнем определении существ этого кабинета. Если записи нет, могу обратиться к Википедии. Но всякое ремесло имеет свой предмет: моё знание ограничено морскими существами, и на вопросы, не связанные с рыбами и морем, я отвечать не стану. Что желаете увидеть прежде?",
    quickQuestions: ["Почему рыбу-тигра так назвали?", "Какие виды не установлены?", "Сколько экспонатов в кабинете?"],
    localPrefix: "Сия тварь есть в нашем собрании. Позвольте представить её запись.", openSpecimen: "Открыть эту запись", source: "Источники",
    noLocal: "Соответствующей записи в собрании не нашлось. Попробуйте древнее, современное или латинское название либо включите расширенный поиск в Википедии.",
    wikiPrefix: "Прямой записи в кабинете нет, но публичная статья Википедии даёт полезное чтение:", wikiSuffix: "Этот отрывок взят из открытого сетевого источника и требует сверки со специальной литературой.",
    vaguePrefix: "Ваше описание не совсем ясно, но по крайней мере вот что я могу сказать…",
    noAnswer: "Ни в собрании, ни в публичных статьях твёрдого ответа не нашлось. Уточните название вида или продолжите по ссылкам ниже.",
    networkError: "Сетевой поиск временно недоступен; эти ссылки позволят продолжить.", googleSearch: "Поиск в Google", wikiSearch: "Поиск в Википедии",
    wikiEntry: "Статья Википедии", thinking: "Не Хуан сверяется с записями",
    modelTitle: "3D-реконструкция", modelNote: "Материал Sketchfab · зацикленное воспроизведение", modelSource: "3D-модели: Sketchfab",
    noModel: "Вид не установлен; модели нет", noModelHint: "В предоставленных материалах нет 3D-модели для этой записи", noModelKnown: "Для этого вида модели пока нет",
    distributionTitle: "Распространение в морях Китая", distributionSource: "Основа: карта берегов Китая и соседних стран",
    distUnverified: "Распространение не установлено", distUnverifiedHint: "У древнего названия нет современного определения, поэтому воды не отметить",
    distNote: "Красные круги показывают примерный ареал по собранию и Википедии; это не точные границы.",
    iucnTitle: "Охранный статус", iucnSource: "Википедия · Красный список МСОП", iucnUnknown: "Не оценено", iucnUnknownHint: "В Википедии не указан охранный статус этой записи",
    offTopic: [
      "Я человек старого Цин; сей вопрос выше моего разумения.",
      "Увы, сего старик не ведает. Как разберётесь — возвращайтесь в цинские времена и расскажите.",
      "Старик сей любит лишь рыб и в ином не сведущ. Спросите о другом."
    ],
    offTopicHint: "Спрашивайте о названиях, облике, старинных текстах, распространении и статусе существ сего кабинета."
  }
};

const INTRO = {
  zh: [
    "“海错”系指中国古代对水族之中种类繁多的海产品的统称。《尚书·禹贡》有言：“厥贡盐縘，海物惟错”。这里的“错”字，亦即错综复杂，不一而足。据考究，早在西汉前，我国的先祖们便已经开始将种类繁多的海产品统称为海错。",
    "在我国古代，同样有一批以“务专”而著称的书画家。他们精于某一画科之一两种，如梅、兰、竹、菊或松。但至于将毕生精力都投入于海错绘制中并获得了较大成就者，画史中记载极少，唯有郭味蕖先生所编《宋元明清书画家年表》中载有数语：“聂璜（字存庵），康熙三十七年作海错图四册”。可以说，清代聂璜所编绘的《清宫海错图》，是我国古典书画史上对海生物最细致全面的一次编纂描摹。",
    "聂璜的生平事迹资料极少，可查证的存世资料极为有限。对于画家某些具体的个人问题，我们只能描摹出一个大致的轮廓：",
    "聂璜（字存庵），生卒年不详，系钱塘（浙江杭州）人。为能更近距离地观赏到更多海物，聂璜约于康熙六年（1667）前后移居至今浙江温州一带。康熙二十六年（1687），聂璜绘制完成了《蟹谱三十种》，其是在继承与完善唐代吕元《蟹谱十二种》的基础上绘制而成。",
    "晚期（1687年后），聂璜云游各地，正如其于《图海错序》中所言：“客淮阳，访海物于河北、天津，多不及浙，水寒故也。游滇、黔、荆、豫而后，近客闽几六载，所见海物益奇而多，水热故也。”在这一时期，他编纂绘制了经典的《海错图》四册书稿。",
    "聂璜《海错图》原系四册，纸本，纵31.5厘米，横67.3厘米，设色画155开。其中原共录海错371种，各系说（介绍）赞（聂璜创作的短赋）。第一至三册《海错图》现藏于北京故宫博物院，略有遗憾的是，《第四册》海错图目前已失群，曾藏于台北博物院。",
    "《海错图》以其标本式的构图，为我们精心展示出371种海洋生物，其在我国传统的花鸟画史上，可谓独树一帜。此外，2011年夏，在故宫博物院《海错图》物种查证组组长王祖望先生与《中华大典·动物分典》编委会的不懈努力下，《海错图》前三册中可考海生物的今名、分类与拉丁学名已全部被考证。这一工作旨在基于《海错图》已有的极高历史、艺术价值基础上，向中外人文、博物爱好者进一步介绍其严谨的科学价值。",
    "本网页以故宫博物院2014年版《清宫海错图》为可靠数据来源，向一切对《海错图》以及中国古典博物学怀有兴趣者开放（系统拥有中文，英文，德文，日语，法语，俄语）。这里，笔者根据《海错图》中的大框架分出了“硬骨类”“软骨&软体类”“其他海兽”三个展厅，纳入了原抄本371类海错中分类学下不重复、有代表性且大多科学可考的94类海生物。其中，游览者可在每个展厅看到由聂璜手绘的海生物工画、《海错图》原文描述、物种对应的当今生物学分类与图片、物种在中国附近海域的分布、濒危状态以及其3D还原模型。在了解了物种的基本信息后，游览者可回到“循海图，入沧溟”板块体验捕鱼的娱乐。"
  ],
  en: [
    "Hai cuo was a collective term in historical China for the great variety of products and creatures drawn from the sea. The Tribute of Yu in the Book of Documents states: “The tribute was salt and fine hemp; the sea offered things in profusion.” Here cuo conveys intricacy, variety and abundance. Research suggests that people in China were using this collective expression even before the Western Han dynasty.",
    "Imperial China also had painters celebrated for devotion to a single specialist subject, such as plum blossom, orchid, bamboo, chrysanthemum or pine. Very few, however, devoted their lives to marine life with comparable achievement. A Chronological Table of Painters and Calligraphers of the Song, Yuan, Ming and Qing Dynasties, compiled by Guo Weiqu, preserves only a brief note: “Nie Huang, courtesy name Cun’an, made four albums of the Hai Cuo Tu in the thirty-seventh year of Kangxi.” His work is among the most detailed and comprehensive visual compilations of marine life in classical Chinese painting.",
    "Very little is recorded of Nie Huang’s life, and the surviving sources are extremely limited. Of the painter’s personal circumstances we can sketch only the broadest outline:",
    "Nie Huang, courtesy name Cun’an, was a native of Qiantang (present-day Hangzhou, Zhejiang); the dates of his birth and death are unknown. To observe more marine creatures at close hand, he moved around the sixth year of Kangxi (1667) to what is now the Wenzhou area of Zhejiang. In the twenty-sixth year of Kangxi (1687) he completed the Crab Manual in Thirty Kinds, building on and refining the Twelve Kinds of Crabs by Lü Yuan of the Tang dynasty.",
    "In his later years, after 1687, Nie Huang travelled widely. As he says in the preface to his marine album: “When I sojourned in Huaiyang and sought marine creatures in Hebei and Tianjin, they were far fewer than in Zhejiang, for the water is cold there. After wandering through Yunnan, Guizhou, Jing and Yu, and then staying nearly six years in Fujian, I saw creatures ever stranger and more numerous, for the water is warm there.” It was during this period that he compiled and painted the four classic albums of the Hai Cuo Tu.",
    "Nie Huang’s Hai Cuo Tu originally comprised four albums on paper, each leaf measuring 31.5 by 67.3 centimetres, with colour paintings across 155 openings. It recorded 371 kinds of marine creatures, each accompanied by a shuo, or account, and a zan, a short eulogy composed by Nie Huang. The first three albums are now held by the Palace Museum in Beijing. The fourth, once kept by the Palace Museum in Taipei, has regrettably become separated from the set.",
    "Its specimen-like compositions present 371 marine creatures in a manner unique within the Chinese tradition of bird-and-flower painting. In the summer of 2011, Wang Zuwang, leader of the Palace Museum’s species-verification group, and the editorial committee of the animal division of the Zhonghua Dadian completed research into the modern names, classifications and Latin scientific names of the identifiable creatures in the first three albums. Building on the work’s exceptional historical and artistic value, this scholarship also demonstrates its scientific importance to humanists and natural-history readers worldwide.",
    "This website draws on the Palace Museum’s 2014 edition of Catalog of Marine Creatures Collected in the Qing Palace and welcomes everyone interested in the Hai Cuo Tu and classical Chinese natural history; the interface is available in Chinese, English, German, Japanese, French and Russian. Its broad structure is divided into three galleries: bony fish; cartilaginous fishes and molluscs; and other marine animals. The supplied curatorial description selects 94 representative, taxonomically non-duplicated and mostly verifiable marine entries from the 371 in the original manuscript. In each gallery visitors can compare Nie Huang’s meticulous paintings and original descriptions with modern classifications and photographs, the species’ distribution in the seas around China, its conservation status, and a 3D reconstruction. After learning the essentials of each species, visitors can enjoy the Fishing section and experience the pleasure of the catch. Finally, the Dialogue with Nie Huang gallery invites visitors to discuss the creatures recorded in his work — by keyword search, and best kept to the point."
  ],
  de: [
    "Hai cuo war im historischen China eine Sammelbezeichnung für die vielfältigen Erzeugnisse und Lebewesen des Meeres. Im Abschnitt Tribut des Yu im Buch der Urkunden heißt es: „Salz und feiner Hanf waren der Tribut; das Meer bot eine Fülle von Dingen.“ Das Wort cuo weist hier auf Vielgestalt, Mannigfaltigkeit und Überfluss hin. Forschungen zufolge wurde diese Sammelbezeichnung bereits vor der westlichen Han-Dynastie verwendet.",
    "Im kaiserlichen China wurden manche Maler für ihre Hingabe an ein einziges Fachthema berühmt, etwa Pflaumenblüten, Orchideen, Bambus, Chrysanthemen oder Kiefern. Nur sehr wenige widmeten ihr Leben jedoch mit ähnlichem Erfolg den Meereswesen. In Guo Weiqus Chronologischer Tafel der Maler und Kalligraphen der Song-, Yuan-, Ming- und Qing-Zeit findet sich nur eine kurze Notiz: „Nie Huang, Beiname Cun’an, schuf im 37. Regierungsjahr des Kaisers Kangxi vier Alben des Hai Cuo Tu.“ Sein Werk zählt zu den genauesten und umfassendsten bildlichen Zusammenstellungen von Meeresleben in der klassischen chinesischen Malerei.",
    "Über Nie Huangs Leben ist sehr wenig überliefert, und die erhaltenen Quellen sind äußerst spärlich. Von den persönlichen Umständen des Malers lässt sich nur ein grober Umriss zeichnen:",
    "Nie Huang, Beiname Cun’an, stammte aus Qiantang (dem heutigen Hangzhou in Zhejiang); Geburts- und Sterbejahr sind unbekannt. Um mehr Meereswesen aus der Nähe zu beobachten, zog er um das sechste Regierungsjahr Kangxis (1667) in die Gegend des heutigen Wenzhou in Zhejiang. Im sechsundzwanzigsten Regierungsjahr Kangxis (1687) vollendete er die Krebskunde in dreißig Arten, die auf den Zwölf Krebsarten des Lü Yuan aus der Tang-Zeit aufbaut und sie weiterführt.",
    "In seinen späten Jahren, nach 1687, reiste Nie Huang weit umher. Wie er im Vorwort zu seinem Meeresalbum schreibt: „Als ich in Huaiyang weilte und Meereswesen in Hebei und Tianjin suchte, waren sie weit weniger als in Zhejiang, denn das Wasser ist dort kalt. Nachdem ich Yunnan, Guizhou, Jing und Yu durchwandert und dann fast sechs Jahre in Fujian gelebt hatte, sah ich immer seltsamere und zahlreichere Wesen, denn das Wasser ist dort warm.“ In dieser Zeit schuf und malte er die vier klassischen Alben des Hai Cuo Tu.",
    "Nie Huangs Hai Cuo Tu bestand ursprünglich aus vier Alben auf Papier. Die Blätter messen 31,5 mal 67,3 Zentimeter; auf 155 Doppelseiten finden sich kolorierte Malereien. Darin wurden 371 Arten von Meereswesen aufgezeichnet, jede mit einem shuo, einer Beschreibung, und einem zan, einer kurzen Lobschrift von Nie Huang. Die ersten drei Alben befinden sich heute im Palastmuseum in Peking. Das vierte Album, ehemals im Palastmuseum in Taipeh, ist bedauerlicherweise von der Gruppe getrennt worden.",
    "Die an Präparaten orientierten Kompositionen stellen 371 Meereswesen dar und nehmen in der chinesischen Tradition der Blumen- und Vogelmalerei eine einzigartige Stellung ein. Im Sommer 2011 schlossen Wang Zuwang, Leiter der Arbeitsgruppe zur Artbestimmung am Palastmuseum, und die Redaktion der Tierabteilung der Zhonghua Dadian die Erforschung der heutigen Namen, Klassifikationen und lateinischen Artnamen der bestimmbaren Wesen in den ersten drei Alben ab. Diese Arbeit ergänzt den außerordentlichen historischen und künstlerischen Wert des Werkes um seine wissenschaftliche Bedeutung.",
    "Diese Website stützt sich auf die Ausgabe des Katalogs der Meereswesen im Qing-Palast des Palastmuseums von 2014 und richtet sich an alle, die sich für das Hai Cuo Tu und die klassische chinesische Naturkunde interessieren; die Oberfläche ist auf Chinesisch, Englisch, Deutsch, Japanisch, Französisch und Russisch verfügbar. Der Rahmen gliedert sich in drei Galerien: Knochenfische, Knorpelfische und Weichtiere sowie weitere Meerestiere. Die gelieferte kuratorische Beschreibung wählt 94 repräsentative, taxonomisch nicht doppelte und überwiegend bestimmbare Meereseinträge aus den 371 des Originalmanuskripts aus. In jeder Galerie lassen sich Nie Huangs feine Malereien und Originalbeschreibungen mit modernen Klassifikationen und Fotografien, der Verbreitung in den Meeren um China, dem Gefährdungsstatus und einer 3D-Rekonstruktion vergleichen. Nachdem sie die grundlegenden Informationen zu den Arten kennengelernt haben, können Besucher im Bereich „Angeln“ das Vergnügen des Fischfangs erleben. In der Galerie Gespräch mit Nie Huang lässt sich schließlich über die von ihm aufgezeichneten Wesen diskutieren – per Stichwortsuche und bitte ohne Abschweifung."
  ],
  ja: [
    "「海錯」とは、中国古代において水族のうち種類の多い海産物を総称する語であった。『尚書・禹貢』に「厥貢塩縘、海物惟錯」とある。ここの「錯」は入り組んで種々雑多であることを意味する。研究によれば、早くも前漢以前に、我が国の先祖たちは種類の多い海産物を「海錯」と総称していた。",
    "中国古代には、一つの画題に専念することで知られた書画家たちがいた。梅・蘭・竹・菊・松のいずれかを得意とした者たちである。しかし生涯を海の生き物を描くことに捧げ、大きな成果を残した者は画史にほとんど記されていない。郭味蕖編『宋元明清書画家年表』にわずかに次の一語がある。「聶璜（字は存庵）、康熙三十七年に海錯図四冊を描く」。清代の聶璜が編んだ『清宮海錯図』は、中国古典書画史における海の生き物の最も細密で全面的な描写の集成と言えよう。",
    "聶璜の生涯について伝わる資料はきわめて少なく、現存する記録もごく限られている。画家個人の具体的な事柄については、おおよその輪郭を描くことしかできない。",
    "聶璜（字は存庵）は生没年不詳、銭塘（浙江杭州）の人である。より多くの海の生き物を間近で観察するため、聶璜は康熙六年（1667）前後に現在の浙江温州一带へ移り住んだ。康熙二十六年（1687）、唐代の呂元『蟹譜十二種』を受け継ぎ完善して『蟹譜三十種』を描き上げた。",
    "晩期（1687年以降）、聶璜は各地を遍歴した。『図海錯序』にいう：「淮陽に客寓し、河北・天津に海物を訪ねたが、多くは浙江に及ばず、水が寒いためである。滇・黔・荊・豫を遊歴したのち、閩に客寓することほぼ六載、見る海物はますます奇にして多し、水が熱いためである。」この時期に、彼は古典的な『海錯図』四冊の書稿を編纂し描き上げた。",
    "聶璜『海錯図』はもと四冊、紙本、縦31.5センチ、横67.3センチ、設色画155開。そこには海錯371種が記され、それぞれに「説」（紹介）と「賛」（聶璜の作った短い賦）が添えられている。第一冊から第三冊は現在北京故宮博物院に所蔵されている。惜しむらくは第四冊はすでに散逸し、かつて台北博物院に蔵されていた。",
    "『海錯図』は標本図のような構図で371種の海洋生物を丹念に示しており、中国伝統の花鳥画史において独自の位置を占める。また2011年夏、故宮博物院『海錯図』種査証組の組長王祖望氏と『中華大典・動物分典』編纂委員会のたゆまぬ努力により、前三冊のうち考証可能な海の生き物の今名・分類・ラテン学名がすべて明らかにされた。この仕事は、同書の高い歴史的・芸術的価値の上に、その厳密な科学的価値を中外の人文・博物愛好者に紹介するものである。",
    "本ウェブサイトは故宮博物院2014年版『清宮海錯図』を確かな資料とし、『海錯図』および中国古典博物学に関心を持つすべての人に開かれている（システムは中国語・英語・ドイツ語・日本語・フランス語・ロシア語の六言語に対応）。筆者は『海錯図』の大枠に従って「硬骨類」「軟骨＆軟体類」「その他の海獣」の三つの展示室を設け、原抄本371類のうち分類上重複せず、代表的で、多くが科学的に考証可能な94類を収めた。各展示室では、聶璜が描いた海の生き物の細密画、『海錯図』の原文、現在の生物学的分類と画像、中国近海における分布、絶滅危険度、そして3D復元模型を見ることができる。生物の基本情報を知ったあとは、「釣り」コーナーで魚を獲る楽しみを体験できる。最後に「聶璜と語る」の間では、同書の著者と書物に記された海の生き物について語り合える（キーワード検索、あまり脱線しないように）。"
  ],
  fr: [
    "« Hai cuo » désignait dans la Chine ancienne l’ensemble des produits et des êtres variés que la mer offrait. Le Tribut de Yu, dans le Livre des Documents, déclare : « Le tribut consistait en sel et en chanvre fin ; la mer offrait des choses en abondance. » Le mot cuo évoque ici l’entrelacement et la multiplicité. Des recherches montrent que, dès avant les Han occidentaux, les Anciens désignaient déjà par ce terme la diversité des produits de la mer.",
    "La Chine impériale connut aussi des peintres célèbres pour s’être consacrés à un seul sujet : prunier, orchidée, bambou, chrysanthème ou pin. Très rares pourtant sont ceux qui vouèrent leur vie aux créatures marines avec un pareil succès. La Table chronologique des peintres et calligraphes des Song, Yuan, Ming et Qing, compilée par Guo Weiqu, n’en conserve qu’une brève notice : « Nie Huang, nom de courtoisie Cun’an, exécuta quatre albums du Hai Cuo Tu en la trente-septième année de Kangxi. » Son œuvre compte parmi les entreprises les plus minutieuses et les plus complètes consacrées au vivant marin dans la peinture chinoise classique.",
    "Les sources sur la vie de Nie Huang sont très rares et les documents conservés extrêmement limités. De la personne du peintre, on ne peut tracer qu’un contour approximatif :",
    "Nie Huang, nom de courtoisie Cun’an, était originaire de Qiantang (Hangzhou, Zhejiang) ; ses dates de naissance et de mort restent inconnues. Afin d’observer de plus près un plus grand nombre de créatures marines, il s’installa vers la sixième année de Kangxi (1667) dans la région de l’actuel Wenzhou, au Zhejiang. En la vingt-sixième année de Kangxi (1687), il acheva le Traité des crabes en trente espèces, prolongeant et perfectionnant les Douze espèces de crabes de Lü Yuan, sous les Tang.",
    "Dans ses dernières années, après 1687, Nie Huang parcourut de nombreuses contrées. Comme il l’écrit dans la préface de son album : « Séjournant à Huaiyang, je cherchai des créatures marines au Hebei et à Tianjin : elles étaient bien moins nombreuses qu’au Zhejiang, car l’eau y est froide. Après avoir erré au Yunnan, au Guizhou, au Jing et au Yu, puis séjourné près de six ans au Fujian, je vis des créatures toujours plus étranges et plus nombreuses, car l’eau y est chaude. » C’est durant cette période qu’il composa et peignit les quatre albums classiques du Hai Cuo Tu.",
    "Le Hai Cuo Tu de Nie Huang comprenait à l’origine quatre albums sur papier, chaque feuille mesurant 31,5 sur 67,3 centimètres, avec des peintures en couleurs sur 155 ouvertures. On y recensait 371 espèces marines, chacune accompagnée d’un shuo, un exposé, et d’un zan, une courte louange composée par Nie Huang. Les trois premiers albums sont aujourd’hui conservés au Musée du Palais de Pékin. Le quatrième, jadis gardé au Musée du Palais de Taipei, s’en est malheureusement séparé.",
    "Ses compositions d’allure specimen présentent 371 créatures marines d’une manière unique dans la tradition chinoise de la peinture de fleurs et d’oiseaux. À l’été 2011, Wang Zuwang, chef du groupe de vérification des espèces du Musée du Palais, et le comité éditorial de la section animale du Zhonghua Dadian ont achevé l’identification des noms actuels, des classifications et des noms scientifiques latins des créatures déterminables des trois premiers albums. Ce travail ajoute à l’immense valeur historique et artistique de l’ouvrage la démonstration de sa rigueur scientifique.",
    "Ce site s’appuie sur l’édition 2014 du Catalogue des créatures marines conservées au palais des Qing, publiée par le Musée du Palais, et s’adresse à tous ceux qui s’intéressent au Hai Cuo Tu et à l’histoire naturelle chinoise classique ; l’interface est disponible en chinois, anglais, allemand, japonais, français et russe. Suivant la structure générale de l’album, trois galeries ont été constituées : poissons osseux ; poissons cartilagineux et mollusques ; autres animaux marins. Sur les 371 entrées du manuscrit, 94 spécimens représentatifs, non redondants sur le plan taxinomique et pour la plupart identifiables y sont présentés. Dans chaque galerie, le visiteur compare les peintures minutieuses de Nie Huang et les descriptions originales avec les classifications et les photographies actuelles, l’aire de répartition dans les mers proches de la Chine, le statut de conservation et une reconstruction en 3D. Après avoir découvert les informations essentielles sur chaque espèce, le visiteur peut goûter au plaisir de la pêche dans la section « Pêche ». Enfin, la galerie « Dialogue avec Nie Huang » permet de converser avec l’auteur au sujet des créatures qu’il a consignées — par recherche de mots-clés, sans trop s’écarter du sujet."
  ],
  ru: [
    "«Хай цо» — так в древнем Китае собирательно называли всё многообразие морских продуктов и существ. В «Дани Юя» из «Книги документов» сказано: «Данью были соль и тонкое пеньковое полотно; море дарило вещи в изобилии». Слово «цо» означало здесь переплетение и многообразие. Исследования показывают, что ещё до Западной Хань предки китайцев уже называли этим словом всё разнообразие даров моря.",
    "В императорском Китае были живописцы, прославленные преданностью одному сюжету: сливе, орхидее, бамбуку, хризантеме или сосне. Но тех, кто посвятил жизнь изображению морских существ и достиг в этом больших успехов, в истории живописи почти нет. В «Хронологической таблице живописцев и каллиграфов Сун, Юань, Мин и Цин», составленной Го Вэйцюем, сохранилась лишь краткая запись: «Не Хуан, второе имя Цуньань, в тридцать седьмой год правления Канси создал четыре альбома „Хай цо ту“». Его труд — одно из самых подробных и полных изображений морской жизни в классической китайской живописи.",
    "О жизни Не Хуана сохранилось очень мало сведений, а дошедшие источники крайне скудны. О личных обстоятельствах живописца можно наметить лишь самый общий контур:",
    "Не Хуан, второе имя Цуньань, родом из Цяньтана (ныне Ханчжоу, провинция Чжэцзян); годы рождения и смерти неизвестны. Чтобы ближе рассматривать больше морских существ, около шестого года правления Канси (1667) он переехал в район нынешнего Вэньчжоу в Чжэцзяне. В двадцать шестой год правления Канси (1687) он завершил «Трактат о крабах в тридцати видах», продолжив и усовершенствовав «Двенадцать видов крабов» Люй Юаня эпохи Тан.",
    "В поздние годы, после 1687-го, Не Хуан много странствовал. Как сказано в его предисловии к морскому альбому: «Живя в Хуайяне, я искал морских существ в Хэбэе и Тяньцзине — их было гораздо меньше, чем в Чжэцзяне, ибо вода там холодна. Странствуя по Юньнани, Гуйчжоу, Цзин и Юй, а затем прожив почти шесть лет в Фуцзяни, я видел существ всё более диковинных и многочисленных, ибо вода там тепла». В этот период он составил и написал четыре классических альбома «Хай цо ту».",
    "«Хай цо ту» Не Хуана первоначально состоял из четырёх альбомов на бумаге; листы размером 31,5 на 67,3 сантиметра, раскрашенные изображения на 155 разворотах. В нём описано 371 морское существо, каждое с «шо» — пояснением — и «цзань» — кратким панегириком, сочинённым Не Хуаном. Первые три альбома ныне хранятся в Музее Гугун в Пекине. Четвёртый, некогда находившийся в Музее Гугун в Тайбэе, к сожалению, отделился от собрания.",
    "Композиции, напоминающие натурные препараты, представляют 371 морское существо и занимают особое место в китайской традиции живописи цветов и птиц. Летом 2011 года Ван Цзуван, руководитель группы проверки видов Музея Гугун, и редколлегия раздела животных «Чжунхуа дадянь» завершили исследование современных названий, классификации и латинских научных имён определимых существ первых трёх альбомов. Эта работа к высокому историческому и художественному значению памятника добавила строгую научную ценность и представила её любителям гуманитарных знаний и естественной истории.",
    "Настоящий сайт опирается на издание «Каталога морских существ, собранных при дворе Цин» (Музей Гугун, 2014) и открыт всем, кто интересуется «Хай цо ту» и классической китайской натурфилософией (интерфейс доступен на китайском, английском, немецком, японском, французском и русском языках). Следуя общей структуре альбома, созданы три галереи: костные рыбы; хрящевые рыбы и моллюски; прочие морские животные. Из 371 вида рукописи отобраны 94 репрезентативных, таксономически неповторяющихся и в большинстве своём научно определимых. В каждой галерее посетитель сопоставляет тонкие рисунки Не Хуана и оригинальные описания с современной классификацией и фотографиями, ареалом в морях у Китая, охранным статусом и трёхмерной реконструкцией. Ознакомившись с основными сведениями о видах, посетитель может в разделе «Рыбалка» испытать удовольствие от ловли. Наконец, в зале «Беседа с Не Хуаном» можно побеседовать с автором о запечатлённых им существах — по ключевым словам и, желательно, не слишком уклоняясь от темы."
  ]
};

const INTRO_FIGURES = [
  {
    after: 3,
    src: "figure-niehuang-1.jpg",
    alt: {
      zh: "聂璜在滩涂观察并描绘螃蟹",
      en: "Nie Huang observing and painting a crab on the tidal flat",
      de: "Nie Huang beobachtet und zeichnet einen Krebs im Watt",
      ja: "干潟で蟹を観察し描く聶璜",
      fr: "Nie Huang observant et dessinant un crabe sur l’estran",
      ru: "Не Хуан наблюдает и рисует краба на осушке"
    }
  },
  {
    after: 4,
    src: "figure-niehuang-2.jpg",
    alt: {
      zh: "聂璜在船上描绘海豚",
      en: "Nie Huang sketching dolphins from the deck of a boat",
      de: "Nie Huang skizziert Delphine vom Boot aus",
      ja: "船上でイルカを描く聶璜",
      fr: "Nie Huang croquant des dauphins depuis un bateau",
      ru: "Не Хуан зарисовывает дельфинов с лодки"
    }
  },
  {
    after: 5,
    src: "figure-book.png",
    alt: {
      zh: "《海错图》第一册书影",
      en: "The cover of the first album of the Hai Cuo Tu",
      de: "Der Einband des ersten Albums des Hai Cuo Tu",
      ja: "『海錯図』第一冊の表紙",
      fr: "La couverture du premier album du Hai Cuo Tu",
      ru: "Обложка первого альбома «Хай цо ту»"
    }
  }
];

const state = { lang: "zh", page: "intro", detailId: null, hasUserMessages: false };
const species = Array.isArray(window.SPECIES_DATA) ? window.SPECIES_DATA : [];
const assets = window.ASSET_MANIFEST || {};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = (key) => (UI[state.lang] && UI[state.lang][key]) || UI.zh[key] || key;

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function assetFor(id, type) {
  const filename = assets[id] && assets[id][type];
  if (!filename) return "";
  // 画页图片有重绘（鲳鱼/马鲛补尾），加版本号避免浏览器沿用旧缓存
  const version = type === "p" ? "?v=3" : "";
  return encodeURI(filename) + version;
}

function localizedModernName(item) {
  if (!item.modern) return t("unverified");
  const field = { en: "english", de: "german", ja: "japanese", fr: "french", ru: "russian" }[state.lang];
  const raw = (field && item[field]) || (state.lang === "zh" ? item.modern : item.english || item.modern);
  const latinRaw = (item.latin || "").trim();
  const latin = latinRaw.replace(/\.$/, "");
  let name = raw;
  if (latin) {
    const lower = name.toLocaleLowerCase();
    const latinLower = latin.toLocaleLowerCase();
    let stripped = null;
    if (lower.endsWith(`(${latinLower})`)) {
      stripped = name.slice(0, name.length - latin.length - 2);
    } else if (lower.endsWith(`(${latinRaw.toLocaleLowerCase()})`)) {
      stripped = name.slice(0, name.length - latinRaw.length - 2);
    } else if (lower.startsWith(`${latinLower}.`)) {
      stripped = name.slice(latinRaw.length);
    } else if (lower.startsWith(latinLower)) {
      stripped = name.slice(latin.length);
    }
    if (stripped !== null) {
      const cleaned = stripped.trim().replace(/^[（(]\s*/, "").replace(/\s*[)）]$/, "").trim();
      if (cleaned) name = cleaned;
    }
  }
  return name;
}

// 原文缺英文（及其他外文）名称的物种，按古名读音作拼音转写
const PINYIN_NAMES = {
  12: "Huasai Yu", 17: "Qiu Yu", 26: "Huan Yu", 27: "Dingjia Yu", 28: "Caomeng Yu",
  50: "Chihu Yu", 51: "Shenlong", 84: "Juhan", 85: "Haizhizhu", 87: "Haidai", 88: "Qilin Gui"
};

function ancientDisplayName(item) {
  const ancient = String(item.ancient || "").trim();
  if (state.lang === "zh") return ancient || t("unverified");
  const field = { en: "english", de: "german", ja: "japanese", fr: "french", ru: "russian" }[state.lang] || "english";
  const raw = String(item[field] || "").trim();
  if (raw && raw !== "——") {
    // 俄语等外文词条常写作“学名（当地俗名）”，此处优先取当地俗名
    const paren = raw.match(/[（(]([^）)]+)[)）]\s*$/);
    if (paren) {
      const native = /[\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF]/.test(paren[1]);
      const outerNative = /[\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF]/.test(raw.slice(0, paren.index));
      if (native && !outerNative) return paren[1].trim();
    }
    return raw.replace(/\s*[（(][^）)]*[)）]\s*$/, "").trim() || raw;
  }
  return PINYIN_NAMES[item.id] || ancient;
}

function localizedDescription(item) {
  const field = { en: "englishDescription", de: "germanDescription", ja: "japaneseDescription", fr: "frenchDescription", ru: "russianDescription" }[state.lang];
  const text = field ? item[field] : "";
  if (text) return text;
  return state.lang === "zh" ? item.modernChinese : item.englishDescription || item.modernChinese;
}

function applyTranslations() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
  document.title = `${t("siteTitle")} · ${t("siteSubtitle")}`;
  $$('[data-i18n]').forEach((element) => {
    const value = t(element.dataset.i18n);
    if (["heroMotto", "quote"].includes(element.dataset.i18n)) element.innerHTML = value;
    else element.textContent = value;
  });
  $$('[data-i18n-placeholder]').forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  $$('[data-i18n-aria]').forEach((element) => { element.setAttribute("aria-label", t(element.dataset.i18nAria)); });
  $$('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === state.lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setLanguage(language) {
  if (!UI[language]) return;
  state.lang = language;
  try { localStorage.setItem("hct-language", language); } catch (_) { /* Local storage can be disabled. */ }
  applyTranslations();
  renderIntro();
  renderAllRails();
  if (state.detailId !== null) renderDetail(state.detailId);
  if ($("#catalog-panel").classList.contains("is-open")) renderCatalog();
  renderQuickQuestions();
  if (!state.hasUserMessages) resetChat();
}

/* 前言分布图：按各物种所载海域取中心点，同簇物种排成小方阵后再松弛避让，红点编号对应馆藏序号 */
const ATLAS_CELL = 40;

function atlasPoints() {
  const groups = new Map();
  species.forEach((item) => {
    const regions = (item.habitats || []).map((key) => REGIONS[key]).filter((region) => region && Number.isFinite(region.x));
    if (!regions.length) return;
    const cx = regions.reduce((sum, region) => sum + region.x, 0) / regions.length;
    const cy = regions.reduce((sum, region) => sum + region.y, 0) / regions.length;
    const key = `${Math.round(cx / 3)}:${Math.round(cy / 3)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ id: item.id, cx, cy });
  });
  const points = [];
  groups.forEach((list) => {
    const cols = Math.ceil(Math.sqrt(list.length));
    const rows = Math.ceil(list.length / cols);
    list.forEach((entry, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      points.push({
        id: entry.id,
        x: (entry.cx / 100) * 1904 + (col - (cols - 1) / 2) * ATLAS_CELL,
        y: (entry.cy / 100) * 1242 + (row - (rows - 1) / 2) * ATLAS_CELL
      });
    });
  });
  for (let pass = 0; pass < 14; pass++) {
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[j].x - points[i].x;
        const dy = points[j].y - points[i].y;
        const distance = Math.hypot(dx, dy) || 0.01;
        if (distance < ATLAS_CELL) {
          const push = (ATLAS_CELL - distance) / 2;
          const ux = dx / distance;
          const uy = dy / distance;
          points[i].x -= ux * push;
          points[i].y -= uy * push;
          points[j].x += ux * push;
          points[j].y += uy * push;
        }
      }
    }
  }
  points.forEach((point) => {
    point.x = Math.max(40, Math.min(1904 - 40, point.x));
    point.y = Math.max(40, Math.min(1242 - 40, point.y));
  });
  return points.sort((left, right) => left.y - right.y);
}

function renderAtlas() {
  const overlay = $("#atlas-overlay");
  if (!overlay) return;
  overlay.innerHTML = atlasPoints().map((point) => {
    const item = species.find((entry) => entry.id === point.id);
    const label = item ? `NO. ${String(point.id - 1).padStart(3, "0")} · ${ancientDisplayName(item)}` : "";
    const left = (point.x / 1904) * 100;
    const top = (point.y / 1242) * 100;
    return `<button class="atlas-dot" type="button" data-species="${point.id}" style="left:${left.toFixed(2)}%;top:${top.toFixed(2)}%" title="${escapeHTML(label)}" aria-label="${escapeHTML(label)}"><span>${point.id - 1}</span></button>`;
  }).join("");
}

function renderIntro() {
  const container = $("#intro-copy");
  const blocks = [];
  INTRO[state.lang].forEach((paragraph, index) => {
    const element = document.createElement("p");
    element.textContent = paragraph;
    blocks.push(element);
    INTRO_FIGURES.filter((figure) => figure.after === index).forEach((figure) => {
      const wrapper = document.createElement("figure");
      wrapper.className = "preface-figure";
      const image = document.createElement("img");
      image.src = encodeURI(figure.src);
      image.alt = figure.alt[state.lang] || figure.alt.zh;
      image.loading = "lazy";
      wrapper.append(image);
      blocks.push(wrapper);
    });
  });
  container.replaceChildren(...blocks);
  renderAtlas();
  $("#species-total").textContent = species.length || "94";
}

function hallItems(hall) {
  const range = HALLS[hall];
  return species.filter((item) => item.id >= range.start && item.id <= range.end);
}

function matchesSearch(item, query) {
  const haystack = [item.ancient, item.alias, item.modern, item.english, item.german, item.japanese, item.french, item.russian, item.latin, item.id].join(" ").toLocaleLowerCase();
  return haystack.includes(query.trim().toLocaleLowerCase());
}

function renderRail(hall) {
  const rail = $(`#${hall}-rail`);
  const query = $(`#${hall}-search`).value;
  const items = hallItems(hall).filter((item) => matchesSearch(item, query));
  rail.innerHTML = items.map((item) => {
    const painting = assetFor(item.id, "p");
    const hasPortrait = Boolean(assetFor(item.id, "r"));
    return `<button class="specimen-card" type="button" data-species="${item.id}" aria-label="${escapeHTML(`${t("viewRecord")}: ${ancientDisplayName(item)}`)}">
      <span class="card-image">
        <img src="${escapeHTML(painting)}" alt="${escapeHTML(`${ancientDisplayName(item)} · ${t("painting")}`)}" loading="lazy">
        <span class="card-plate"><b>NO. ${String(item.id - 1).padStart(3, "0")}</b><strong>${escapeHTML(ancientDisplayName(item))}</strong></span>
        ${hasPortrait ? "" : `<span class="card-unverified" title="${escapeHTML(t("unverified"))}"></span>`}
      </span>
      <span class="card-caption">
        <span><strong>${escapeHTML(localizedModernName(item))}</strong><small>${escapeHTML(item.latin || "")}</small></span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>
      </span>
    </button>`;
  }).join("");
  $(`#${hall}-empty`).hidden = items.length > 0;
  $(`#${hall}-count`).textContent = hallItems(hall).length;
}

function renderAllRails() {
  Object.keys(HALLS).forEach(renderRail);
}

function taxonomyItem(label, value, extraClass = "") {
  return `<div class="taxonomy-item"><dt>${escapeHTML(label)}</dt><dd class="${extraClass}">${escapeHTML(value || "—")}</dd></div>`;
}

function iucnBadge(item) {
  const code = String(item.iucn || "").toUpperCase();
  const label = IUCN_LABEL[state.lang]?.[code] || IUCN_LABEL.zh[code];
  if (!code || !label) {
    return `<span class="iucn-badge iucn-ne" title="${escapeHTML(t("iucnUnknownHint"))}"><i>${escapeHTML(t("iucnUnknown"))}</i></span>`;
  }
  return `<span class="iucn-badge iucn-${code.toLowerCase()}" title="${escapeHTML(`${t("iucnTitle")} · ${t("iucnSource")}`)}"><b>${code}</b><i>${escapeHTML(label)}</i></span>`;
}

function projectPoint(region) {
  return { x: (region.x / 100) * 1904, y: (region.y / 100) * 1242 };
}

function regionName(region) {
  return region[state.lang] || region.zh;
}

function mapMarkup(item) {
  const regions = (item.habitats || []).map((key) => ({ key, ...REGIONS[key] })).filter((region) => Number.isFinite(region.x));
  const circles = regions.map((region) => {
    const point = projectPoint(region);
    return `<g><circle class="map-halo" cx="${point.x.toFixed(0)}" cy="${point.y.toFixed(0)}" r="62"></circle><circle class="map-dot" cx="${point.x.toFixed(0)}" cy="${point.y.toFixed(0)}" r="40"><title>${escapeHTML(regionName(region))}</title></circle></g>`;
  }).join("");
  const chips = regions.map((region) => `<li>${escapeHTML(regionName(region))}</li>`).join("");
  const note = RANGE_NOTES[item.id]?.[state.lang] || RANGE_NOTES[item.id]?.zh || "";
  return `
    <div class="map-frame">
      <img class="map-base" src="${encodeURI("中国及周边国家海岸线地图.png")}" alt="${escapeHTML(t("distributionTitle"))}" loading="lazy">
      ${regions.length ? `<svg class="map-overlay" viewBox="0 0 1904 1242" aria-hidden="true">${circles}</svg>` : `<div class="map-unverified"><strong>${escapeHTML(t("distUnverified"))}</strong><span>${escapeHTML(t("distUnverifiedHint"))}</span></div>`}
    </div>
    ${chips ? `<ul class="map-legend" aria-label="${escapeHTML(t("distributionTitle"))}">${chips}</ul>` : ""}
    ${note ? `<p class="map-note">${escapeHTML(note)}</p>` : ""}
    <p class="block-source">${escapeHTML(t("distNote"))} · ${escapeHTML(t("distributionSource"))}</p>`;
}

function modelMarkup(item) {
  const video = assetFor(item.id, "v");
  if (!video) {
    const known = Boolean(item.modern);
    return `<div class="unverified-panel model-missing"><div><strong>${escapeHTML(known ? t("noModelKnown") : t("noModel"))}</strong><span>${escapeHTML(t("noModelHint"))}</span></div></div>`;
  }
  return `<figure class="model-figure"><video src="${escapeHTML(video)}" controls muted loop playsinline autoplay preload="metadata"></video><figcaption><span>${escapeHTML(t("modelNote"))}</span><span>${escapeHTML(t("modelSource"))}</span></figcaption></figure>`;
}

const visitedSpecies = new Set();

function isWeakName(value) {
  const text = String(value || "").trim();
  if (!text) return true;
  if (/^[—–\-·\s]+$/.test(text)) return true;
  return Object.keys(UI).some((lang) => text === UI[lang].unverified);
}

function catalogLabel(item) {
  const name = localizedModernName(item);
  if (!isWeakName(name)) return name;
  // 外文缺名时改用学名，再退回古名（外文界面取拼音转写），不留空白
  const latin = String(item.latin || "").trim().replace(/\s+(sp|spp|cf|aff)\.?$/i, "");
  if (state.lang !== "zh" && latin) return latin;
  return ancientDisplayName(item) || latin || t("unverified");
}

function renderCatalog() {
  const list = $("#catalog-list");
  if (!list) return;
  list.innerHTML = species.map((item) => {
    const seen = visitedSpecies.has(item.id);
    return `<li><button class="catalog-item${seen ? " is-visited" : ""}" type="button" data-species="${item.id}">
      <span class="catalog-no">NO. ${String(item.id - 1).padStart(3, "0")}</span>
      <span class="catalog-name">${escapeHTML(ancientDisplayName(item))}</span>
      <span class="catalog-latin">${escapeHTML(item.latin || "—")}</span>
      <span class="catalog-check" aria-hidden="true">${seen ? "✓" : ""}</span>
      <span class="sr-only">${escapeHTML(seen ? t("catalogVisited") : "")}</span>
    </button></li>`;
  }).join("");
}

function setCatalog(open) {
  const panel = $("#catalog-panel");
  const backdrop = $("#catalog-backdrop");
  const toggle = $("#catalog-toggle");
  if (!panel || !backdrop || !toggle) return;
  if (open) renderCatalog();
  panel.classList.toggle("is-open", open);
  backdrop.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

function quizOptionLabel(option) {
  if (option.k === "ext") return state.lang === "zh" ? option.zh : option.la;
  const item = species.find((entry) => entry.id === option.v);
  return item ? catalogLabel(item) : "";
}

function quizWikiQuery(option) {
  if (option.k === "ext") return state.lang === "zh" ? option.zh : option.la;
  const item = species.find((entry) => entry.id === option.v) || {};
  if (state.lang === "zh") return catalogLabel(item) || item.ancient || "";
  return (item.latin || item.english || catalogLabel(item) || item.ancient || "").replace(/\s+(sp|spp|cf|aff)\.?$/i, "");
}

function quizWikiURL(option) {
  const query = quizWikiQuery(option);
  return `https://${state.lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}`;
}

function quizAnswerLabel(data) {
  return quizOptionLabel(data.options[data.answer]);
}

function quizLinksMarkup(data) {
  return data.options.map((option, index) => `<li><i>${"ABCD"[index]}</i><span>${escapeHTML(quizOptionLabel(option))}</span><a href="${escapeHTML(quizWikiURL(option))}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("quizWiki"))} ↗</a></li>`).join("");
}

function quizMarkup(item) {
  const data = window.KIN_DATA && window.KIN_DATA[item.id];
  if (!data) return "";
  const name = catalogLabel(item);
  const options = data.options.map((option, index) => {
    return `<button class="quiz-option" type="button" data-quiz-option="${index}"><i>${"ABCD"[index]}</i><span>${escapeHTML(quizOptionLabel(option))}</span></button>`;
  }).join("");
  return `<section class="detail-block quiz-block" data-quiz="${item.id}">
      <h3 class="block-title"><span>问</span>${escapeHTML(t("quizEyebrow"))}<small>${escapeHTML(t("quizSource"))}</small></h3>
      <p class="quiz-question">${escapeHTML(t("quizQuestion").replace("{name}", name))}</p>
      <div class="quiz-options">${options}</div>
      <p class="quiz-result" role="status" aria-live="polite"></p>
      <ul class="quiz-links" hidden></ul>
    </section>`;
}

function answerQuiz(button) {
  const block = button.closest(".quiz-block");
  if (!block || block.dataset.answered === "true") return;
  const data = window.KIN_DATA && window.KIN_DATA[Number(block.dataset.quiz)];
  if (!data) return;
  const chosen = Number(button.dataset.quizOption);
  const correct = chosen === data.answer;
  block.dataset.answered = "true";
  block.classList.add(correct ? "is-correct" : "is-wrong");
  block.querySelectorAll(".quiz-option").forEach((option) => {
    const index = Number(option.dataset.quizOption);
    option.disabled = true;
    if (index === data.answer) option.classList.add("is-answer");
    else if (index === chosen) option.classList.add("is-chosen");
  });
  const result = block.querySelector(".quiz-result");
  if (result) {
    const answer = t("quizAnswer").replace("{name}", quizAnswerLabel(data));
    result.textContent = correct ? `${t("quizCorrect")} · ${answer}` : `${t("quizWrong")} · ${answer}`;
  }
  const links = block.querySelector(".quiz-links");
  if (links) {
    links.innerHTML = quizLinksMarkup(data);
    links.hidden = false;
  }
}

function renderDetail(id) {
  const item = species.find((entry) => entry.id === Number(id));
  if (!item) return;
  state.detailId = item.id;
  const painting = assetFor(item.id, "p");
  const portrait = assetFor(item.id, "r");
  const originalImage = assetFor(item.id, "text");
  const catalogNumber = String(item.id - 1).padStart(3, "0");
  const externalQuery = (item.modern ? localizedModernName(item) : "") || item.modern || item.english || item.ancient;
  const externalURL = `https://${state.lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(externalQuery)}`;
  const portraitContent = portrait
    ? `<img src="${escapeHTML(portrait)}" alt="${escapeHTML(`${localizedModernName(item)} · ${t("realPhoto")}`)}">`
    : `<div class="unverified-panel"><div><strong>${escapeHTML(t("unavailable"))}</strong><span>${escapeHTML(t("unavailableHint"))}</span></div></div>`;
  $("#species-detail").innerHTML = `
    <header class="detail-heading">
      <p class="eyebrow">${escapeHTML(t("collectionRecord"))} · NO. ${String(item.id - 1).padStart(3, "0")}</p>
      <div class="detail-name-row">
        <h2 id="detail-title">${escapeHTML(item.ancient)}</h2>
        ${iucnBadge(item)}
      </div>
      <p class="detail-modern-name">${escapeHTML(localizedModernName(item))}${item.alias ? ` · ${escapeHTML(item.alias)}` : ""}</p>
      <p class="detail-latin">${escapeHTML(item.latin || "—")}</p>
      <span class="detail-seal" aria-hidden="true">海错</span>
    </header>
    <dl class="taxonomy-grid">
      ${taxonomyItem(t("historicalName"), item.ancient)}
      ${taxonomyItem(t("alias"), item.alias)}
      ${taxonomyItem(t("modernName"), localizedModernName(item))}
      ${taxonomyItem(t("englishName"), item.english)}
      ${taxonomyItem(t("latinName"), item.latin, "latin")}
    </dl>
    <div class="detail-media-grid">
      <figure class="media-figure">
        <div class="media-frame"><img src="${escapeHTML(painting)}" alt="${escapeHTML(`${item.ancient} · ${t("painting")}`)}"></div>
        <figcaption><strong>${escapeHTML(item.ancient)}</strong><span>NO. ${catalogNumber} · ${escapeHTML(t("painting"))}</span></figcaption>
      </figure>
      <figure class="media-figure real">
        <div class="media-frame">${portraitContent}</div>
        <figcaption><strong>${escapeHTML(localizedModernName(item))}</strong><span>NO. ${catalogNumber} · ${escapeHTML(t("realPhoto"))}</span></figcaption>
      </figure>
    </div>
    <section class="detail-block">
      <h3 class="block-title"><span>型</span>${escapeHTML(t("modelTitle"))}<small>${escapeHTML(t("modelSource"))}</small></h3>
      ${modelMarkup(item)}
    </section>
    <section class="detail-block">
      <h3 class="block-title"><span>域</span>${escapeHTML(t("distributionTitle"))}<small>${escapeHTML(t("distributionSource"))}</small></h3>
      ${mapMarkup(item)}
    </section>
    <div class="detail-text-grid">
      <section class="text-section">
        <h3><span>${escapeHTML(t("originalNumber"))}</span>${escapeHTML(t("originalDescription"))}</h3>
        <p class="original-text">${escapeHTML(item.original)}</p>
        <details class="source-facsimile"><summary>${escapeHTML(t("facsimile"))}</summary><img src="${escapeHTML(originalImage)}" alt="${escapeHTML(t("facsimile"))}" loading="lazy"></details>
      </section>
      <section class="text-section">
        <h3><span>${escapeHTML(t("translationNumber"))}</span>${escapeHTML(t("translation"))}</h3>
        <p class="translated-text">${escapeHTML(localizedDescription(item))}</p>
        <a class="detail-open-source" href="${escapeHTML(externalURL)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("openExternal"))} ↗</a>
      </section>
    </div>
    ${item.notes ? `<aside class="detail-note"><strong>${escapeHTML(t("archiveNote"))}</strong><br>${escapeHTML(item.notes)}</aside>` : ""}
    ${quizMarkup(item)}`;
  $("#species-dialog").scrollTop = 0;
}

function hallOf(id) {
  return Object.keys(HALLS).find((hall) => id >= HALLS[hall].start && id <= HALLS[hall].end) || "bony";
}

/* 生物小窗就地展开：详情面板插到所属展厅卡片条正下方，不再弹出模态窗口 */
function openSpecies(id, trigger) {
  const item = species.find((entry) => entry.id === Number(id));
  if (!item) return;
  const dialog = $("#species-dialog");
  const fromCard = trigger && trigger.classList.contains("specimen-card");
  if (state.page === "fish") {
    // 垂钓主页面保持不动：馆藏小窗在垂钓页仍按原样以浮窗打开
    if (dialog.open) dialog.close();
    dialog.classList.remove("is-inline");
    if (dialog.parentElement !== document.body) document.body.appendChild(dialog);
    visitedSpecies.add(item.id);
    renderDetail(item.id);
    if (!dialog.open) dialog.showModal();
    document.body.classList.add("dialog-open");
    return;
  }
  if (dialog.open && state.detailId === item.id && fromCard) {
    closeSpecies();
    return;
  }
  visitedSpecies.add(item.id);
  if ($("#catalog-panel")?.classList.contains("is-open")) {
    renderCatalog();
    setCatalog(false);
  }
  const hall = hallOf(item.id);
  if (state.page !== hall) showPage(hall);
  renderDetail(item.id);
  const rail = $(`#${hall}-rail`);
  if (rail) rail.insertAdjacentElement("afterend", dialog);
  dialog.classList.add("is-inline");
  if (!dialog.open) dialog.show();
  document.body.classList.remove("dialog-open");
  $$(".specimen-card.is-active").forEach((card) => card.classList.remove("is-active"));
  const card = fromCard && trigger.closest(`#${hall}-rail`)
    ? trigger
    : $(`#${hall}-rail .specimen-card[data-species="${item.id}"]`);
  if (card) card.classList.add("is-active");
  // 长详情底部也放一个收起入口，避免必须滚回顶部
  let foot = dialog.querySelector(".inline-collapse");
  if (!foot) {
    foot = document.createElement("div");
    foot.className = "inline-collapse";
    foot.innerHTML = `<button class="detail-back" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-5 5 5-5 5 5"/></svg><span data-i18n="backToHall">返回展厅</span></button>`;
    foot.addEventListener("click", closeSpecies);
    dialog.appendChild(foot);
    applyTranslations();
  }
  // 让卡片条留在视口内，详情紧跟着在它下方展开，而不是整页跳走
  const anchor = rail || dialog;
  const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) || 78;
  const top = Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - headerH - 10);
  window.scrollTo({ top, behavior: "smooth" });
}

function closeSpecies() {
  const dialog = $("#species-dialog");
  $$(".specimen-card.is-active").forEach((card) => card.classList.remove("is-active"));
  if (dialog.open) dialog.close();
  dialog.classList.remove("is-inline");
  document.body.classList.remove("dialog-open");
  document.body.appendChild(dialog);
  state.detailId = null;
}

function showPage(page, updateHash = true) {
  if (!["intro", ...Object.keys(HALLS), "fish", "chat"].includes(page)) page = "intro";
  if ($("#species-dialog")?.open) closeSpecies();
  state.page = page;
  document.body.dataset.page = page;
  $$('[data-page-panel]').forEach((panel) => {
    const active = panel.dataset.pagePanel === page;
    panel.classList.toggle("is-active", active);
    panel.hidden = !active;
  });
  $$('.nav-item').forEach((item) => {
    const active = item.dataset.page === page;
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  $("#main-nav").classList.remove("is-open");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
  if (updateHash && location.hash !== `#/${page}`) history.pushState(null, "", `#/${page}`);
  window.scrollTo({ top: 0, behavior: "instant" });
  if (page === "chat" && !$("#messages").children.length) resetChat();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 3500);
}

function resetChat() {
  state.hasUserMessages = false;
  $("#messages").replaceChildren();
  addMessage("assistant", t("greeting"));
}

function renderQuickQuestions() {
  $("#quick-questions").innerHTML = t("quickQuestions").map((question) => `<button type="button" data-question="${escapeHTML(question)}">${escapeHTML(question)}</button>`).join("");
}

function safeExternalURL(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.href : "#";
  } catch (_) { return "#"; }
}

/* 聊天头像：用户可上传本地图片，压缩为 160px 方图后存本地，失败则静默退回默认头像 */
const AVATAR_KEY = "hct-user-avatar";
let userAvatar = "";
try { userAvatar = localStorage.getItem(AVATAR_KEY) || ""; } catch (_) { userAvatar = ""; }

function userAvatarMarkup() {
  if (userAvatar) return `<span class="message-avatar user-avatar has-photo"><img src="${escapeHTML(userAvatar)}" alt=""></span>`;
  return `<span class="message-avatar user-avatar" aria-hidden="true">${["zh", "ja"].includes(state.lang) ? "客" : "·"}</span>`;
}

function applyUserAvatar() {
  $$(".message-avatar.user-avatar").forEach((node) => {
    if (userAvatar) {
      node.classList.add("has-photo");
      node.innerHTML = `<img src="${escapeHTML(userAvatar)}" alt="">`;
    } else {
      node.classList.remove("has-photo");
      node.textContent = ["zh", "ja"].includes(state.lang) ? "客" : "·";
    }
  });
}

function storeUserAvatar(dataURL) {
  userAvatar = dataURL || "";
  try {
    if (userAvatar) localStorage.setItem(AVATAR_KEY, userAvatar);
    else localStorage.removeItem(AVATAR_KEY);
  } catch (_) { /* 本地存储不可用时仅本次会话有效 */ }
  applyUserAvatar();
}

function handleAvatarFile(file) {
  if (!file || !file.type || file.type.indexOf("image/") !== 0) return;
  const reader = new FileReader();
  reader.onload = () => {
    const raw = String(reader.result || "");
    if (!raw) return;
    const image = new Image();
    image.onload = () => {
      try {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("canvas");
        const scale = Math.max(size / image.width, size / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        context.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
        storeUserAvatar(canvas.toDataURL("image/jpeg", 0.82));
      } catch (_) {
        storeUserAvatar(raw.length < 400000 ? raw : "");
      }
    };
    image.onerror = () => storeUserAvatar(raw.length < 400000 ? raw : "");
    image.src = raw;
  };
  reader.onerror = () => {};
  reader.readAsDataURL(file);
}

function addMessage(role, text, sources = [], speciesId = null) {
  const article = document.createElement("article");
  article.className = `message ${role}`;
  const avatar = role === "assistant"
    ? '<span class="message-avatar"><img src="聂璜.jpg" alt=""></span>'
    : userAvatarMarkup();
  const links = sources.map((source) => `<a href="${escapeHTML(safeExternalURL(source.url))}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} ↗</a>`).join("");
  article.innerHTML = `${avatar}<div class="message-body"><p class="message-meta">${escapeHTML(role === "assistant" ? t("scholarName") : t("you"))}</p><p class="message-text">${escapeHTML(text)}</p>${speciesId ? `<button class="message-specimen" type="button" data-species="${speciesId}">${escapeHTML(t("openSpecimen"))} →</button>` : ""}${links ? `<div class="message-sources" aria-label="${escapeHTML(t("source"))}">${links}</div>` : ""}</div>`;
  $("#messages").append(article);
  $("#messages").scrollTop = $("#messages").scrollHeight;
  return article;
}

function addTypingIndicator() {
  const article = document.createElement("article");
  article.className = "message assistant typing-message";
  article.innerHTML = `<span class="message-avatar"><img src="聂璜.jpg" alt=""></span><div class="message-body"><p class="message-meta">${escapeHTML(t("thinking"))}</p><p class="message-text"><span class="typing"><i></i><i></i><i></i></span></p></div>`;
  $("#messages").append(article);
  $("#messages").scrollTop = $("#messages").scrollHeight;
  return article;
}

function excerpt(text, length = 360) {
  const normalized = String(text || "").replace(/\s+/g, " ").trim();
  return normalized.length > length ? `${normalized.slice(0, length)}…` : normalized;
}

function findMentionedSpecies(query) {
  const normalized = query.toLocaleLowerCase().replace(/[魚貝鯨鮫蝦龜鰻鯛鮑鯉鯽鱈鮭鱒魷蠔鱉鼈鱷蠣蜆鯧鰣鱸]/g, (ch) => TRAD_TO_SIMP[ch] || ch);
  let best = null;
  let bestLength = 0;
  species.forEach((item) => {
    const names = [item.ancient, item.alias, item.modern, item.english, item.german, item.japanese, item.french, item.russian, ...(EXTRA_NAMES[item.id] || [])];
    names.forEach((name) => {
      String(name || "").split(/[、，,;；/（）()]/).forEach((part) => {
        const candidate = part.trim().toLocaleLowerCase();
        if (!candidate || candidate.length > 24) return;
        if (candidate.length === 1 && !["鼋", "鲎"].includes(candidate)) return;
        if (candidate.length > bestLength && normalized.includes(candidate)) {
          best = item;
          bestLength = candidate.length;
        }
      });
    });
  });
  return best;
}


/* 具体海洋生物名（不含“海/海洋/鱼”这类泛词）：命中即至少给一条维基介绍 */
const CREATURE_TERMS = [
  // 中文（含常用繁体）
  "鲸", "鯨", "鲸鲨", "鯨鯊", "虎鲸", "虎鯨", "座头鲸", "座頭鯨", "抹香鲸", "抹香鯨", "蓝鲸", "藍鯨",
  "长须鲸", "長鬚鯨", "灰鲸", "灰鯨", "露脊鲸", "露脊鯨", "一角鲸", "一角鯨", "白鲸", "白鯨",
  "鲨", "鮫", "大白鲨", "姥鲨", "海豚", "鼠海豚", "江豚", "白鱀豚", "儒艮", "海牛", "海豹", "海狮", "海象",
  "海獭", "海狗", "海龟", "海龜", "玳瑁", "棱皮龟", "棱皮龜", "章鱼", "章魚", "乌贼", "烏賊", "鱿鱼", "魷魚",
  "墨鱼", "水母", "珊瑚", "海葵", "海星", "海胆", "海膽", "海参", "海參", "鲍鱼", "鮑魚", "扇贝", "扇貝",
  "牡蛎", "牡蠣", "蛤蜊", "贻贝", "海螺", "贝壳", "貝殼", "砗磲", "寄居蟹", "龙虾", "龍蝦", "蟹", "虾", "蝦",
  "藤壶", "藤壺", "鲎", "鱟", "海鞘", "海绵", "海綿", "鲟", "鱘", "鲑", "鮭", "鳟", "鱒", "鳕", "鱈",
  "鳗", "鰻", "鳝", "鱔", "鲈", "鱸", "鲷", "鯛", "鲳", "鯧", "带鱼", "帶魚", "黄鱼", "黃魚", "鲱", "鯡",
  "鲭", "鯖", "沙丁鱼", "沙丁魚", "秋刀鱼", "秋刀魚", "金枪鱼", "鮪", "鲔", "三文鱼", "石斑", "旗鱼", "旗魚",
  "剑鱼", "劍魚", "河豚", "河鲀", "鲀", "比目鱼", "鲽", "鰈", "鲆", "鮃", "鳎", "鰨", "海马", "海馬",
  "海龙", "海龍", "鳐", "鰩", "魟", "鲼", "蝠鲼", "蝠鱝", "鲣", "鰹", "鲅", "鮁", "鲂", "魴", "鳜", "鱖",
  "泥鳅", "泥鰍", "鲤鱼", "鯉魚", "鲫鱼", "鯽魚", "草鱼", "草魚", "鲢鱼", "鰱魚", "鳙鱼", "鱅魚",
  "企鹅", "企鵝", "海鸥", "海鷗", "鹈鹕", "鵜鶘", "信天翁", "鸬鹚", "鸕鶿", "海雀", "海藻", "海带", "海帶",
  "紫菜", "石莼", "浒苔", "滸苔",
  // English
  "whale", "dolphin", "porpoise", "dugong", "manatee", "seal", "sea lion", "walrus", "otter", "turtle",
  "terrapin", "tortoise", "octopus", "squid", "cuttlefish", "nautilus", "jellyfish", "coral", "anemone",
  "starfish", "sea urchin", "urchin", "barnacle", "abalone", "scallop", "oyster", "clam", "mussel", "cockle",
  "whelk", "conch", "crab", "lobster", "shrimp", "prawn", "krill", "sturgeon", "salmon", "trout", "cod",
  "tuna", "mackerel", "sardine", "herring", "anchovy", "eel", "grouper", "flounder", "halibut", "turbot",
  "ray", "skate", "stingray", "seahorse", "pipefish", "puffer", "sunfish", "anglerfish", "shark", "penguin",
  "seagull", "gull", "pelican", "albatross", "cormorant", "seaweed", "kelp", "seagrass", "sponge",
  "tunicate", "sea cucumber", "sea otter", "sea snake", "sea turtle",
  // 日本語
  "クジラ", "イルカ", "シャチ", "アザラシ", "アシカ", "セイウチ", "ラッコ", "ジュゴン", "ウミガメ", "タコ", "イカ",
  "クラゲ", "サンゴ", "イソギンチャク", "ヒトデ", "ウニ", "ナマコ", "アワビ", "ホタテ", "カキ", "サザエ", "アサリ",
  "カニ", "エビ", "ロブスター", "ヤドカリ", "フジツボ", "カブトガニ", "ホヤ", "カイメン", "チョウザメ", "サケ",
  "マス", "タラ", "マグロ", "サバ", "イワシ", "ニシン", "ウナギ", "アナゴ", "スズキ", "タイ", "ヒラメ", "カレイ",
  "エイ", "タツノオトシゴ", "フグ", "アンコウ", "ペンギン", "カモメ", "ペリカン", "アホウドリ", "ウミウ", "コンブ",
  "ワカメ", "ノリ",
  // Deutsch
  "Wal", "Haifisch", "Hai", "Delfin", "Schweinswal", "Seekuh", "Robbe", "Seelöwe", "Walross", "Otter",
  "Schildkröte", "Krake", "Oktopus", "Tintenfisch", "Qualle", "Koralle", "Seeanemone", "Seestern", "Seeigel",
  "Seegurke", "Abalone", "Muschel", "Auster", "Krabbe", "Garnele", "Hummer", "Einsiedlerkrebs", "Seepocke",
  "Pfeilschwanzkrebs", "Seescheide", "Schwamm", "Stör", "Lachs", "Forelle", "Kabeljau", "Dorsch", "Thunfisch",
  "Makrele", "Sardine", "Hering", "Aal", "Wolfsbarsch", "Barsch", "Zackenbarsch", "Flunder", "Heilbutt", "Rochen",
  "Seepferdchen", "Kugelfisch", "Seeteufel", "Pinguin", "Möwe", "Pelikan", "Albatros", "Kormoran", "Seetang",
  // Français
  "baleine", "requin", "dauphin", "marsouin", "dugong", "lamantin", "phoque", "otarie", "morse", "loutre", "tortue",
  "pieuvre", "poulpe", "calmar", "seiche", "nautile", "méduse", "corail", "anémone", "étoile de mer", "oursin",
  "holothurie", "ormeau", "coquille", "huître", "moule", "palourde", "bigorneau", "bulot", "bernard-l’ermite",
  "homard", "langouste", "crevette", "crabe", "balane", "limule", "ascidie", "éponge", "esturgeon", "saumon",
  "truite", "morue", "cabillaud", "thon", "maquereau", "sardine", "hareng", "anchois", "anguille", "bar", "loup",
  "mérou", "flétan", "turbot", "raie", "hippocampe", "poisson-lune", "baudroie", "manchot", "pingouin", "mouette",
  "goéland", "pélican", "albatros", "cormoran", "algue", "varech", "goémon",
  // Русский
  "кит", "акул", "дельфин", "кашалот", "косатка", "дюгонь", "ламантин", "тюлен", "морж", "выдра", "черепах",
  "осьминог", "кальмар", "каракатиц", "наутилус", "медуз", "коралл", "актини", "морская звезда", "морской ёж",
  "трепанг", "голотури", "гребешок", "устриц", "миди", "ракушк", "раковин", "моллюск", "краб", "кревет", "омар",
  "лангуст", "бокоплав", "усоног", "мечехвост", "асциди", "губк", "осётр", "лосось", "форель", "треска", "тунец",
  "макрель", "сардин", "сельд", "анчоус", "угорь", "камбал", "палтус", "скат", "морской конёк", "рыба-ёж",
  "удильщик", "пингвин", "чайк", "пеликан", "альбатрос", "баклан", "водоросл", "ламинари"
];

const CREATURE_MATCHERS = CREATURE_TERMS.map((term) => {
  const key = term.toLocaleLowerCase();
  return { key, re: /^[a-z]{1,4}$/.test(key) ? new RegExp(`\\b${key}\\b`, "i") : null };
});

function findCreatureMention(query) {
  const lower = query.toLocaleLowerCase();
  let best = "";
  CREATURE_MATCHERS.forEach(({ key, re }) => {
    if (!(re ? re.test(lower) : lower.includes(key))) return;
    if (key.length > best.length) best = key;
  });
  return best || null;
}

function extractTopic(query) {
  let topic = query
    .replace(/[，。！？、,.!?；;：:""''（）()]/g, " ")
    .replace(/请问一下|请问|请介绍一下|请介绍|介绍一下|告诉我|我想知道|我想问|你知道|有没有|是什么|是啥|有多大|有多长|有多少|为什么|怎么样|怎么|如何|哪里|哪儿|吃什么|能活多久|可以|能不能|吗|呢|呀|啊|吧/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const extra = {
    ja: /とは|について|教えてください|教えて|ください|でしょうか|ですか|ますか|どんな|何|なに|どこ|どれ/g,
    fr: /qu['’]est-ce que|qu['’]est-ce|est-ce que|quelle est|quel est|s['’]appelle|combien|pourquoi|comment|où|peut-on|quelle|quel/gi,
    ru: /что такое|что|какой|какая|какие|где|почему|как|сколько|это/gi
  }[state.lang];
  if (extra) topic = topic.replace(extra, " ").replace(/\s+/g, " ").trim();
  return topic || query;
}

function offTopicReply() {
  const list = t("offTopic");
  const text = Array.isArray(list) && list.length ? list[Math.floor(Math.random() * list.length)] : "……";
  return `${text}\n${t("offTopicHint")}`;
}

function regionNames(item) {
  return (item.habitats || []).map((key) => REGIONS[key]).filter(Boolean).map(regionName);
}

function iucnPhrase(item) {
  const code = String(item.iucn || "").toUpperCase();
  const label = IUCN_LABEL[state.lang]?.[code];
  const unknown = {
    zh: "维基百科未载其濒危等级，暂付阙如",
    en: "Wikipedia lists no conservation status for this entry",
    de: "Wikipedia nennt keinen Gefährdungsstatus; er bleibt offen",
    ja: "ウィキペディアに絶滅危険度の記載がなく、いまは記すことができない",
    fr: "Wikipédia n’indique aucun statut de conservation pour cette entrée",
    ru: "В Википедии не указан охранный статус этой записи"
  };
  if (!code || !label) return unknown[state.lang] || unknown.zh;
  const said = {
    zh: () => `维基百科列其濒危等级为“${label}（${code}）”`,
    en: () => `Wikipedia lists its conservation status as “${label} (${code})”`,
    de: () => `Wikipedia führt den Gefährdungsstatus „${label} (${code})“`,
    ja: () => `ウィキペディアは絶滅危険度を「${label}（${code}）」としている`,
    fr: () => `Wikipédia indique un statut de conservation de « ${label} (${code}) »`,
    ru: () => `В Википедии указан охранный статус «${label} (${code})»`
  };
  return (said[state.lang] || said.zh)();
}

function speciesAnswer(item, aspect) {
  const ranges = regionNames(item);
  const hasModel = Boolean(assetFor(item.id, "v"));
  const latinName = (item.latin || "").replace(/\.$/, "");
  const description = excerpt(localizedDescription(item), state.lang === "zh" ? 220 : 320);
  if (state.lang === "zh") {
    const identity = item.modern ? `今称“${item.modern}”，拉丁学名 ${item.latin || "待考"}` : "今名与拉丁学名俱不可考";
    const rangeText = ranges.length ? `在中国海域，约见于${ranges.join("、")}` : "其在中国海域的分布不可考";
    const modelText = hasModel ? "馆中并备其三维模型，可循环观览" : "惜其物种不可考，故无对应模型";
    let lead = `夫“${item.ancient}”者，${identity}也。`;
    if (aspect === "iucn") lead += `${iucnPhrase(item)}。`;
    else if (aspect === "range") lead += `${rangeText}。`;
    else if (aspect === "model") lead += `${modelText}。`;
    else if (aspect === "taxonomy") lead += "其古称、别称、今称、英文与拉丁学名，馆藏档案列之甚明。";
    else if (aspect === "name") lead += "其名既见于《海错图》，古称与今名之递变，正可窥博物之学也。";
    else lead += `${iucnPhrase(item)}；${rangeText}；${modelText}。`;
    const original = aspect === "original" ? `《海错图》原文曰：“${excerpt(item.original, 150)}”\n\n` : "";
    return `${lead}\n\n${original}${description}\n\n君可展阅第${item.id - 1}号馆藏，以观其画、原文、分布与模型焉。`;
  }
  const rangesText = ranges.length ? ranges.join(", ") : t("distUnverified");
  const statusText = iucnPhrase(item);
  if (state.lang === "ja") {
    const identity = item.modern ? `今は「${localizedModernName(item)}」と呼ばれ、ラテン学名は ${latinName || "考証中"}` : "今名もラテン学名も考証できない";
    const rangeText = ranges.length ? `中国の海域ではおよそ${ranges.join("、")}に見られる` : "中国の海域における分布は考証できない";
    const modelText = hasModel ? "館には三次元模型も備わり、繰り返し観覧できる" : "惜しむらくは種が考証できず、対応する模型はない";
    let lead = `「${item.ancient}」は、${identity}。`;
    if (aspect === "iucn") lead += `${statusText}。`;
    else if (aspect === "range") lead += `${rangeText}。`;
    else if (aspect === "model") lead += `${modelText}。`;
    else if (aspect === "taxonomy") lead += "古称・別称・今称・英語名・ラテン学名は館蔵記録に明らかである。";
    else if (aspect === "name") lead += "その名はすでに『海錯図』に見え、古称から今名への移り変わりに博物の学をうかがえよう。";
    else lead += `${statusText}。${rangeText}。${modelText}。`;
    const original = aspect === "original" ? `『海錯図』の原文に曰く：「${excerpt(item.original, 150)}」\n\n` : "";
    return `${lead}\n\n${original}${description}\n\n第${item.id - 1}号の館蔵を開き、絵・原文・分布・模型をご覧ください。`;
  }
  if (state.lang === "fr") {
    const identity = item.modern ? `ce qui est aujourd’hui nommé « ${localizedModernName(item)} », de nom latin ${latinName || "indéterminé"}` : "un nom historique dont l’identification moderne reste incertaine";
    let lead = `« ${item.ancient} » désigne ${identity}.`;
    if (aspect === "iucn") lead += ` ${statusText}.`;
    else if (aspect === "range") lead += ` Dans les eaux chinoises, on l’observe approximativement autour de : ${rangesText}.`;
    else if (aspect === "model") lead += hasModel ? " Un modèle 3D est conservé dans la collection." : " Aucun modèle n’est disponible, l’espèce n’étant pas vérifiée.";
    else if (aspect === "taxonomy") lead += " Les noms anciens, l’alias, le nom moderne, le nom anglais et le nom latin figurent clairement dans la fiche.";
    else if (aspect === "name") lead += " Son nom paraît déjà dans le Hai Cuo Tu ; le passage du nom ancien au nom moderne révèle la science naturaliste des anciens.";
    else lead += ` ${statusText} ; répartition : ${rangesText}.`;
    const original = aspect === "original" ? `Le Hai Cuo Tu rapporte : « ${excerpt(item.original, 150)} »\n\n` : "";
    return `${lead}\n\n${original}${description}\n\nOuvrez la fiche de collection pour la peinture, le texte original, la répartition et le modèle.`;
  }
  if (state.lang === "ru") {
    const identity = item.modern ? `то, что ныне именуется «${localizedModernName(item)}», латинское название — ${latinName || "не определено"}` : "историческое название, современное определение которого не установлено";
    let lead = `«${item.ancient}» — ${identity}.`;
    if (aspect === "iucn") lead += ` ${statusText}.`;
    else if (aspect === "range") lead += ` В китайских водах встречается примерно у: ${rangesText}.`;
    else if (aspect === "model") lead += hasModel ? " В собрании есть трёхмерная модель." : " Модели нет, поскольку вид не установлен.";
    else if (aspect === "taxonomy") lead += " Древнее название, второе название, современное имя, английское и латинское названия ясно указаны в записи.";
    else if (aspect === "name") lead += " Имя уже встречается в «Хай цо ту»; переход от древнего названия к современному показывает естественнонаучную мысль древних.";
    else lead += ` ${statusText}; распространение: ${rangesText}.`;
    const original = aspect === "original" ? `В «Хай цо ту» сказано: «${excerpt(item.original, 150)}»\n\n` : "";
    return `${lead}\n\n${original}${description}\n\nОткройте музейную запись, чтобы увидеть рисунок, оригинальный текст, распространение и модель.`;
  }
  if (state.lang === "de") {
    const identity = item.modern ? `heute „${item.modern}“ genannt; der lateinische Name lautet ${item.latin || "unbestimmt"}` : "ein historischer Name ohne gesicherte moderne Bestimmung";
    let lead = `„${item.ancient}“ ${identity}.`;
    if (aspect === "iucn") lead += ` ${statusText}.`;
    else if (aspect === "range") lead += ` In chinesischen Gewässern etwa bei: ${rangesText}.`;
    else if (aspect === "model") lead += hasModel ? " Ein 3D-Modell ist in der Sammlung vorhanden." : " Ein Modell fehlt, da die Art nicht gesichert ist.";
    else lead += ` ${statusText}; Verbreitung: ${rangesText}.`;
    const original = aspect === "original" ? `Im Hai Cuo Tu heißt es: „${excerpt(item.original, 150)}“\n\n` : "";
    return `${lead}\n\n${original}${description}\n\nIm Sammlungsdokument finden Sie Malerei, Originaltext, Verbreitung und Modell.`;
  }
  const identity = item.modern ? `is now identified as “${item.modern}”; its Latin name is ${item.latin || "undetermined"}` : "is a historical name whose modern identity is unverified";
  let lead = `“${item.ancient}” ${identity}.`;
  if (aspect === "iucn") lead += ` ${statusText}.`;
  else if (aspect === "range") lead += ` In Chinese waters it is recorded around: ${rangesText}.`;
  else if (aspect === "model") lead += hasModel ? " A 3D model is held in the collection." : " No model is available because the species is unverified.";
  else lead += ` ${statusText}; recorded around ${rangesText}.`;
  const original = aspect === "original" ? `The Hai Cuo Tu records: “${excerpt(item.original, 150)}”\n\n` : "";
  return `${lead}\n\n${original}${description}\n\nOpen the collection record for the painting, original account, distribution and model.`;
}

function localAnswer(query) {
  const normalized = query.toLocaleLowerCase();
  const mentioned = findMentionedSpecies(query);
  if (mentioned) {
    let aspect = "profile";
    if (/濒危|保护|灭绝|红名录|conservation|endangered|extinct|gefährd|aussterben|絶滅|危険度|保全|menac|protection|исчез|охран|угроз|красн/i.test(normalized)) aspect = "iucn";
    else if (/分布|哪里|哪儿|海域|产地|何处|where|distribution|verbreitung|生息|répartition|région|où\b|распростран|ареал|где/i.test(normalized)) aspect = "range";
    else if (/3d|模型|三维|视频|model|video|modell|立体|modèle|vidéo|модел|видео/i.test(normalized)) aspect = "model";
    else if (/原文|古文|记载|怎么说|original|account|texte|оригинал|текст/i.test(normalized)) aspect = "original";
    else if (/得名|为什么叫|由来|名字|别名|古称|named|name|heißt|warum|名前|由来|appel|nom\b|pourquoi|почему|назван|имя/i.test(normalized)) aspect = "name";
    else if (/分类|学名|拉丁|latin|taxonom|classification|分類|classement|классифик|систематик/i.test(normalized)) aspect = "taxonomy";
    return { text: speciesAnswer(mentioned, aspect), speciesId: mentioned.id };
  }
  if (/不可考|不存在|未考|无法核实|不能核实|unverified|unverifiable|nonexistent|not verifiable|no verified|cannot verify|cannot be verified|unidentif|nicht belegt|nicht belegbar|nicht überprüfbar|nicht verifizierbar|unbekannt|考証不能|検証でき|確認でき|不明|non vérifi|vérifiable|invérifiable|inconnu|не установл|неизвест|не провер|неподтвержд|не подтверж/i.test(normalized)) {
    const missing = species.filter((item) => !assetFor(item.id, "r"));
    const names = missing.map((item) => state.lang === "zh" ? item.ancient : `${item.ancient} (${localizedModernName(item)})`).join(["zh", "ja"].includes(state.lang) ? "、" : ", ");
    const text = state.lang === "zh"
      ? `夫现存编号馆藏中，有${missing.length}种未附可核实的真实肖像，即：${names}。此处的“不可考”仅指所附素材未提供现代实照，并非断言古人所记必无其物也。`
      : state.lang === "de"
        ? `Zu ${missing.length} katalogisierten Einträgen liegt keine überprüfbare moderne Abbildung vor: ${names}. „Nicht belegt“ bedeutet hier nur, dass das gelieferte Material keine moderne Aufnahme enthält; es widerlegt nicht die historische Beobachtung.`
        : state.lang === "ja"
          ? `現存する番号館蔵のうち、${missing.length}種には検証できる実写画像が添えられていない。すなわち：${names}。ここでいう「考証不能」は、添付資料に現代の実写がないという意味であり、古人の記録にその物がなかったと断ずるものではない。`
          : state.lang === "fr"
            ? `${missing.length} entrées cataloguées ne comportent aucun portrait moderne vérifiable dans le matériel fourni : ${names}. Ici, « non vérifié » décrit les preuves disponibles et ne réfute pas l’observation historique.`
            : state.lang === "ru"
              ? `Для ${missing.length} каталогизированных записей в предоставленных материалах нет проверяемого современного изображения: ${names}. «Не установлено» означает лишь отсутствие современных снимков и не опровергает историческое наблюдение.`
              : `${missing.length} catalogued entries have no verified modern portrait in the supplied material: ${names}. Here “unverified” describes the available evidence; it does not disprove the historical account.`;
    return { text };
  }
  if (/多少|几类|几种|数量|how many|number of|wie viele|anzahl|何種|いくつ|combien|сколько/i.test(normalized)) {
    const text = state.lang === "zh"
      ? `夫《海错图》原录海错三百七十一种也。本网页现有编号2至95，共${species.length}种可展阅之物：硬骨类${hallItems("bony").length}种，软骨及软体类${hallItems("soft").length}种，其他海兽${hallItems("other").length}种。`
      : state.lang === "de"
        ? `Das ursprüngliche Hai Cuo Tu verzeichnet 371 Meereswesen. Diese Website enthält die Nummern 2 bis 95, also ${species.length} zugängliche Exponate: ${hallItems("bony").length} Knochenfische, ${hallItems("soft").length} Knorpelfische und Weichtiere sowie ${hallItems("other").length} weitere Meerestiere.`
        : state.lang === "ja"
          ? `『海錯図』の原録は海錯三百七十一种。本ページには番号2から95まで、計${species.length}種を収める：硬骨類${hallItems("bony").length}種、軟骨および軟体類${hallItems("soft").length}種、その他の海獣${hallItems("other").length}種。`
          : state.lang === "fr"
            ? `Le Hai Cuo Tu original recense 371 créatures marines. Ce site présente les numéros 2 à 95, soit ${species.length} entrées : ${hallItems("bony").length} poissons osseux, ${hallItems("soft").length} poissons cartilagineux et mollusques, ${hallItems("other").length} autres animaux marins.`
            : state.lang === "ru"
              ? `В оригинальном «Хай цо ту» записано 371 морское существо. На этом сайте представлены номера со 2 по 95 — всего ${species.length} записей: ${hallItems("bony").length} костных рыб, ${hallItems("soft").length} хрящевых рыб и моллюсков, ${hallItems("other").length} прочих морских животных.`
              : `The original Hai Cuo Tu records 371 marine creatures. This website presents numbers 2–95, comprising ${species.length} accessible entries: ${hallItems("bony").length} bony fishes, ${hallItems("soft").length} cartilaginous fishes and molluscs, and ${hallItems("other").length} other marine animals.`;
    return { text };
  }
  if (/聂璜|作者|谁画|nie huang|autor|author|maler|urheber|聶璜|auteur|автор|не хуан/i.test(normalized)) {
    const text = state.lang === "zh"
      ? "夫在下聂璜，字存庵，清代画家与博物观察者。康熙三十七年，即1698年，绘成《海错图》四册。书中以工笔写海物之形，又以“说”记见闻、以“赞”抒其意。今之前三册藏于北京故宫博物院也。"
      : state.lang === "de"
        ? "Ich bin Nie Huang, Beiname Cun’an, Maler und Naturbeobachter der Qing-Zeit. Im 37. Regierungsjahr von Kangxi, also 1698, vollendete ich vier Alben des Hai Cuo Tu. Feine Malereien zeigen die Gestalt der Meereswesen; Beschreibungen und Lobschriften begleiten sie. Die ersten drei Alben liegen heute im Palastmuseum in Peking."
        : state.lang === "ja"
          ? "拙者は聶璜、字は存庵、清代の画家であり博物の観察者である。康熙三十七年、すなわち1698年に『海錯図』四冊を描き上げた。書中では細密な筆で海物の姿を写し、「説」で見聞を記し、「賛」でその意を述べた。今日、前三冊は北京故宮博物院に蔵されている。"
          : state.lang === "fr"
            ? "Je suis Nie Huang, nom de courtoisie Cun’an, peintre et observateur de la nature sous les Qing. En la trente-septième année de Kangxi, soit 1698, j’achevai quatre albums du Hai Cuo Tu. Des peintures minutieuses figurent les créatures marines, accompagnées de récits et de courtes louanges. Les trois premiers albums sont aujourd’hui conservés au Musée du Palais de Pékin."
            : state.lang === "ru"
              ? "Я Не Хуан, второе имя Цуньань, живописец и наблюдатель природы эпохи Цин. В тридцать седьмой год правления Канси, то есть в 1698 году, я завершил четыре альбома «Хай цо ту». Тонкие рисунки изображают морских существ, а описания и краткие панегирики сопровождают их. Первые три альбома ныне хранятся в Музее Гугун в Пекине."
              : "I am Nie Huang, courtesy name Cun’an, a Qing-dynasty painter and observer of nature. In the thirty-seventh year of Kangxi, or 1698, I completed four albums of the Hai Cuo Tu. Detailed paintings accompany descriptive accounts and short eulogies. The first three albums are now held by the Palace Museum in Beijing.";
    return { text };
  }
  return null;
}

function searchLinks(query) {
  return [
    { label: t("googleSearch"), url: `https://www.google.com/search?q=${encodeURIComponent(query)}` },
    { label: t("wikiSearch"), url: `https://${state.lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}` }
  ];
}

async function wikipediaLookup(query, vague = false) {
  const language = state.lang;
  const cleaned = query.replace(/[？?！!。]/g, " ").replace(/^(请问|我想知道|告诉我|请介绍|can you tell me|what is|what are|was ist|was sind|erzählen sie mir|とは|について|qu['’]est-ce que|что такое)\s*/i, "").trim();
  const params = new URLSearchParams({ action: "query", generator: "search", gsrsearch: cleaned || query, gsrlimit: "3", prop: "extracts|info", exintro: "1", explaintext: "1", inprop: "url", format: "json", origin: "*" });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`https://${language}.wikipedia.org/w/api.php?${params}`, { signal: controller.signal });
    if (!response.ok) throw new Error("Wikipedia request failed");
    const data = await response.json();
    const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
    /* 同名条目的神话、影视、地名释义不应盖过生物条目 */
    const nonBiological = /mytholog|film|album|roman\b|novel|song|chanson|band\b|groupe|s[ée]rie|ville|city|village|personnage|character|homonymie|disambiguation|op[ée]ra|game|painting|peinture|ship|navire|мифолог|фильм|мультфильм|песн|роман|город|сериал/i;
    /* 优先取带生物分类括注的同名条目，如「Méduse (animal)」 */
    const biological = /\((animal|animaux|biologie|esp[eè]ce|esp[eè]ces|poisson|poissons|mammif[eè]re|oiseau|crustac[eé]|mollusque|genre|famille|plante|insecte|taxon|fish|species|genus|family|bird|mammal|Tier|Art|Pflanze|動物|魚|生物|род|вид|животное|рыба|птица|моллюск|растение)\)/i;
    const term = (cleaned || query).toLocaleLowerCase();
    const page = pages.find((item) => item.extract && biological.test(item.title))
      || pages.find((item) => item.extract && item.title.toLocaleLowerCase().startsWith(term) && !nonBiological.test(item.title))
      || pages.find((item) => item.extract && !nonBiological.test(item.title))
      || pages.find((item) => item.extract);
    if (!page) return { text: t("noAnswer"), sources: searchLinks(query) };
    const head = vague ? `${t("vaguePrefix")}\n\n${t("wikiPrefix")}` : t("wikiPrefix");
    return {
      text: `${head}\n\n${page.title}\n${excerpt(page.extract, 650)}\n\n${t("wikiSuffix")}`,
      sources: [{ label: `${t("wikiEntry")} · ${page.title}`, url: page.fullurl || `https://${language}.wikipedia.org/wiki/${encodeURIComponent(page.title)}` }]
    };
  } catch (_) {
    return { text: `${vague ? `${t("vaguePrefix")}\n` : ""}${t("noAnswer")}\n${t("networkError")}`, sources: searchLinks(query) };
  } finally {
    clearTimeout(timer);
  }
}

async function submitQuestion(question) {
  const query = question.trim();
  if (!query || $("#send-button").disabled) return;
  state.hasUserMessages = true;
  addMessage("user", query);
  const input = $("#chat-input");
  input.value = "";
  input.style.height = "auto";
  $("#send-button").disabled = true;
  const typing = addTypingIndicator();
  let answer = localAnswer(query);
  if (!answer) {
    const creature = findCreatureMention(query);
    if (creature) {
      // 句中有具体海洋生物名：纵使整句未解，也至少给出该物种的维基介绍
      const context = query.toLocaleLowerCase().replace(creature, " ").replace(/[\s，。；：！？、,.!?;:'"“”‘’«»()（）—…-]/g, "");
      const understood = context.length > 2;
      if (!$("#web-extension").checked) {
        answer = { text: `${understood ? "" : `${t("vaguePrefix")}\n`}${t("noLocal")}`, sources: searchLinks(creature) };
      } else {
        answer = await wikipediaLookup(creature, !understood);
        if (answer.text.startsWith(t("noAnswer"))) {
          const topic = extractTopic(query);
          if (topic && topic.toLocaleLowerCase() !== creature) answer = await wikipediaLookup(topic, !understood);
        }
      }
    } else {
      answer = { text: offTopicReply() };
    }
  }
  if (!answer) answer = { text: t("noLocal") };
  typing.remove();
  addMessage("assistant", answer.text, answer.sources || [], answer.speciesId || null);
  $("#send-button").disabled = false;
  input.focus();
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) showPage(pageButton.dataset.page);
    const languageButton = event.target.closest("[data-lang]");
    if (languageButton) setLanguage(languageButton.dataset.lang);
    const speciesButton = event.target.closest("[data-species]");
    if (speciesButton) openSpecies(Number(speciesButton.dataset.species), speciesButton);
    const scrollButton = event.target.closest("[data-scroll]");
    if (scrollButton) {
      const rail = $(`#${scrollButton.dataset.scroll}-rail`);
      rail.scrollBy({ left: Number(scrollButton.dataset.direction) * Math.min(rail.clientWidth * 0.8, 900), behavior: "smooth" });
    }
    const questionButton = event.target.closest("[data-question]");
    if (questionButton) submitQuestion(questionButton.dataset.question);
    const quizButton = event.target.closest("[data-quiz-option]");
    if (quizButton) answerQuiz(quizButton);
    const avatarButton = event.target.closest("#avatar-pick");
    if (avatarButton) {
      const input = $("#avatar-input");
      if (input) input.click();
    }
  });
  const avatarInput = $("#avatar-input");
  if (avatarInput) {
    avatarInput.addEventListener("change", () => {
      const file = avatarInput.files && avatarInput.files[0];
      if (file) handleAvatarFile(file);
      avatarInput.value = "";
    });
  }
  $("#catalog-toggle").addEventListener("click", () => {
    setCatalog(!$("#catalog-panel").classList.contains("is-open"));
  });
  $("#catalog-close").addEventListener("click", () => setCatalog(false));
  $("#catalog-backdrop").addEventListener("click", () => setCatalog(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("#catalog-panel").classList.contains("is-open")) setCatalog(false);
    if (event.key === "Escape" && $("#species-dialog")?.open) closeSpecies();
  });
  $("#menu-toggle").addEventListener("click", () => {
    const open = $("#main-nav").classList.toggle("is-open");
    $("#menu-toggle").setAttribute("aria-expanded", String(open));
  });
  $$('[data-hall-search]').forEach((input) => input.addEventListener("input", () => renderRail(input.dataset.hallSearch)));
  $("#detail-close").addEventListener("click", closeSpecies);
  $("#species-dialog").addEventListener("keydown", (event) => {
    if (event.key === "Escape") { event.preventDefault(); closeSpecies(); }
  });
  $("#species-dialog").addEventListener("close", () => { document.body.classList.remove("dialog-open"); state.detailId = null; });
  $("#chat-form").addEventListener("submit", (event) => { event.preventDefault(); submitQuestion($("#chat-input").value); });
  $("#chat-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); submitQuestion(event.target.value); }
  });
  $("#chat-input").addEventListener("input", (event) => {
    event.target.style.height = "auto";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 120)}px`;
  });
  $("#clear-chat").addEventListener("click", resetChat);
  window.addEventListener("popstate", () => {
    const page = location.hash.replace(/^#\//, "");
    if (["intro", ...Object.keys(HALLS), "fish", "chat"].includes(page)) showPage(page, false);
  });
}

/* 展厅无人操作时卡片条缓慢右移，滑到最后一件后回到开头继续放映；
   鼠标移入、触控滑动、滚轮或键盘操作都即时交还控制，稍后自动续放 */
function initRailAutoPlay() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rails = $$(".specimen-rail");
  if (!rails.length) return;
  const speed = 16;
  let pausedUntil = 0;
  let hovering = null;
  let last = 0;
  const offsets = new Map();
  const hold = (ms) => { pausedUntil = Math.max(pausedUntil, performance.now() + ms); };
  const releaseSnap = (rail) => { if (rail.style.scrollSnapType) rail.style.scrollSnapType = ""; };
  rails.forEach((rail) => {
    ["pointerdown", "touchstart", "wheel", "keydown"].forEach((type) => {
      rail.addEventListener(type, () => { releaseSnap(rail); offsets.delete(rail); hold(4200); }, { passive: true });
    });
    rail.addEventListener("mouseenter", () => { hovering = rail; });
    rail.addEventListener("mouseleave", () => { hovering = null; offsets.delete(rail); hold(1200); });
    rail.addEventListener("focusin", () => { releaseSnap(rail); offsets.delete(rail); hold(4200); });
  });
  const step = (now) => {
    requestAnimationFrame(step);
    const delta = last ? Math.min(now - last, 120) : 0;
    last = now;
    if (!HALLS[state.page]) {
      rails.forEach(releaseSnap);
      return;
    }
    const rail = $(`#${state.page}-rail`);
    if (!rail) return;
    /* 详情展开、鼠标停留或刚操作过，都把滚动交回访客 */
    if (!delta || document.hidden || state.detailId !== null || hovering || now < pausedUntil) {
      offsets.delete(rail);
      return;
    }
    const limit = rail.scrollWidth - rail.clientWidth;
    if (rail.hidden || limit <= 4) return;
    /* 自动放映期间取消吸附，否则每一帧都会被吸附回卡片边缘 */
    rail.style.scrollSnapType = "none";
    const from = offsets.has(rail) ? offsets.get(rail) : rail.scrollLeft;
    const next = from + speed * delta / 1000;
    if (next >= limit) {
      offsets.set(rail, 0);
      rail.scrollLeft = 0;
    } else {
      offsets.set(rail, next);
      rail.scrollLeft = next;
    }
  };
  requestAnimationFrame(step);
}

function initialize() {
  try {
    const savedLanguage = localStorage.getItem("hct-language");
    if (UI[savedLanguage]) state.lang = savedLanguage;
  } catch (_) { /* Use Chinese when storage is unavailable. */ }
  applyTranslations();
  renderIntro();
  renderAllRails();
  renderQuickQuestions();
  resetChat();
  bindEvents();
  initRailAutoPlay();
  const initialPage = location.hash.replace(/^#\//, "");
  showPage(["intro", ...Object.keys(HALLS), "fish", "chat"].includes(initialPage) ? initialPage : "fish", false);
}

initialize();
