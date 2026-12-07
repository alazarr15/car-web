import type { MetadataRoute } from "next";
import {
  getAllBrands,
  getAllVehicles,
  getPublishedGuides,
  getSite,
  isEvHubPublished,
} from "../lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSite();
  const lastModified = new Date();

  const staticRoutes = [
    "/",
    "/about/",
    "/cars/",
    "/socials/",
    "/contact/",
    ...(site.expert.name ? ["/about/moges/"] : []),
    ...(site.servicesVerified ? ["/consultancy/"] : []),
    ...(isEvHubPublished() ? ["/ev/"] : []),
  ];

  const brandRoutes = site.features.phase2Pages
    ? [
        "/cars/electric/",
        "/cars/hybrid/",
        ...getAllBrands().map((b) => `/cars/brand/${b.brandSlug}/`),
      ]
    : [];

  const vehicleRoutes = getAllVehicles().map((v) => `/cars/${v.slug}/`);
  const guideRoutes = getPublishedGuides().map((g) => `/ev/${g.slug}/`);

  const allRoutes = [
    ...staticRoutes,
    ...brandRoutes,
    ...vehicleRoutes,
    ...guideRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `${site.domain}${route}`,
    lastModified,
  }));
}
