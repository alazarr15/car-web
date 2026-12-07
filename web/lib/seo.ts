import type { Metadata } from "next";
import { getSite } from "./content";

interface BuildMetadataInput {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
}

export function isPreviewRobots(): boolean {
  const robotsEnv = process.env.NEXT_PUBLIC_ROBOTS ?? "index,follow";
  return robotsEnv.toLowerCase().includes("noindex");
}

export function buildMetadata({
  title,
  absoluteTitle,
  description,
  path,
  image = "/images/vehicles/song_plus.webp",
  noindex = false,
}: BuildMetadataInput): Metadata {
  const site = getSite();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const withTrailingSlash = normalizedPath.endsWith("/")
    ? normalizedPath
    : `${normalizedPath}/`;
  const canonicalUrl = `${site.domain}${withTrailingSlash}`;
  const fullImageUrl = image.startsWith("http") ? image : `${site.domain}${image}`;
  const blockIndexing = noindex || isPreviewRobots();
  const resolvedTitle = absoluteTitle ?? `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: canonicalUrl,
      },
    },
    robots: blockIndexing
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonicalUrl,
      siteName: site.name,
      locale: "en_ET",
      type: "website",
      images: [{ url: fullImageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [fullImageUrl],
    },
  };
}
