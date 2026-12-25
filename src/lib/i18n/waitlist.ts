// Localized waitlist form, error feedback, and Early Bird reservation modal copy (en, uz, ru).
import type { Locale } from "@/lib/i18n/config";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";

export type WaitlistPlatform = "windows" | "macos" | "android" | "ios" | "all";

export interface WaitlistCopy {
  emailLabel: string;
  emailPlaceholder: string;
  platformLabel: string;
  platforms: Record<WaitlistPlatform, string>;
  submitLabel: string;
  submittingLabel: string;
  privacyNote: string;
  successTitle: string;
  successBody: string;
  errors: {
    invalidEmail: string;
    invalidJson: string;
    rateLimited: string;
    rateLimitedWait: string;
    notConfigured: string;
    upstreamUnavailable: string;
    networkError: string;
  };
  contactLinkLabel: string;
  modal: {
    badge: string;
    title: string;
    description: string;
    priceLabel: string;
    paymentNote: string;
    closeLabel: string;
    directContactLabel: string;
  };
}

export const waitlistEn: WaitlistCopy = {
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  platformLabel: "Primary platform",
  platforms: {
    all: "All platforms (Early Bird)",
    windows: "Windows desktop",
    macos: "macOS (Apple Silicon & Intel)",
    android: "Android Phone Sync v2",
    ios: "iOS Phone Sync v2",
  },
  submitLabel: "Join waitlist",
  submittingLabel: "Saving...",
  privacyNote: "One concise release email only. Zero spam, zero account required.",
  successTitle: "You are on the list",
  successBody: "Thanks for reserving early access. We will only email you when your selected release is ready.",
  errors: {
    invalidEmail: "Please enter a valid email address (max 254 characters).",
    invalidJson: "We could not read your request. Please refresh and try again.",
    rateLimited: "Too many attempts. Please wait a moment and try again.",
    rateLimitedWait: "Too many attempts. Please wait {seconds}s and try again.",
    notConfigured:
      "Automated waitlist sign-up is temporarily offline on this deployment. Please email us directly below so we do not miss your note.",
    upstreamUnavailable:
      "We could not save your request right now because the waitlist service is unreachable. Please try again shortly or email us directly.",
    networkError:
      "Connection interrupted before saving. Check your connection and try again, or email us directly.",
  },
  contactLinkLabel: `Email ${t.contactEmail}`,
  modal: {
    badge: "Early Bird Preview",
    title: "Reserve Companion Pro Early Bird",
    description:
      `Companion Pro is planned as a ${t.proPrice} one-time license launching alongside Phone Sync v2. No card is charged today.`,
    priceLabel: `${t.proPrice} one-time · ${t.refundDays}-day refund policy`,
    paymentNote:
      "When live billing activates, Paddle Billing Express Checkout will support Google Pay, Apple Pay, and major cards.",
    closeLabel: "Close Early Bird modal",
    directContactLabel: `Questions? Email ${t.contactEmail}`,
  },
};

export const waitlistUz: WaitlistCopy = {
  emailLabel: "Elektron pochta manzili",
  emailPlaceholder: "siz@example.com",
  platformLabel: "Asosiy platforma",
  platforms: {
    all: "Barcha platformalar (Early Bird)",
    windows: "Windows desktop",
    macos: "macOS (Apple Silicon va Intel)",
    android: "Android Phone Sync v2",
    ios: "iOS Phone Sync v2",
  },
  submitLabel: "Kutish ro'yxatiga qo'shilish",
  submittingLabel: "Saqlanmoqda...",
  privacyNote: "Faqat reliz haqida bitta qisqa xat. Spamsiz, akkauntsiz.",
  successTitle: "Ro'yxatga qo'shildingiz",
  successBody: "Rahmat! Tanlangan platforma relizi tayyor bo'lganda sizga birinchi bo'lib xabar beramiz.",
  errors: {
    invalidEmail: "Iltimos, to'g'ri email manzil kiriting (ko'pi bilan 254 belgi).",
    invalidJson: "So'rovni o'qib bo'lmadi. Sahifani yangilab qayta urinib ko'ring.",
    rateLimited: "Juda ko'p urinish bo'ldi. Biroz kutib qayta urinib ko'ring.",
    rateLimitedWait: "Juda ko'p urinish bo'ldi. {seconds} soniya kutib qayta urinib ko'ring.",
    notConfigured:
      "Avtomatik kutish ro'yxati bu muhitda hozircha ulanmagan. Xabaringiz yo'qolmasligi uchun bizga to'g'ridan-to'g'ri email yozing.",
    upstreamUnavailable:
      "Kutish ro'yxati xizmatiga ulanib bo'lmadi. Birozdan so'ng qayta urining yoki bevosita email yozing.",
    networkError:
      "Ulanish uzilib qoldi. Internetni tekshirib qayta urining yoki bevosita email yozing.",
  },
  contactLinkLabel: `${t.contactEmail} ga yozish`,
  modal: {
    badge: "Early Bird oldindan ko'rish",
    title: "Companion Pro Early Bird ni band qilish",
    description:
      `Companion Pro Phone Sync v2 bilan birga ${t.proPrice} bir martalik litsenziya sifatida rejalashtirilgan. Bugun pul yechilmaydi.`,
    priceLabel: `${t.proPrice} bir martalik · ${t.refundDays} kunlik qaytarish siyosati`,
    paymentNote:
      "Jonli to'lov yoqilganda Paddle Billing Express Checkout Google Pay, Apple Pay va bank kartalarini qo'llab-quvvatlaydi.",
    closeLabel: "Early Bird oynasini yopish",
    directContactLabel: `Savol bormi? ${t.contactEmail}`,
  },
};

export const waitlistRu: WaitlistCopy = {
  emailLabel: "Адрес электронной почты",
  emailPlaceholder: "you@example.com",
  platformLabel: "Основная платформа",
  platforms: {
    all: "Все платформы (Early Bird)",
    windows: "Windows desktop",
    macos: "macOS (Apple Silicon и Intel)",
    android: "Android Phone Sync v2",
    ios: "iOS Phone Sync v2",
  },
  submitLabel: "Записаться в лист ожидания",
  submittingLabel: "Сохраняем...",
  privacyNote: "Только одно короткое письмо о релизе. Без спама и аккаунтов.",
  successTitle: "Вы в списке",
  successBody: "Спасибо! Мы напишем вам, как только выйдет релиз для выбранной платформы.",
  errors: {
    invalidEmail: "Пожалуйста, введите корректный email (не длиннее 254 символов).",
    invalidJson: "Не удалось прочитать запрос. Обновите страницу и повторите попытку.",
    rateLimited: "Слишком много попыток. Подождите немного и попробуйте снова.",
    rateLimitedWait: "Слишком много попыток. Подождите {seconds} сек. и попробуйте снова.",
    notConfigured:
      "Автоматическая запись в лист ожидания временно не настроена в этом окружении. Напишите нам напрямую на почту ниже.",
    upstreamUnavailable:
      "Не удалось сохранить заявку: сервис временно недоступен. Попробуйте чуть позже или напишите нам напрямую.",
    networkError:
      "Соединение прервалось. Проверьте сеть и попробуйте снова или напишите нам напрямую.",
  },
  contactLinkLabel: `Написать на ${t.contactEmail}`,
  modal: {
    badge: "Early Bird Preview",
    title: "Забронировать Companion Pro Early Bird",
    description:
      `Companion Pro планируется как разовая лицензия за ${t.proPrice} к выходу Phone Sync v2. Сегодня списаний нет.`,
    priceLabel: `${t.proPrice} разово · возврат ${t.refundDays} дней`,
    paymentNote:
      "После запуска оплаты Paddle Billing Express Checkout поддержит Google Pay, Apple Pay и банковские карты.",
    closeLabel: "Закрыть окно Early Bird",
    directContactLabel: `Вопросы? ${t.contactEmail}`,
  },
};

const WAITLIST_COPY_BY_LOCALE: Record<Locale, WaitlistCopy> = {
  en: waitlistEn,
  uz: waitlistUz,
  ru: waitlistRu,
};

export function getWaitlistCopy(locale: Locale): WaitlistCopy {
  return WAITLIST_COPY_BY_LOCALE[locale];
}
