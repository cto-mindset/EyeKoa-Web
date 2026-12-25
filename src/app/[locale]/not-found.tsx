// Localized 404 route boundary delegating locale detection to client view to preserve SSG.
import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/NotFoundView";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function LocaleNotFound() {
  return <NotFoundView />;
}
