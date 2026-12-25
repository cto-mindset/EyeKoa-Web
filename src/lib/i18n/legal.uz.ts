// Uzbek copy for /privacy and /terms Paddle-compliant legal pages using siteConfig tokens.
import type { LegalDocumentCopy } from "@/lib/i18n/pages.types";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";

export const privacyUz: LegalDocumentCopy = {
  eyebrow: "Maxfiylik nizomi",
  title: "100% lokal maxfiylik nizomi",
  subtitle:
    "EyeKoa ekran odatlaringiz, tanaffus jadvalingiz va ulangan telefon faoliyatingiz o'z qurilmalaringizda qolishi uchun yaratilgan.",
  effectiveLabel: "Kuchga kirish sanasi",
  operatorLabel: "Operator",
  jurisdictionLabel: "Davlat",
  contactLabel: "Maxfiylik aloqasi",
  sections: [
    {
      id: "local-only",
      heading: "1. Nol telemetriya va lokal desktop xotirasi",
      paragraphs: [
        `${t.operatorName} (${t.operatorCountry}) desktop ilovani to'liq oflayn ishlashga mo'ljallab quradi. Biz ekran skrinshotlari, klaviatura bosishlari, oyna sarlavhalari yoki foydalanish jurnallarini yig'maymiz.`,
        "Tanaffus taymerlari, qat'iylik rejimi, shrift va mavzu sozlamalari faqat kompyuteringizdagi lokal fayllarda saqlanadi.",
      ],
      bullets: [
        "EyeKoa Desktop uchun akkaunt ochish shart emas.",
        "Uchinchi tomon analitika SDK'lari, reklama piksellari yoki yashirin trekerlar yo'q.",
        "Ilovani o'chirsangiz, lokal ilova fayllari qurilmangizdan o'chiriladi.",
      ],
    },
    {
      id: "local-wifi-sync",
      heading: "2. Lokal Wi-Fi Phone Sync (bulutsiz)",
      paragraphs: [
        "Yaqinlashayotgan Phone Sync v2 kompyuter va smartfonni to'g'ridan-to'g'ri lokal Wi-Fi tarmog'ingizda bog'laydi. Tanaffus boshlanishi, pauza va qalqon holati bulut serverlarisiz qurilmadan qurilmaga uzatiladi.",
        "Instagram, Telegram, TikTok yoki YouTube ichidagi xabarlar, bildirishnomalar yoki ekran mazmuni EyeKoa tomonidan hech qachon o'qilmaydi va uzatilmaydi.",
      ],
    },
    {
      id: "waitlist-rights",
      heading: "3. Kutish ro'yxati email manzillari va o'chirish huquqi",
      paragraphs: [
        "Agar saytda reliz yoki Early Bird xabarnomalariga yozilish uchun email qoldirsangiz, u faqat EyeKoa yangilanishlari haqida xabar yuborish uchun ishlatiladi.",
        `Biz email manzillarni sotmaymiz va uchinchi tomonga bermaymiz. Ma'lumotingizni ko'rish, tuzatish yoki o'chirishni istalgan payt ${t.contactEmail} manziliga yozib so'rashingiz mumkin.`,
      ],
    },
    {
      id: "payments",
      heading: "4. To'lov maxfiyligi (Paddle Billing)",
      paragraphs: [
        `${t.brandName} Companion Pro uchun jonli to'lov yoqilganda, buyurtmalar Paddle Billing (Merchant of Record) orqali qayta ishlanadi. Paddle soliqlar, hisob-fakturalar va Express Checkout (Google Pay, Apple Pay, kartalar) jarayonini boshqaradi.`,
        `${t.operatorName} karta raqamingiz, CVV yoki bank ma'lumotlaringizni qabul qilmaydi va saqlamaydi. To'lov ma'lumotlari Paddle maxfiylik siyosati va PCI-DSS talablariga muvofiq himoyalanadi.`,
      ],
    },
    {
      id: "contact-updates",
      heading: "5. Aloqa va siyosat yangilanishlari",
      paragraphs: [
        `Ushbu Maxfiylik nizomi ${t.effectiveDate} sanasidan kuchga kirgan. Kelgusida yangi ixtiyoriy xizmatlar qo'shilsa, qo'shimcha ma'lumot yig'ishdan oldin ushbu sahifa yangilanadi.`,
        `Savollar yoki o'chirish so'rovlari uchun ${t.operatorName} bilan ${t.contactEmail} orqali bog'laning.`,
      ],
    },
  ],
};

export const termsUz: LegalDocumentCopy = {
  eyebrow: "Shartlar va qaytarish",
  title: "Foydalanish shartlari va qaytarish siyosati",
  subtitle: `${t.brandName} uchun aniq litsenziya qoidalari, maqbul foydalanish va ${t.refundDays} kunlik qaytarish kafolati.`,
  effectiveLabel: "Kuchga kirish sanasi",
  operatorLabel: "Operator",
  jurisdictionLabel: "Amaldagi qonunchilik",
  contactLabel: "Qo'llab-quvvatlash",
  refundBadgeLabel: `${t.refundDays} kunlik qaytarish`,
  sections: [
    {
      id: "license-grant",
      heading: "1. Litsenziya berish",
      paragraphs: [
        `Ushbu Shartlarga muvofiq, ${t.operatorName} sizga ${t.brandName} Desktop ilovasini shaxsiy yoki ichki ish maqsadlarida bepul o'rnatish va ishlatish uchun shaxsiy, nomutlaq litsenziya beradi.`,
        `Companion Pro (jonli to'lov ochilganda ${t.proPrice} bir martalik Early Bird litsenziya) o'z qurilmalaringizda Phone Sync v2 va ko'p qurilmali funksiyalarni ochadi. Litsenziya kalitlarini qayta sotish yoki tarqatish taqiqlanadi.`,
      ],
    },
    {
      id: "acceptable-use",
      heading: "2. Maqbul foydalanish va tibbiy ogohlantirish",
      paragraphs: [
        "Ilovani teskari muhandislik qilish, litsenziyani chetlab o'tish yoki xizmat barqarorligiga zarar yetkazadigan harakatlar qilish taqiqlanadi.",
        `${t.brandName} — 20-20-20 odatiga asoslangan ergonomik tanaffus vositasi. U tibbiy qurilma emas, ko'z kasalliklarini tashxislamaydi va shifokor maslahatini almashtirmaydi.`,
      ],
    },
    {
      id: "refund-policy",
      heading: `3. ${t.refundDays} kunlik pulni qaytarish siyosati`,
      paragraphs: [
        `${t.brandName} Companion Pro xaridlari xarid sanasidan boshlab ${t.refundDays} kunlik qaytarish kafolati bilan himoyalangan.`,
        `Pulni qaytarish uchun ${t.refundDays} kun ichida ${t.contactEmail} manziliga buyurtma emaili yoki Paddle tranzaksiya ID raqamini yuboring. Qaytarish Paddle Billing tartibiga muvofiq asl to'lov usuliga amalga oshiriladi.`,
      ],
      bullets: [
        "Bepul EyeKoa Desktop versiyasi to'lov talab qilmaydi va istalgan payt o'chirilishi mumkin.",
        `${t.refundDays} kun ichida yuborilgan so'rovlar jarimasiz va murakkab so'rovnomalarsiz ko'rib chiqiladi.`,
      ],
    },
    {
      id: "liability-updates",
      heading: "4. Mavjudlik va javobgarlik chegarasi",
      paragraphs: [
        `${t.brandName} "boricha" taqdim etiladi. Qonun ruxsat etgan maksimal darajada ${t.operatorName} bilvosita yoki natijaviy zararlar uchun javobgar emas.`,
        `Kelgusidagi reliz sanalari (masalan, macOS ${t.macosTarget} yoki Phone Sync v2 ${t.mobileTarget}) qat'iy kafolat emas, balki rejalashtirilgan yo'l xaritasi mo'ljallaridir.`,
      ],
    },
    {
      id: "governing-law",
      heading: "5. Amaldagi qonunchilik va aloqa",
      paragraphs: [
        `Ushbu Shartlar ${t.jurisdiction} qonunchiligi bilan tartibga solinadi (yashash davlatingizdagi majburiy iste'molchi huquqlari bundan mustasno). Paddle Billing orqali bajarilgan to'lovlarga Paddle Buyer Terms ham qo'llaniladi.`,
        `Litsenziya, qaytarish yoki shartlar bo'yicha ${t.operatorName} bilan ${t.contactEmail} orqali bog'laning. Kuchga kirish sanasi: ${t.effectiveDate}.`,
      ],
    },
  ],
};