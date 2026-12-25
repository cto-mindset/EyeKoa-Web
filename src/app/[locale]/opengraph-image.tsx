// Generates localized 1200x630 Eucalyptus Dark Open Graph preview cards using Satori flexbox.
import { ImageResponse } from "next/og";
import { DEFAULT_LOCALE, LOCALES, isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { siteConfig } from "@/lib/siteConfig";

export const alt = "EyeKoa — Calm 20-20-20 eye-rest companion across desktop and mobile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG_VOID = "#060f0c";
const TEXT_PRIMARY = "#eef4f0";
const TEXT_SECONDARY = "#a8c4b6";
const MINT = "#98e0bc";
const SPROUT = "#c3f0d9";
const AMBER = "#d9b574";
const PUPIL_ABYSS = "#050c09";

function OpticalIrisBackdrop() {
  const ring = (dim: number, border: string, backgroundImage?: string) => ({
    width: dim,
    height: dim,
    borderRadius: 999,
    border,
    ...(backgroundImage ? { backgroundImage } : {}),
    display: "flex" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    position: "relative" as const,
  });

  return (
    <div
      style={{
        position: "absolute",
        right: -30,
        top: 75,
        width: 480,
        height: 480,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={ring(460, "1px solid rgba(116, 178, 147, 0.22)")}>
        <svg
          width="460"
          height="460"
          viewBox="0 0 460 460"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <line x1="230" y1="0" x2="230" y2="34" stroke={MINT} strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="230" y1="426" x2="230" y2="460" stroke={MINT} strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="0" y1="230" x2="34" y2="230" stroke={MINT} strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="426" y1="230" x2="460" y2="230" stroke={MINT} strokeOpacity="0.45" strokeWidth="1.5" />
          <circle
            cx="230"
            cy="230"
            r="192"
            fill="none"
            stroke="#9ef0c8"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
        </svg>
        <div
          style={ring(
            344,
            "1px solid rgba(158, 240, 200, 0.28)",
            "radial-gradient(circle, rgba(63, 166, 124, 0.22) 0%, rgba(16, 30, 24, 0.72) 66%, rgba(10, 20, 16, 0.2) 100%)",
          )}
        >
          <div
            style={ring(
              248,
              "1.5px solid rgba(158, 240, 200, 0.48)",
              "radial-gradient(circle, rgba(5, 12, 9, 0.94) 18%, rgba(63, 166, 124, 0.52) 54%, rgba(29, 58, 46, 0.88) 78%, rgba(10, 20, 16, 0.96) 100%)",
            )}
          >
            <div
              style={ring(
                156,
                "1.5px solid rgba(217, 181, 116, 0.65)",
                "radial-gradient(circle, rgba(5, 12, 9, 0.98) 38%, rgba(217, 181, 116, 0.16) 72%, rgba(63, 166, 124, 0.08) 100%)",
              )}
            >
              <div
                style={{
                  ...ring(92, "1px solid rgba(158, 240, 200, 0.3)"),
                  backgroundColor: PUPIL_ABYSS,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 18,
                    left: 20,
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    backgroundColor: "rgba(222, 242, 231, 0.85)",
                    display: "flex",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 22,
                    right: 22,
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: "rgba(158, 240, 200, 0.55)",
                    display: "flex",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const dict = getDictionary(resolvedLocale);
  const { windows } = siteConfig.releases;
  const ramText = windows.ramLabel ? ` · ${windows.ramLabel} RAM` : "";
  const metricsLine = `${windows.sizeLabel}${ramText} · ${dict.common.localLabel} · EN / UZ / RU`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: BG_VOID,
          backgroundImage:
            "radial-gradient(circle at 78% 50%, rgba(63, 166, 124, 0.24) 0%, rgba(29, 58, 46, 0.32) 34%, rgba(10, 20, 16, 0) 68%), radial-gradient(circle at 18% 12%, rgba(116, 178, 147, 0.14) 0%, rgba(10, 20, 16, 0) 48%)",
          color: TEXT_PRIMARY,
          padding: "56px 68px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 22,
            right: 22,
            bottom: 22,
            borderRadius: 28,
            border: "1px solid rgba(116, 178, 147, 0.2)",
            display: "flex",
          }}
        />
        <OpticalIrisBackdrop />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 680,
            height: 490,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 18px",
                borderRadius: 999,
                border: "1px solid rgba(116, 178, 147, 0.35)",
                backgroundColor: "rgba(16, 30, 24, 0.82)",
                color: SPROUT,
                fontSize: 18,
                letterSpacing: "0.02em",
              }}
            >
              <div style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: MINT, display: "flex" }} />
              <span>{`${siteConfig.brand.name} v${windows.version} · 20-20-20`}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: "#101e18",
                  border: "1.5px solid rgba(116, 178, 147, 0.45)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    border: `2.5px solid ${MINT}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: AMBER, display: "flex" }} />
                </div>
              </div>
              <span style={{ fontSize: 66, fontWeight: 700, letterSpacing: "-0.035em", color: TEXT_PRIMARY }}>
                {siteConfig.brand.name}
              </span>
            </div>

            <div style={{ display: "flex", fontSize: 36, lineHeight: 1.24, letterSpacing: "-0.02em", color: SPROUT }}>
              {dict.heroShell.title}
            </div>
            <div style={{ display: "flex", fontSize: 21, lineHeight: 1.48, color: TEXT_SECONDARY, maxWidth: 620 }}>
              {dict.footer.tagline}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(116, 178, 147, 0.22)",
              paddingTop: 22,
              fontSize: 18,
              color: TEXT_SECONDARY,
            }}
          >
            <span>{metricsLine}</span>
            <span style={{ color: MINT }}>{siteConfig.brand.domain}</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
