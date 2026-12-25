// Russian copy for /ecosystem, /download, and /pricing pages using siteConfig tokens.
import type { PagesDictionary } from "@/lib/i18n/pages.types";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";
import { privacyRu, termsRu } from "@/lib/i18n/legal.ru";

export const pagesRu: PagesDictionary = {
  ecosystem: {
    eyebrow: "Экосистема и наука",
    title: "Один спокойный ритм для ПК и смартфона",
    subtitle:
      "EyeKoa объединяет лёгкое приложение на Rust с локальной синхронизацией по Wi-Fi, чтобы отдых от монитора не превращался в 20 секунд ленты на телефоне.",
    archHeading: "Архитектура локального Wi-Fi Sync",
    archSubtitle:
      "Сопряжение работает напрямую в вашей домашней или офисной сети. Без облачного сервера, обязательных аккаунтов и передачи содержимого экрана.",
    diagramAriaLabel:
      "Схема архитектуры: Desktop Tauri v2 + Rust соединён через Local Wi-Fi Pairing (без облака) с Mobile Companion Shield Lock",
    diagramNodes: {
      desktopTitle: "Десктоп-компаньон",
      desktopSub: `Tauri v2 + Rust · ${t.winSize} установщик · ${t.winRam} в простое`,
      desktopBadge: `${t.winVersion} Доступно`,
      linkTitle: "Локальный Wi-Fi",
      linkSub: "Прямые сигналы паузы внутри LAN",
      linkBadge: "Без облака",
      mobileTitle: "Мобильный компаньон",
      mobileSub: "Shield Lock спокойно держит паузу на Android и iOS",
      mobileBadge: "Щит приложений",
      mobileApps: "Instagram · Telegram · TikTok · YouTube",
    },
    comparisonHeading: "Обычные таймеры vs. экосистема EyeKoa",
    comparisonSubtitle:
      "Честное сравнение того, где заканчиваются простые напоминания и начинается защита зрения на двух экранах.",
    colCriterion: "Критерий",
    colDesktopTimers: "Обычные таймеры",
    colEyeKoa: "Экосистема EyeKoa",
    comparisonRows: [
      {
        criterion: "IDE Dynamic Island",
        desktopTimers: "Часто забирают фокус клавиатуры модальным окном",
        eyekoa: "Неблокирующая капсула сверху сохраняет поток кода",
      },
      {
        criterion: "Умная пауза в играх и звонках",
        desktopTimers: "Ручная отсрочка во время Zoom, Meet или игр",
        eyekoa: "Автоматически молчит в звонках и полноэкранных играх",
      },
      {
        criterion: "Phone Sync против думскроллинга",
        desktopTimers: "Нет — ПК блокируется, а смартфон остаётся открытым",
        eyekoa: `Локальный Wi-Fi Shield Lock (план ${t.mobileTarget})`,
      },
      {
        criterion: "Локальная приватность",
        desktopTimers: "Часто требуют аккаунт и облачную синхронизацию",
        eyekoa: "100% локальное хранение, ноль телеметрии и аккаунтов",
      },
      {
        criterion: "Нативный вес на Rust",
        desktopTimers: "Тяжёлые Electron-сборки нередко занимают 150 MB+ RAM",
        eyekoa: `Tauri v2 + Rust: ${t.winSize} и ${t.winRam} в простое`,
      },
    ],
    scienceHeading: "Клиническая и научная опора",
    scienceBody:
      "Американская академия офтальмологии рекомендует правило 20-20-20: каждые 20 минут переводить взгляд на объект примерно в 6 метрах (20 футах) на 20 секунд. Научные публикации также фиксируют снижение частоты и полноты моргания при длительной работе за экранами.",
    scienceDisclaimer:
      "EyeKoa переводит проверенные эргономические привычки в спокойные напоминания. Это инструмент заботы о комфорте, не медицинский прибор.",
    sources: {
      aao: "AAO — Компьютеры, цифровые устройства и напряжение глаз (20-20-20)",
      blinkRate: "Patel et al. (1991) — частота моргания при работе за экраном",
      incompleteBlinks: "Portello et al. (2013) — неполные моргания за компьютером",
    },
    galleryHeading: "Внутри реального интерфейса EyeKoa",
    gallerySubtitle:
      "Спокойные эвкалиптовые поверхности без резкого блеска для ночного кода и дневной работы.",
    galleryItems: [
      {
        id: "phone-sync",
        title: "Сопряжение Phone Sync",
        caption: "Подключите смартфон по локальному Wi-Fi, чтобы ленты паузились вместе с ПК.",
        alt: "Интерфейс Phone Sync EyeKoa с локальным сопряжением по Wi-Fi и щитом приложений",
      },
      {
        id: "smart-pause",
        title: "Правила Умной паузы",
        caption: "Тихо отступает во время полноэкранных игр, видеозвонков и показа экрана.",
        alt: "Экран правил Умной паузы EyeKoa для звонков и полноэкранных приложений",
      },
      {
        id: "strict-mode",
        title: "Режимы строгости",
        caption: "Выберите Mild, удержание 5 секунд Strict или бескомпромиссный Uncompromising.",
        alt: "Экран настроек строгого режима EyeKoa",
      },
      {
        id: "statistics",
        title: "Локальная статистика",
        caption: "Спокойный учёт завершённых пауз хранится только на вашем компьютере без телеметрии.",
        alt: "Экран локальной статистики завершённых перерывов EyeKoa",
      },
    ],
    ctaTitle: "Готовы к более спокойным перерывам?",
    ctaSubtitle: `Установите ${t.brandName} Desktop бесплатно на Windows (${t.winVersion}) или изучите предложение Companion Pro Early Bird.`,
    ctaPrimary: `Скачать ${t.winVersion}`,
    ctaSecondary: "Смотреть цены",
  },
  download: {
    eyebrow: "Центр загрузок",
    title: "Установите EyeKoa на своё устройство",
    subtitle:
      "Загрузки с определением ОС и лёгкой производительностью Rust. Начните бесплатно на Windows уже сегодня и следите за новыми сборками.",
    detectedBadge: "Рекомендуется для вашего устройства",
    liveBadge: "Доступно",
    upcomingBadge: "Скоро",
    sizeLabel: "Установщик",
    ramLabel: "Память в простое",
    versionLabel: "Версия",
    releasedLabel: "Релиз",
    downloadWindowsBtn: `Скачать для Windows ${t.winVersion}`,
    unavailableLabel: "Скоро",
    shaLabel: "Контрольная сумма SHA-256",
    copySha: "Копировать SHA-256",
    copiedSha: "Скопировано",
    copyShaError: "Буфер обмена недоступен — скопируйте вручную.",
    smartScreenTitle: "Уведомление Windows SmartScreen (ранняя сборка)",
    smartScreenBody:
      `Эта ранняя сборка пока не подписана сертификатом EV, поэтому Windows Defender SmartScreen может показать предупреждение «Unknown publisher». Выбирайте More info → Run anyway только после проверки источника ${t.domain}.`,
    notifyAnchorLabel: "Перейти к листу ожидания",
    waitlistHeading: "Уведомления о релизах macOS, Android и iOS",
    waitlistSubtitle:
      "Без аккаунтов и спама — одно короткое письмо, когда выйдет нотаризованная сборка macOS или Phone Sync v2.",
    waitlistSlotNote:
      `Интерактивная форма листа ожидания подключится здесь на следующем этапе. Пока вы можете написать напрямую на ${t.contactEmail}.`,
    waitlistEmailLabel: "Прямой контакт",
    platforms: {
      windows: {
        name: "Windows",
        tagline: "Нативное приложение Tauri v2 + Rust (x64).",
        statusLabel: "Доступно",
        etaNote: `Выпуск ${t.winReleasedAt}`,
      },
      macos: {
        name: "macOS",
        tagline: "Сборки для Apple Silicon и Intel с нотаризацией.",
        statusLabel: "В плане",
        etaNote: `Ориентир: ${t.macosTarget}`,
      },
      android: {
        name: "Android",
        tagline: "Компаньон Phone Sync по Wi-Fi и Shield Lock.",
        statusLabel: "В плане",
        etaNote: `Ориентир: ${t.mobileTarget}`,
      },
      ios: {
        name: "iOS",
        tagline: "Зеркало спокойных пауз и интеграция Screen Time.",
        statusLabel: "В плане",
        etaNote: `Ориентир: ${t.mobileTarget}`,
      },
    },
    changelogHeading: "Примечания к релизам",
    changelogSubtitle: "Прозрачный список изменений для каждого опубликованного выпуска.",
    changelog: [
      {
        version: t.winVersion,
        date: t.winReleasedAt,
        badge: "Первый публичный релиз",
        highlights: [
          `Компактный установщик ${t.winSize} на Rust/Tauri, около ${t.winRam} в простое.`,
          "Неблокирующая капсула Dynamic Island для IDE и редакторов кода.",
          "Умная пауза для полноэкранных игр и видеозвонков.",
          "Три режима строгости: Mild, Strict (удержание 5с) и Uncompromising.",
          "Шесть офлайн-шрифтов и темы Eucalyptus Dark / Soft Light.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "Прозрачные цены",
    title: "Бесплатный десктоп. Разовый Companion Pro.",
    subtitle:
      "Без навязанных подписок и скрытых платежей. EyeKoa Desktop бесплатен навсегда, а Phone Sync v2 откроется разовой лицензией.",
    free: {
      name: "EyeKoa Desktop",
      badge: "Бесплатно навсегда",
      billingLabel: "Без карты · Без аккаунта",
      description: "Всё необходимое для спокойных перерывов 20-20-20 за компьютером.",
      features: [
        "Неблокирующий Dynamic Island для перерывов",
        "Умная пауза для полноэкранных игр и звонков",
        "Режимы Mild, Strict (5с) и Uncompromising",
        "6 встроенных офлайн-шрифтов и 2 темы",
        "100% локальное хранение без телеметрии",
      ],
      cta: `Скачать бесплатно (${t.winVersion})`,
    },
    pro: {
      name: "Companion Pro",
      badge: "Early Bird · Разовая оплата",
      billingLabel: `Разовая лицензия · возврат ${t.refundDays} дней`,
      description:
        "Кросс-девайс защита, чтобы смартфон отдыхал одновременно с рабочим ПК без облачных серверов.",
      features: [
        "Всё, что входит в EyeKoa Desktop Free",
        "Phone Sync v2 для Android и iOS по локальному Wi-Fi",
        "Shield Lock для Instagram, Telegram, TikTok и YouTube",
        "Личная лицензия для ваших сопряжённых устройств",
        `Простая гарантия возврата ${t.refundDays} дней`,
      ],
      cta: "Забронировать Early Bird",
    },
    expressBadgeTitle: "Express Checkout через Paddle Billing",
    expressBadgeNote:
      "После запуска оплаты Paddle Billing выступит как Merchant of Record: экспресс-кошельки и налоговые чеки работают без хранения данных карт на стороне EyeKoa.",
    paymentMethods: {
      googlePay: "Google Pay",
      applePay: "Apple Pay",
      cards: "Банковские карты",
      mor: "Paddle Billing MoR",
    },
    previewNoticeTitle: "Режим Early Bird Preview",
    previewNoticeBody:
      `Живая оплата откроется вместе с Phone Sync v2 (${t.mobileTarget}). Сегодня списаний нет — оставьте заявку в листе ожидания или напишите на ${t.contactEmail}.`,
    previewNoticeCta: "Перейти к листу ожидания",
    previewNoticeContactLabel: `Написать на ${t.contactEmail}`,
    liveCheckoutHint: "Экспресс-оплата работает через Paddle Billing.",
    faqHeading: "Вопросы об оплате и лицензиях",
    faqSubtitle: "Прямые ответы о Paddle Billing, Express Checkout и возвратах.",
    faq: [
      {
        id: "one-time",
        question: `Companion Pro (${t.proPrice}) — это действительно разовая оплата?`,
        answer:
          `Да. Early Bird Companion Pro задуман как разовая лицензия ${t.proPrice} для функций Phone Sync v2 без ежемесячных списаний.`,
      },
      {
        id: "wallets",
        question: "Будут ли поддерживаться Google Pay и Apple Pay?",
        answer:
          "Да. После запуска оплаты Paddle Billing Express Checkout автоматически покажет Google Pay на поддерживаемых Android/Chrome и Apple Pay на iOS/Safari наряду с картами.",
      },
      {
        id: "paddle-mor",
        question: "Кто обрабатывает платежи и чеки?",
        answer:
          "Paddle Billing действует как Merchant of Record: отвечает за безопасность платежей, расчёт налогов и чеки. EyeKoa не получает данные карт.",
      },
      {
        id: "refunds",
        question: `Как работает возврат в течение ${t.refundDays} дней?`,
        answer:
          `Отправьте email заказа или ID транзакции Paddle на ${t.contactEmail} в течение ${t.refundDays} дней — мы оформим полный возврат на исходный способ оплаты.`,
      },
    ],
  },
  privacy: privacyRu,
  terms: termsRu,
};