// Client 404 view detecting active locale from pathname without forcing dynamic SSR headers().
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export function NotFoundView() {
  const pathname = usePathname() ?? "";
  const firstSegment = pathname.split("/")[1] ?? "";
  const locale = isLocale(firstSegment) ? firstSegment : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
      <GlassCard className="flex w-full flex-col items-center gap-6 px-6 py-12 sm:px-12">
        <Image
          src="/images/koala/PEEK.webp"
          alt="Koa peeking calmly"
          width={160}
          height={160}
          className="h-36 w-36 object-contain"
        />
        <Badge tone="muted">{dict.notFound.eyebrow}</Badge>
        <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl">
          {dict.notFound.title}
        </h1>
        <p className="max-w-md text-base leading-relaxed text-[var(--ek-text-secondary)]">
          {dict.notFound.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href={`/${locale}`} className={buttonClasses("primary", "md")}>
            {dict.notFound.primaryCta}
          </Link>
          <Link href={`/${locale}/download`} className={buttonClasses("secondary", "md")}>
            {dict.notFound.secondaryCta}
          </Link>
        </div>
      </GlassCard>
    </section>
  );
}
