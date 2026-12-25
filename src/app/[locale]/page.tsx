// Bootstrap localized landing shell verified before Task 2 (3D eye) and Task 3 (8-section landing).
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <section className="ek-hero-chamber px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <Badge tone="default" className="border-[rgba(158,240,200,0.28)] bg-[rgba(29,58,46,0.72)] text-[#a7d5bc]">
          {dict.heroShell.badge}
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-[#def2e7] sm:text-5xl lg:text-6xl">
          {dict.heroShell.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#a2c5b3] sm:text-lg">
          {dict.heroShell.subtitle}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href={`/${locale}/download`} className={buttonClasses("primary", "lg")}>
            {dict.heroShell.primaryCta}
          </Link>
          <Link
            href={`/${locale}/ecosystem`}
            className={buttonClasses(
              "secondary",
              "lg",
              "border-[rgba(164,210,183,0.35)] bg-[rgba(25,52,41,0.52)] text-[#def2e7] hover:bg-[#1d3a2e]",
            )}
          >
            {dict.heroShell.secondaryCta}
          </Link>
        </div>
        <p className="tabular-nums pt-2 text-xs tracking-wide text-[#85aa97]">
          {dict.heroShell.meta}
        </p>
      </div>
    </section>
  );
}
