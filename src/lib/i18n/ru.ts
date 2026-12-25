// Russian UI dictionary for EyeKoa-Web shared layout, metadata, and bootstrap shell.
import type { Dictionary } from "@/lib/i18n/types";
import { landingRu } from "@/lib/i18n/landing.ru";
import { pagesRu } from "@/lib/i18n/pages.ru";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";
import { waitlistRu } from "@/lib/i18n/waitlist";

export const ru: Dictionary = {
  meta: {
    siteName: t.brandName,
    defaultTitle: `${t.brandName} — Отдых для глаз. Не только для экрана.`,
    defaultDescription:
      "Спокойный 20-20-20 помощник на Rust с неблокирующим Dynamic Island для редакторов кода и локальной синхронизацией Phone Sync по Wi-Fi против думскроллинга.",
  },
  nav: {
    homeLabel: `Главная страница ${t.brandName}`,
    ecosystem: "Экосистема",
    download: "Скачать",
    pricing: "Цены",
    account: "Кабинет",
    downloadCta: `Скачать ${t.winVersion}`,
    themeToLight: "Переключить на светлую тему Soft Light",
    themeToDark: "Переключить на тёмную тему Eucalyptus Dark",
    openMenu: "Открыть меню навигации",
    closeMenu: "Закрыть меню навигации",
    languageLabel: "Язык",
  },
  footer: {
    tagline: "Спокойный 20-20-20 помощник для защиты зрения и глубокого фокуса на ПК и смартфоне.",
    productHeading: "Продукт",
    legalHeading: "Доверие и право",
    contactHeading: "Контакты",
    ecosystem: "Экосистема и Sync",
    download: "Центр загрузок",
    pricing: "Цены",
    account: "Личный кабинет",
    privacy: "Хартия приватности",
    terms: "Условия и возврат",
    refundSummary: `Политика возврата ${t.refundDays} дней для лицензий Companion Pro.`,
    operatorLine: `Управляется командой ${t.operatorName} (${t.operatorCountry}).`,
    rights: `Copyright © 2026 ${t.brandName}. Все права защищены.`,
    scienceNote: "Опирается на рекомендации AAO 20-20-20 и исследования частоты моргания.",
  },
  notFound: {
    eyebrow: "404 · Страница не найдена",
    title: "Эта тропа увела за пределы эвкалиптового сада",
    description:
      `Запрошенная страница не существует или была перемещена. Вернитесь на главную ${t.brandName} или перейдите к загрузкам.`,
    primaryCta: "На главную",
    secondaryCta: "Открыть загрузки",
  },
  heroShell: {
    badge: `${t.brandName} ${t.winVersion} · Для Windows`,
    title: "Отдых для глаз. Не только для экрана.",
    subtitle:
      "Спокойный 20-20-20 помощник на Rust. Мягкие перерывы, неблокирующий Dynamic Island для IDE и будущая локальная синхронизация Phone Sync по Wi-Fi.",
    primaryCta: "Скачать для Windows",
    secondaryCta: "Изучить экосистему",
    meta: `${t.winSize} установщик · ${t.winRam} RAM · 100% локально · Без аккаунта`,
  },
  roadmap: {
    windows: {
      title: `Windows ${t.winVersion} уже доступна`,
      summary: "Нативное приложение Rust/Tauri с Dynamic Island, Умной паузой и 6 комфортными шрифтами.",
    },
    macos: {
      title: "macOS Native и подписанные обновления",
      summary: "Сборки для Apple Silicon и Intel с нотаризацией и тихим автообновлением.",
    },
    mobile: {
      title: "Android и iOS Phone Sync v2",
      summary: "Локальное сопряжение по Wi-Fi, спокойно скрывающее Instagram, Telegram, TikTok и YouTube в перерыв.",
    },
    enterprise: {
      title: "Забота о зрении для команд",
      summary: "Приватные пакеты развёртывания и настройки эргономики для инженерных команд.",
    },
  },
  common: {
    live: "Доступно",
    comingSoon: "Скоро",
    skipToContent: "Перейти к основному содержимому",
    localLabel: "100% локально",
  },
  landing: landingRu,
  pages: pagesRu,
  waitlist: waitlistRu,
};
