import { JsonLd } from "./JsonLd";
import { buildBreadcrumbSchema } from "@/lib/schema";

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  // Keep BreadcrumbList JSON-LD for SEO/GEO without rendering a visible path bar on the page
  return <JsonLd data={buildBreadcrumbSchema(items)} />;
}
