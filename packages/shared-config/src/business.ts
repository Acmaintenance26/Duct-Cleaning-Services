/** Change the WhatsApp number here (country code, digits only). Every WhatsApp button and form uses it. */
const WHATSAPP_NUMBER = "971543249000";

/**
 * Business facts. Verified items come from https://acsolutionsdubai.com/about (2026-12-05).
 * Anything marked PLACEHOLDER must be replaced before launch.
 */
export const BUSINESS = {
  name: "AC Duct Services",
  shortName: "AC Duct Services",
  tagline: "AC duct services across Dubai",
  brandLine: "Dubai",
  logo: "/logo-mark.png",
  logoFull: "/logo-full.png",
  /** Stated by the owner: the team has 16 years of AC work. */
  experienceYears: 16,
  /** The company's general AC website (repair, gas filling, unit installation). */
  mainSiteUrl: "https://acsolutionsdubai.com",
  phone: "+971 54 324 9000",
  phoneHref: "tel:+971543249000",
  whatsappNumber: WHATSAPP_NUMBER,
  email: "info@acmaintenancedubai.ae",
  address: {
    street: "", // add the JLT unit and tower here; hidden while empty
    area: "JLT",
    city: "Dubai",
    country: "AE",
    poBox: "39322",
  },
  hours: "8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available",
  siteUrl: "https://duct-cleaning-frontend.vercel.app", // change (or set NEXT_PUBLIC_SITE_URL) once the duct domain is live
  tradeLicence: "PLACEHOLDER",
  googleProfileUrl: "PLACEHOLDER",
} as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
