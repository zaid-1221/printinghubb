import type { JsonLd } from "@/lib/seo/json-ld";

type JsonLdProps = {
  data: JsonLd | JsonLd[];
};

export default function JsonLd({ data }: JsonLdProps) {
  const graphs = Array.isArray(data) ? data : [data];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graphs) }}
    />
  );
}