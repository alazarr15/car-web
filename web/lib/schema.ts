import { getSite, type FaqItem, type Vehicle } from "./content";

export function buildOrganizationSchema() {
  const site = getSite();
  const sameAs = Object.values(site.social).filter((v): v is string => Boolean(v));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.domain}/#organization`,
    name: site.name,
    url: site.domain,
    logo: `${site.domain}/images/mogess.webp`,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.domain}/#website`,
    name: site.name,
    url: site.domain,
    publisher: { "@id": `${site.domain}/#organization` },
  };
}

export function buildAutoDealerSchema() {
  const site = getSite();
  const sameAs = Object.values(site.social).filter((v): v is string => Boolean(v));

  return {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "@id": `${site.domain}/#autodealer`,
    name: site.name,
    description: site.positioning,
    url: site.domain,
    image: `${site.domain}/images/mogess.webp`,
    telephone: site.phones[0].e164,
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      addressLocality: `${site.address.area}, ${site.address.city}`,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildVehicleSchema(vehicle: Vehicle) {
  const site = getSite();
  const availabilityMap: Record<Vehicle["status"], string> = {
    available: "https://schema.org/InStock",
    reserved: "https://schema.org/LimitedAvailability",
    sold: "https://schema.org/SoldOut",
  };

  return {
    "@context": "https://schema.org",
    "@type": "Car",
    name: `${vehicle.year} ${vehicle.brand} ${vehicle.model}`,
    brand: {
      "@type": "Brand",
      name: vehicle.brand,
    },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    itemCondition: "https://schema.org/NewCondition",
    fuelType:
      vehicle.fuelType === "electric"
        ? "Electric"
        : vehicle.fuelType === "hybrid"
          ? "Hybrid"
          : "Petrol",
    ...(vehicle.transmission ? { vehicleTransmission: vehicle.transmission } : {}),
    ...(vehicle.driveType ? { driveWheelConfiguration: vehicle.driveType } : {}),
    ...(vehicle.seats ? { seatingCapacity: vehicle.seats } : {}),
    ...(vehicle.bodyType ? { bodyType: vehicle.bodyType } : {}),
    ...(vehicle.engine ? { vehicleEngine: { "@type": "EngineSpecification", name: vehicle.engine } } : {}),
    ...(vehicle.color ? { color: vehicle.color } : {}),
    ...(vehicle.vin ? { vehicleIdentificationNumber: vehicle.vin } : {}),
    ...(vehicle.images[0] ? { image: `${site.domain}${vehicle.images[0]}` } : {}),
    url: `${site.domain}/cars/${vehicle.slug}/`,
    ...(vehicle.priceETB !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "ETB",
            price: vehicle.priceETB,
            availability: availabilityMap[vehicle.status],
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": `${site.domain}/#autodealer` },
          },
        }
      : {}),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${site.domain}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  authorName,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
}) {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${site.domain}${path}`,
    datePublished,
    dateModified,
    author: {
      "@type": site.expert.name ? "Person" : "Organization",
      name: authorName,
    },
    publisher: { "@id": `${site.domain}/#organization` },
  };
}

export function buildServiceSchema(services: Array<{ name: string; description: string }>) {
  const site = getSite();
  return services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    provider: { "@id": `${site.domain}/#autodealer` },
    areaServed: {
      "@type": "City",
      name: site.address.city,
    },
  }));
}
