/** Change the WhatsApp number here (country code, digits only). Every WhatsApp button and form uses it. */
const WHATSAPP_NUMBER = "971502977603";

/**
 * Business facts. Verified items come from https://acsolutionsdubai.com/about (2026-12-05).
 * Anything marked PLACEHOLDER must be replaced before launch.
 */
export const BUSINESS = {
  name: "Al Naveed AC Repair & Maintenance",
  shortName: "Al Naveed AC",
  tagline: "AC duct services across Dubai",
  brandLine: "AC Duct Services",
  logo: "/logo.jpg",
  /** Stated by the owner: the team has 16 years of AC work. */
  experienceYears: 16,
  /** The company's general AC website (repair, gas filling, unit installation). */
  mainSiteUrl: "https://acsolutionsdubai.com",
  phone: "+971 50 297 7603",
  phoneHref: "tel:+971502977603",
  whatsappNumber: WHATSAPP_NUMBER,
  email: "info@acmaintenancedubai.ae",
  address: {
    street: "Shop 2, Ayesha Mohammed Belhool Building, 28C Street",
    area: "Naif, Deira",
    city: "Dubai",
    country: "AE",
    poBox: "39322",
  },
  hours: "Open 24 hours, every day",
  siteUrl: "https://duct-cleaning-frontend.vercel.app", // change (or set NEXT_PUBLIC_SITE_URL) once the duct domain is live
  tradeLicence: "PLACEHOLDER",
  googleProfileUrl: "PLACEHOLDER",
} as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
