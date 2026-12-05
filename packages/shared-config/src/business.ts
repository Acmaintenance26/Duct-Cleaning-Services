/**
 * Business facts. Verified items come from https://acsolutionsdubai.com/about (2026-12-05).
 * Anything marked PLACEHOLDER must be replaced before launch.
 */
export const BUSINESS = {
  name: "Al Naveed AC Repair & Maintenance",
  shortName: "Al Naveed AC",
  tagline: "Duct cleaning and AC care across Dubai",
  phone: "+971 50 297 7603",
  phoneHref: "tel:+971502977603",
  whatsappNumber: "971502977603", // assumed same as phone: confirm
  email: "info@acmaintenancedubai.ae",
  address: {
    street: "Shop 2, Ayesha Mohammed Belhool Building, 28C Street",
    area: "Naif, Deira",
    city: "Dubai",
    country: "AE",
    poBox: "39322",
  },
  hours: "Open 24 hours, every day",
  siteUrl: "https://acsolutionsdubai.com", // PLACEHOLDER: confirm final domain
  tradeLicence: "PLACEHOLDER",
  googleProfileUrl: "PLACEHOLDER",
} as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
