import { BUSINESS } from "@duct/shared-config";
import { absoluteUrl } from "./site";

/** Only real, verified business details. PLACEHOLDER fields are omitted, never published. */
export function localBusiness() {
  const hasProfile = !BUSINESS.googleProfileUrl.startsWith("PLACEHOLDER");
  return {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "LocalBusiness"],
    "@id": absoluteUrl("/#business"),
    name: BUSINESS.name,
    url: absoluteUrl("/"),
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    logo: absoluteUrl("/icon.png"),
    image: absoluteUrl("/icon.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street || undefined,
      addressLocality: `${BUSINESS.address.area}, ${BUSINESS.address.city}`,
      postalCode: undefined,
      addressCountry: BUSINESS.address.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
    areaServed: { "@type": "City", name: "Dubai" },
    ...(hasProfile ? { sameAs: [BUSINESS.googleProfileUrl] } : {}),
  };
}

export const website = () => ({ "@context": "https://schema.org", "@type": "WebSite", name: BUSINESS.name, url: absoluteUrl("/") });

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absoluteUrl(t.path) })),
});

export const service = (name: string, description: string, path: string, area?: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: absoluteUrl(path),
  provider: { "@id": absoluteUrl("/#business") },
  areaServed: area ? { "@type": "Place", name: `${area}, Dubai` } : { "@type": "City", name: "Dubai" },
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});

export const article = (title: string, description: string, path: string, date?: string | null, image = "/services/duct-cleaning.jpg") => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  url: absoluteUrl(path),
  image: absoluteUrl(image),
  mainEntityOfPage: absoluteUrl(path),
  ...(date ? { datePublished: date, dateModified: date } : {}),
  author: { "@type": "Organization", name: BUSINESS.name },
  publisher: { "@type": "Organization", name: BUSINESS.name, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png") } },
});

export const calculatorApp = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name,
  description,
  url: absoluteUrl(path),
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "AED" },
  provider: { "@id": absoluteUrl("/#business") },
});
