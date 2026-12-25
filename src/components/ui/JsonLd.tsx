// Server component emitting safely escaped application/ld+json structured data scripts.
import { serializeJsonLd } from "@/lib/seo/structuredData";

export interface JsonLdProps {
  data: unknown;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
