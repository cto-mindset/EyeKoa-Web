// Uzbek copy for /ecosystem, /download, and /pricing pages using siteConfig tokens.
import type { PagesDictionary } from "@/lib/i18n/pages.types";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";
import { privacyUz, termsUz } from "@/lib/i18n/legal.uz";

export const pagesUz: PagesDictionary = {
  ecosystem: {
    eyebrow: "Ekotizim va fan",
    title: "Kompyuter va telefon uchun yagona sokin ritm",
    subtitle:
      "EyeKoa yengil Rust desktop ilovasini lokal Wi-Fi mobil sinxronizatsiyasi bilan birlashtiradi — monitordan dam olish 20 soniyalik telefon aylantirishga aylanib ketmaydi.",
    archHeading: "Lokal Wi-Fi Sync arxitekturasi",
    archSubtitle:
      "Juftlashuv to'g'ridan-to'g'ri lokal tarmog'ingizda sodir bo'ladi. Bulut serveri yo'q, majburiy akkaunt yo'q va ekran mazmuni xonadan chiqmaydi.",
    diagramAriaLabel:
      "Desktop Tauri v2 + Rust, Lokal Wi-Fi Pairing (Bulutsiz) va Mobile Companion Shield Lock o'rtasidagi arxitektura diagrammasi",
    diagramNodes: {
      desktopTitle: "Desktop Hamroh",
      desktopSub: `Tauri v2 + Rust · ${t.winSize} o'rnatgich · ${t.winRam} bo'sh RAM`,
      desktopBadge: `${t.winVersion} Tayyor`,
      linkTitle: "Lokal Wi-Fi ulanishi",
      linkSub: "LAN ichida to'g'ridan-to'g'ri tanaffus signallari",
      linkBadge: "Bulutsiz",
      mobileTitle: "Mobil Hamroh",
      mobileSub: "Shield Lock Android va iOS'da tanaffusni sokin saqlaydi",
      mobileBadge: "Ilova qalqoni",
      mobileApps: "Instagram · Telegram · TikTok · YouTube",
    },
    comparisonHeading: "Oddiy desktop taymerlari va EyeKoa ekotizimi",
    comparisonSubtitle:
      "Oddiy eslatmalar qayerda to'xtashini va qurilmalararo ko'z himoyasi qayerdan boshlanishini halol taqqoslash.",
    colCriterion: "Imkoniyat",
    colDesktopTimers: "Oddiy taymerlar",
    colEyeKoa: "EyeKoa ekotizimi",
    comparisonRows: [
      {
        criterion: "IDE Dynamic Island",
        desktopTimers: "Ko'pincha klaviatura fokusini modal oyna bilan tortib oladi",
        eyekoa: "Yuqori markazdagi kapsula kod yozish oqimini buzmaydi",
      },
      {
        criterion: "O'yin / qo'ng'iroqda Aqlli pauza",
        desktopTimers: "Zoom, Meet yoki o'yin paytida qo'lda o'chirish kerak",
        eyekoa: "Faol qo'ng'iroq va to'liq ekranli ilovalarda jim kutadi",
      },
      {
        criterion: "Phone Sync (doomscrolling'ga qarshi)",
        desktopTimers: "Yo'q — kompyuter qulflanadi, telefon esa ochiq qoladi",
        eyekoa: `Lokal Wi-Fi Shield Lock (${t.mobileTarget} rejada)`,
      },
      {
        criterion: "100% lokal maxfiylik",
        desktopTimers: "Ko'pincha bulutli akkaunt yoki sinxronizatsiya so'raydi",
        eyekoa: "Lokal xotira, nol telemetriya va akkauntsiz ishlaydi",
      },
      {
        criterion: "Native Rust yengilligi",
        desktopTimers: "Og'ir Electron ilovalar 150 MB+ RAM ishlatishi mumkin",
        eyekoa: `Tauri v2 + Rust: ${t.winSize} o'rnatgich, ${t.winRam} RAM`,
      },
    ],
    scienceHeading: "Klinik va ilmiy asos",
    scienceBody:
      "Amerika Oftalmologiya Akademiyasi 20-20-20 odatini tavsiya qiladi: har 20 daqiqada 20 soniya davomida kamida 6 metr (20 fut) uzoqqa qarang. Ilmiy tadqiqotlar ekranda uzoq ishlaganda ko'z pirpirashi kamayishi va to'liq bo'lmasligini qayd etgan.",
    scienceDisclaimer:
      "EyeKoa tan olingan ergonomik odatlarni sokin eslatmalarga aylantiradi. U tibbiy qurilma emas va tashxis yoki davolash da'vosini bermaydi.",
    sources: {
      aao: "AAO — Kompyuter, raqamli ekranlar va ko'z charchog'i (20-20-20)",
      blinkRate: "Patel va boshq. (1991) — ekranda pirpirash tezligi",
      incompleteBlinks: "Portello va boshq. (2013) — to'liq bo'lmagan pirpirashlar",
    },
    galleryHeading: "Haqiqiy EyeKoa interfeysi ichida",
    gallerySubtitle:
      "Tungi dasturlash va kunduzgi ishda ko'zni qamashtirmaydigan evkalipt shisha yuzalari.",
    galleryItems: [
      {
        id: "phone-sync",
        title: "Phone Sync juftlashuvi",
        caption: "Lokal Wi-Fi orqali smartfonni ulang va ijtimoiy ilovalar tanaffusda birga dam olsin.",
        alt: "EyeKoa Phone Sync ekrani: lokal Wi-Fi juftlashuvi va ilova qalqonlari",
      },
      {
        id: "smart-pause",
        title: "Aqlli pauza qoidalari",
        caption: "To'liq ekranli o'yinlar, video qo'ng'iroqlar va ekran ulashishda jim chetga chiqadi.",
        alt: "EyeKoa Aqlli pauza ekrani: qo'ng'iroq va o'yinlarni aniqlash",
      },
      {
        id: "strict-mode",
        title: "Qat'iylik rejimlari",
        caption: "Mild, 5 soniya bosib o'tkaziladigan Strict yoki Uncompromising rejimini tanlang.",
        alt: "EyeKoa Qat'iy rejim sozlamalari ekrani",
      },
      {
        id: "statistics",
        title: "Lokal statistika",
        caption: "Bajarilgan tanaffuslar tarixi telemetriyasiz faqat o'z qurilmangizda saqlanadi.",
        alt: "EyeKoa lokal statistika ekrani",
      },
    ],
    ctaTitle: "Sokinroq tanaffuslarni sinashga tayyormisiz?",
    ctaSubtitle: `${t.brandName} Desktop ilovasini Windows (${t.winVersion}) uchun bepul o'rnating yoki Early Bird taklifini ko'ring.`,
    ctaPrimary: `Yuklab olish ${t.winVersion}`,
    ctaSecondary: "Narxlarni ko'rish",
  },
  download: {
    eyebrow: "Yuklab olish markazi",
    title: "EyeKoa'ni qurilmangizga o'rnating",
    subtitle:
      "Operatsion tizimni avtomatik aniqlovchi yuklab olish markazi. Bugun Windows'da bepul boshlang va keyingi relizlarni kuzating.",
    detectedBadge: "Qurilmangiz uchun tavsiya etiladi",
    liveBadge: "Mavjud",
    upcomingBadge: "Tez kunda",
    sizeLabel: "O'rnatgich",
    ramLabel: "Bo'sh RAM",
    versionLabel: "Versiya",
    releasedLabel: "Chiqqan sana",
    downloadWindowsBtn: `Windows ${t.winVersion} yuklab olish`,
    unavailableLabel: "Tez kunda",
    shaLabel: "SHA-256 nazorat summasi",
    copySha: "SHA-256 nusxalash",
    copiedSha: "Nusxalandi",
    copyShaError: "Almashuv buferi yopiq — qo'lda belgilab nusxalang.",
    smartScreenTitle: "Windows SmartScreen eslatmasi (ilk reliz)",
    smartScreenBody:
      `Ushbu ilk reliz hali EV sertifikati bilan imzolanmagani sabab Windows Defender SmartScreen 'Unknown publisher' ogohlantirishini ko'rsatishi mumkin. Manba ${t.domain} ekanini tekshirgach More info → Run anyway tugmasini tanlang.`,
    notifyAnchorLabel: "Reliz kutish ro'yxatiga o'tish",
    waitlistHeading: "macOS, Android va iOS uchun reliz xabarnomalari",
    waitlistSubtitle:
      "Akkauntsiz va spamsiz — platformangiz uchun imzolangan macOS yoki Phone Sync v2 tayyor bo'lganda bitta xat yuboramiz.",
    waitlistSlotNote:
      `Interaktiv kutish ro'yxati formasi keyingi yangilanishda shu yerda ishga tushadi. Hozircha ${t.contactEmail} manziliga yozishingiz mumkin.`,
    waitlistEmailLabel: "Bevosita aloqa",
    platforms: {
      windows: {
        name: "Windows",
        tagline: "Native Tauri v2 + Rust desktop ilovasi (x64).",
        statusLabel: "Ishlamoqda",
        etaNote: `Chiqqan: ${t.winReleasedAt}`,
      },
      macos: {
        name: "macOS",
        tagline: "Apple Silicon va Intel uchun notarial tasdiqlangan reliz.",
        statusLabel: "Rejada",
        etaNote: `Mo'ljal: ${t.macosTarget}`,
      },
      android: {
        name: "Android",
        tagline: "Lokal Wi-Fi Phone Sync va Shield Lock hamrohi.",
        statusLabel: "Rejada",
        etaNote: `Mo'ljal: ${t.mobileTarget}`,
      },
      ios: {
        name: "iOS",
        tagline: "Sokin tanaffus oynasi va Screen Time hamroh sinxronizatsiyasi.",
        statusLabel: "Rejada",
        etaNote: `Mo'ljal: ${t.mobileTarget}`,
      },
    },
    changelogHeading: "O'zgarishlar jurnali",
    changelogSubtitle: "Har bir chiqarilgan EyeKoa versiyasi bo'yicha shaffof qaydlar.",
    changelog: [
      {
        version: t.winVersion,
        date: t.winReleasedAt,
        badge: "Ilk ochiq reliz",
        highlights: [
          `Yixcham ${t.winSize} native Rust/Tauri o'rnatgich, o'rtacha ${t.winRam} RAM.`,
          "IDE va muharrirlar uchun fokusni olmaydigan Dynamic Island kapsulasi.",
          "To'liq ekranli o'yin va video qo'ng'iroqlar uchun Aqlli pauza.",
          "Uchta qat'iylik rejimi: Mild, Strict (5s bosib turish) va Uncompromising.",
          "Oflayn 6 ta ko'zga qulay shrift hamda Eucalyptus Dark va Soft Light mavzulari.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "Shaffof narxlar",
    title: "Bepul desktop asos. Bir martalik Companion Pro.",
    subtitle:
      "Yashirin obunalar yo'q. EyeKoa Desktop abadiy bepul qoladi, Phone Sync v2 chiqqanda esa bir martalik litsenziya bilan yangilanishi mumkin.",
    free: {
      name: "EyeKoa Desktop",
      badge: "Abadiy bepul",
      billingLabel: "Kartasiz · Akkauntsiz",
      description: "Kompyuterda kod yozish, dizayn va o'qish paytida sokin 20-20-20 tanaffuslari uchun barcha asosiy vositalar.",
      features: [
        "Fokusni buzmaydigan Dynamic Island kapsulasi",
        "O'yinlar va video qo'ng'iroqlar uchun Aqlli pauza",
        "Mild, Strict (5s) va Uncompromising rejimlari",
        "6 ta oflayn ko'zga qulay shrift va 2 ta mavzu",
        "Nol telemetriya bilan 100% lokal xotira",
      ],
      cta: `Bepul yuklab olish (${t.winVersion})`,
    },
    pro: {
      name: "Companion Pro",
      badge: "Early Bird · Bir martalik",
      billingLabel: `Bir martalik litsenziya · ${t.refundDays} kun qaytarish`,
      description:
        "Bulut serverisiz telefoningiz ham ish kompyuteringiz bilan birga dam olishi uchun qurilmalararo himoya.",
      features: [
        "EyeKoa Desktop Free'dagi barcha imkoniyatlar",
        "Lokal Wi-Fi orqali Android va iOS Phone Sync v2",
        "Instagram, Telegram, TikTok va YouTube uchun Shield Lock",
        "Ulangan shaxsiy qurilmalaringiz uchun yagona litsenziya",
        `${t.refundDays} kunlik shaffof pulni qaytarish kafolati`,
      ],
      cta: "Early Bird ruxsatini band qilish",
    },
    expressBadgeTitle: "Paddle Billing orqali Express Checkout",
    expressBadgeNote:
      "Jonli to'lov yoqilganda Paddle Billing bizning Merchant of Record sifatida ishlaydi: tezkor hamyon to'lovlari va soliq cheklari karta ma'lumotlarini EyeKoa'da saqlamasdan bajariladi.",
    paymentMethods: {
      googlePay: "Google Pay",
      applePay: "Apple Pay",
      cards: "Bank kartalari",
      mor: "Paddle Billing MoR",
    },
    previewNoticeTitle: "Early Bird oldindan ko'rish rejimi",
    previewNoticeBody:
      `Jonli to'lov Phone Sync v2 (${t.mobileTarget}) bilan birga ochiladi. Bugun sizdan pul yechilmaydi — reliz kutish ro'yxatiga yoziling yoki ${t.contactEmail} manziliga yozing.`,
    previewNoticeCta: "Kutish ro'yxatiga o'tish",
    previewNoticeContactLabel: `${t.contactEmail} ga yozish`,
    liveCheckoutHint: "Paddle Billing orqali tezkor to'lov faol.",
    faqHeading: "To'lov va litsenziya savollari",
    faqSubtitle: "Paddle Billing, Express Checkout va qaytarish siyosati bo'yicha aniq javoblar.",
    faq: [
      {
        id: "one-time",
        question: `Companion Pro (${t.proPrice}) haqiqatan bir martalik to'lovmi?`,
        answer:
          `Ha. Early Bird Companion Pro v2 qurilmalararo Phone Sync funksiyalari uchun oylik to'lovsiz ${t.proPrice} bir martalik litsenziya sifatida rejalashtirilgan.`,
      },
      {
        id: "wallets",
        question: "Google Pay va Apple Pay ishlaydimi?",
        answer:
          "Ha. Jonli to'lov yoqilganda Paddle Billing Express Checkout qo'llab-quvvatlanadigan Android/Chrome qurilmalarida Google Pay, iOS/Safari'da esa Apple Pay hamda kartalarni avtomatik ko'rsatadi.",
      },
      {
        id: "paddle-mor",
        question: "To'lovlar va cheklarni kim qayta ishlaydi?",
        answer:
          "Paddle Billing bizning Merchant of Record sifatida to'lov xavfsizligi, soliq hisobi va cheklarni boshqaradi. EyeKoa karta raqamlariga tegmaydi.",
      },
      {
        id: "refunds",
        question: `${t.refundDays} kunlik qaytarish siyosati qanday ishlaydi?`,
        answer:
          `Xariddan so'ng ${t.refundDays} kun ichida ${t.contactEmail} manziliga buyurtma emaili yoki Paddle tranzaksiya ID raqamini yuboring — mablag' asl to'lov usuliga qaytariladi.`,
      },
    ],
  },
  privacy: privacyUz,
  terms: termsUz,
};