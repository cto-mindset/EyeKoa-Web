// Localized catch-all route forwarding unmatched paths to [locale]/not-found.tsx.
import { notFound } from "next/navigation";

export default function LocaleCatchAllPage() {
  notFound();
}
