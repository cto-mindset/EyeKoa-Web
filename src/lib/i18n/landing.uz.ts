// Uzbek copy for EyeKoa-Web's 8-section flagship landing page and interactive feature labs.
import type { LandingDictionary } from "@/lib/i18n/landingTypes";
import { landingTokens as t } from "@/lib/i18n/landingConfigValues";

export const landingUz: LandingDictionary = {
  hero: {
    badge: `EyeKoa ${t.winVersion} · Windows tayyor`,
    title: "Ko'zingizga dam bering. Faqat kompyuterga emas.",
    subtitle:
      "Rust'da qurilgan sokin 20-20-20 ko'z hamrohi. Dasturlash muhiti uchun fokusni buzmaydigan Dynamic Island va tanaffusda doomscrolling'ni to'xtatadigan lokal Wi-Fi Phone Sync.",
    primaryCta: "Windows uchun yuklab olish",
    secondaryCta: "Ekotizimni ko'rish",
    blinkButton: "Pirpiratish",
    blinkAria: "Sokin optik pirpirashni ishga tushirish va holatni almashtirish",
    autoBlinkOn: "Avto-pirpirash yoqilgan",
    autoBlinkOff: "Avto-pirpirash pauzada",
    blinksLabel: "Pirpirashlar",
    trackersLabel: "trekerlar",
    eyeAriaLabel: "Interaktiv optik ko'z — pirpiratish uchun bosing yoki Enter tugmasini bosing",
    statesAriaLabel: "Optik pirpirash holatlari",
    meta: `${t.winSize} o'rnatgich · ${t.winRam} RAM · 100% lokal · Akkauntsiz`,
    states: {
      strain: {
        label: "Raqamli zo'riqish",
        caption: "Ekranga qaraganda ko'z pirpirashi keskin kamayadi va ko'z jimgina quriydi.",
      },
      reset: {
        label: "Optik yangilanish",
        caption: "20-20-20 tanaffusi: ko'z mushaklarini 20 sokin soniyaga bo'shashtiring.",
      },
      sanctuary: {
        label: "Koa qo'riqxonasi",
        caption: "Nozik ko'z tabiati va Koa uyg'unligi — fokusni buzmasdan tinch hordiq.",
      },
    },
  },
  problem: {
    title: "Nima uchun oddiy ko'z taymerlari ish bermaydi",
    subtitle:
      "Ko'pchilik 20-20-20 ilovalari ikkita sokin xato tufayli bir haftada o'chiriladi: keskin bloklashlar va qo'lingizdagi telefon.",
    desktop: {
      tag: "Desktop charchog'i",
      title: "Keskin oynalar chuqur fokus va qo'ng'iroqlarni buzadi",
      body: "Ko'plab dasturlar to'liq ekranli o'yinlar, Zoom taqdimotlari va kod yozish paytida ekran ustiga qalqib chiqadi.",
      points: [
        "O'yinlar, ekran ulashish va uchrashuvlarni bo'lib qo'yadi",
        "Kod yozayotganingizda klaviatura fokusini tortib oladi",
        "Oddiy taymer uchun og'ir fon jarayonlarini ishlatadi",
      ],
      imageAlt: "EyeKoa Aqlli pauza ekrani: qo'ng'iroqlar va o'yinlarni avtomatik aniqlash",
    },
    mobile: {
      tag: "20 soniyalik bo'shliq",
      title: "Kompyuter qulflanishi bilan qo'l telefonga cho'ziladi",
      body: "Monitordan dam olib Instagram, Telegram yoki TikTok ochish bir ekranni yanada yaqinroq ekranga almashtiradi.",
      points: [
        "Faqat kompyuterda ishlovchi dasturlar telefonni to'sa olmaydi",
        "Doomscrolling ko'z fokusini yaqin masofada qoldiradi",
        "Bulutli taymerlar ko'pincha oddiy sinxronizatsiya uchun akkaunt so'raydi",
      ],
      imageAlt: "EyeKoa Phone Sync ekrani: noutbuk va smartfonni lokal Wi-Fi orqali ulash",
    },
  },
  bridge: {
    title: "Nega aynan Inson ko'zi va Koala?",
    subtitle:
      "Ikki ramz — bitta g'oya: nozik biologiya va evkalipt soyasidagi shoshilmas g'amxo'rlik.",
    eyePillarTitle: "Inson ko'zi",
    eyePillarBody:
      "Uzoq ufqlar uchun yaratilgan nozik optika yarim metrdagi yorqin displeyga moslashmagan. Chuqur fokusda pirpirash kamayib, charchoq sezilmay to'planadi.",
    koaPillarTitle: "Koa — sokin qo'riqchi",
    koaPillarBody:
      "Ko'zoynak taqqan Koa shovqinsiz va bosimsiz dam olish ritmini saqlaydi — faqat ko'zingizga hordiq kerak bo'lganda paydo bo'ladi.",
    focusAlt: "Fokusli ish vaqtida ko'zoynak taqqan 3D Koa maskoti",
    galleryHeading: "Tanaffus siklining har bir lahzasida Koa siz bilan",
    poses: {
      PEEK: {
        title: "Yumshoq eslatma",
        trigger: "Tanaffusdan oldin Dynamic Island chetidan muloyim mo'ralaydi.",
        alt: "Yaqinlashayotgan tanaffus haqida sokin mo'ralayotgan Koa",
      },
      REST: {
        title: "Canopy tanaffusi",
        trigger: "20 soniyalik yoki uzoq tanaffus boshlanganda dam oladi.",
        alt: "Tanaffus paytida ko'zlarini yumib dam olayotgan Koa",
      },
      LOOK_FAR: {
        title: "6 metr uzoqqa qarang",
        trigger: "Nigohingizni deraza ortidagi uzoq nuqtaga qaratishni eslatadi.",
        alt: "Uzoqqa sokin qarab ko'z mushaklarini bo'shashtirayotgan Koa",
      },
      PAUSE: {
        title: "Aqlli pauza",
        trigger: "Qo'ng'iroqlar, kino yoki o'yinlar paytida jim chetga chiqadi.",
        alt: "Qo'ng'iroq va to'liq ekranli ilovalar paytida sokin pauza tutgan Koa",
      },
      PHONE_REST: {
        title: "Phone Rest Sync",
        trigger: "Ulangan smartfon ilovalari kompyuter bilan birga dam olganda ko'rinadi.",
        alt: "Tinchlantirilgan smartfon yonida dam olayotgan Koa",
      },
      STRICT_BLOCK: {
        title: "Qat'iy himoya",
        trigger: "O'tkazib yuborish uchun 5 soniya bosib turishda sobit turadi.",
        alt: "Qat'iy rejimda tanaffusni qo'llab-quvvatlayotgan Koa",
      },
      REWARD: {
        title: "Sokin yutuq",
        trigger: "Shovqinli bezaklarsiz sog'lom tanaffuslar natijasini nishonlaydi.",
        alt: "Sog'lom tanaffuslar siklidan so'ng iliq jilmayayotgan Koa",
      },
    },
  },
  sync: {
    title: "Kompyuter va telefon uchun yagona sokin tanaffus",
    subtitle:
      "Lokal Wi-Fi juftlashuvi ish stoli va smartfonni bulutsiz bog'laydi. Quyida umumiy 20 soniyalik taymer va ilova qalqonlarini sinab ko'ring.",
    mockupAlt: "EyeKoa desktop interfeysi maketi: taymer, tanaffuslar va evkalipt shisha mavzusi",
    laptopLabel: "Ish kompyuteri",
    phoneLabel: "Ulangan telefon",
    localBadge: "Lokal Wi-Fi · Bulutsiz",
    breakActive: "Tanaffus ketmoqda",
    breakReady: "20-20-20 ga tayyor",
    breakComplete: "Tanaffus tugadi",
    shieldHeading: "Tanaffusda to'siladiganlar",
    shieldedStatus: "To'silgan",
    allowedStatus: "Ochiq",
    shieldedAppsCount: "ilova sokin to'silgan",
    startBreak: "Tanaffusni boshlash",
    pauseBreak: "Pauza",
    resetBreak: "Qayta boshlash",
    hint: "Phone Sync v2 to'g'ridan-to'g'ri lokal Wi-Fi tarmog'ida ishlaydi — ma'lumotlaringiz xonadan chiqmaydi.",
    cta: "Sync arxitekturasini o'qish",
  },
  featureLab: {
    title: "EyeKoa mahoratini shu yerda sinab ko'ring",
    subtitle:
      "O'rnatishdan oldin uchta jonli laboratoriya orqali sokin ko'z himoyasini his eting.",
    tabs: {
      island: "Dynamic Island",
      strict: "Qat'iy rejim",
      fonts: "Shrift va mavzu",
    },
    island: {
      title: "Fokusni buzmaydigan Dynamic Island va Aqlli pauza",
      description:
        "Faol ilovani almashtirib ko'ring: kod yozganda yuqori markazda yumshoq kapsula, video qo'ng'iroqda esa to'liq sukunat.",
      selectLabel: "Simulyatsiya qilingan faol ilova",
      pillModeLabel: "Dynamic Island faol",
      pillModeSummary: "Yuqori kapsula klaviatura fokusini olmasdan va kursorni yopmasdan muloyim ko'rinadi.",
      silentModeLabel: "Silent Pause faol",
      silentModeSummary: "EyeKoa faol video qo'ng'iroqni aniqlaydi va uchrashuv tugaguncha tanaffusni kechiktiradi.",
      islandCountdownLabel: "Keyingi tanaffus",
      islandCountdownHint: "20s sokin dam",
      silentBadge: "Qo'ng'iroq uchun kechiktirildi",
      focusSafeNote: "Klaviatura fokusi saqlangan",
      apps: {
        vscode: { name: "VS Code", context: "blinkMath.ts tahrirlanmoqda — chuqur kod", isCall: false },
        cursor: { name: "Cursor", context: "Diff ko'rilmoqda — oqim saqlangan", isCall: false },
        figma: { name: "Figma", context: "Optik shisha ramkasi sozlanmoqda", isCall: false },
        zoom: { name: "Zoom", context: "Jonli video qo'ng'iroq — mikrofon yoqilgan", isCall: true },
        meet: { name: "Google Meet", context: "Taqdimot ekrani ulashilmoqda", isCall: true },
      },
    },
    strict: {
      title: "Tanaffus himoyasi qanchalik qat'iy bo'lishini tanlang",
      description:
        "Rejimlarni almashtiring va haqiqiy 5 soniyalik bosib turib o'tkazishni sinang. Erta qo'yib yuborish halqani nolga qaytaradi.",
      modeSelectorLabel: "Tanaffus qat'iyligi rejimi",
      activeStateLabel: "Tanaffus faol — 6 m uzoqqa qarang",
      skippedStateLabel: "Tanaffus ongli ravishda o'tkazib yuborildi",
      lockedNotice: "Uncompromising rejimida taymer tugaguncha o'tkazish yopiq.",
      mildSkipBtn: "Darhol o'tkazish",
      strictHoldBtn: "O'tkazish uchun 5s bosing",
      strictHoldingBtn: "Bosib turing...",
      strictHint: "Sichqoncha, sensor yoki Space / Enter bilan ishlaydi. Erta qo'yib yuborilsa 0% ga qaytadi.",
      uncompromisingBtn: "Tugaguncha qulflangan",
      resetBtn: "Namoyishni qayta boshlash",
      modes: {
        mild: {
          label: "Mild",
          summary: "Shoshilinch vaziyatda bir bosish bilan o'tkazish. Boshlash uchun qulay.",
        },
        strict: {
          label: "Strict",
          summary: "O'tkazib yuborish uchun 5 soniya bosib turing — shoshma-shosharlikdan asraydi.",
        },
        uncompromising: {
          label: "Uncompromising",
          summary: "O'tkazish tugmasi yo'q. 20 soniyalik dam olish tugaguncha sokin kutadi.",
        },
      },
    },
    fonts: {
      title: "6 ta ichki ko'zga qulay shrift va mavzu uyg'unligi",
      description:
        "O'zgarishlar butun sayt bo'ylab EyeKoa desktop ichiga joylangan haqiqiy variable shriftlarda darhol qo'llanadi.",
      fontLabel: "Ko'zga qulay shrift",
      themeLabel: "Yuzaning qutbligi",
      darkTheme: "Eucalyptus Dark",
      lightTheme: "Soft Light",
      previewEyebrow: "Jonli o'qish namunasi",
      previewHeadline: "Nigohingizni shishadan uzoqroqqa yumshating.",
      previewBody:
        "Aniq harf shakllari va muvozanatli kontrast uzoq kod yozish va kechki o'qishni qulay qiladi. Soft Light rejimida ham hero optik kamerasi barqaror yorug'lik uchun qorong'i qoladi.",
      previewMeta: "Lokal @fontsource to'plami · tabular-nums 00:20 · 4.5:1+ kontrast",
      fonts: {
        figtree: { label: "Figtree", note: "Asosiy iliq geometriya" },
        atkinson: { label: "Atkinson Hyperlegible", note: "Harflarni aniq ajratish" },
        plex: { label: "IBM Plex Sans", note: "Texnik ravshanlik" },
        nunito: { label: "Nunito Sans", note: "Yumshoq dumaloq ritm" },
        manrope: { label: "Manrope", note: "Muvozanatli zamonaviy shakl" },
        system: { label: "System UI", note: "Tizimning tanish shrifti" },
      },
    },
  },
  credibility: {
    title: "Yengil qurilgan. Optikaga tayangan. Shaffof rivojlanmoqda.",
    subtitle:
      "O'ylab topilgan izohlar, shishirilgan raqamlar yoki bo'rttirilgan tibbiy va'dalar yo'q — faqat o'lchangan hajm, tadqiqotlar va halol yo'l xaritasi.",
    metrics: [
      { value: t.winSize, label: "O'rnatgich hajmi", detail: `Native Rust/Tauri ${t.winVersion}` },
      { value: t.winRam, label: "Bo'sh RAM", detail: "Og'ir IDE yonida yengil ishlaydi" },
      { value: "0", label: "Bulut trekerlari", detail: "100% lokal sozlamalar" },
      { value: "3", label: "Tillar", detail: "Ingliz, O'zbek va Rus" },
      { value: "6", label: "Oflayn shriftlar", detail: "CDN'siz ichki paket" },
    ],
    scienceHeading: "Ilmiy asos (tibbiy da'vo emas)",
    scienceBody:
      "EyeKoa Amerika Oftalmologiya Akademiyasining 20-20-20 odatiga (har 20 daqiqada 20 soniya davomida 6 metr uzoqqa qarash) hamda ekranda pirpirash kamayishi bo'yicha tadqiqotlarga tayanadi. EyeKoa tibbiy qurilma emas.",
    sources: {
      aao: "AAO 20-20-20 tavsiyasi",
      blinkRate: "Patel va boshq. (1991) — ekran paytida pirpirash",
      incompleteBlinks: "Portello va boshq. (2013) — to'liq bo'lmagan pirpirash",
    },
    roadmapHeading: "Grant va mahsulot yo'l xaritasi",
    roadmapSubtitle: "Jonli Windows versiyasidan lokal Phone Sync v2 gacha aniq bosqichlar.",
    statusLabels: {
      live: "Ishlamoqda",
      next: "Keyingi",
      planned: "Rejada",
      future: "Kelajak",
    },
  },
  faq: {
    title: "Ko'p beriladigan savollar",
    subtitle: "Maxfiylik, o'yin va qo'ng'iroqlar, Phone Sync v2 va litsenziya bo'yicha aniq javoblar.",
    items: [
      {
        id: "local-privacy",
        question: "EyeKoa ekranim yoki foydalanish ma'lumotlarimni bulutga yuboradimi?",
        answer:
          "Yo'q. EyeKoa desktop 100% lokal ishlaydi: telemetriya yo'q, ekran yozuvi yo'q va akkaunt talab qilinmaydi. Phone Sync v2 ham qurilmalarni lokal Wi-Fi orqali bog'laydi.",
      },
      {
        id: "games-calls",
        question: "Tanaffuslar o'yinlar, Zoom yoki Google Meet qo'ng'iroqlarini bo'lib qo'yadimi?",
        answer:
          "Aqlli pauza to'liq ekranli ilovalar va faol qo'ng'iroqlarni aniqlab, jim kutadi. VS Code, Cursor va Figma kabi muhitlarda eslatma fokusni olmasdan Dynamic Island kapsulasida chiqadi.",
      },
      {
        id: "phone-sync-timeline",
        question: "Android va iOS Phone Sync v2 qachon chiqadi?",
        answer:
          `Windows ${t.winVersion} bugun mavjud. macOS imzolangan versiyasi ${t.macosTarget} ga, Android va iOS Phone Sync v2 esa ${t.mobileTarget} ga rejalashtirilgan.`,
      },
      {
        id: "pricing-google-pay",
        question: "EyeKoa narxi qancha va Google Pay / Apple Pay ishlaydimi?",
        answer:
          `EyeKoa Desktop abadiy bepul. Companion Pro (Phone Sync v2 va qo'shimchalar) bir martalik ${t.proPrice} Early Bird litsenziya sifatida rejalashtirilgan. To'lovlar yoqilgach Paddle Express Checkout orqali Google Pay, Apple Pay va kartalar qabul qilinadi.`,
      },
      {
        id: "refund-policy",
        question: "Companion Pro uchun pulni qaytarish siyosati qanday?",
        answer:
          `Barcha Companion Pro xaridlari ${t.refundDays} kunlik qaytarish siyosati bilan himoyalangan. Chekingiz bilan ${t.contactEmail} manziliga yozsangiz, tezda hal qilib beramiz.`,
      },
    ],
  },
  finalCta: {
    title: "Ko'zingizga bugunoq sokin ritm bering",
    subtitle:
      "Windows uchun bir daqiqadan kam vaqtda bepul boshlang yoki Phone Sync v2 chiqishidan oldin Early Bird taklifini ko'ring.",
    primaryCta: `Windows ${t.winVersion} yuklab olish`,
    secondaryCta: "Narxlar va Early Bird",
    waitlistNote: "Quyida Early Bird xabarnomalariga yoziling — spamsiz, istalgan vaqtda bekor qilish mumkin.",
    koaAlt: "Yuklab olish kartasi ustidan sokin mo'ralayotgan Koa",
  },
};
