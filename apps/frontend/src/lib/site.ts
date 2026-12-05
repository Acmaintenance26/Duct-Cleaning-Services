import { BUSINESS } from "@duct/shared-config";

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/3d-experience", label: "3D Experience" },
  { href: "/our-process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/service-areas", label: "Areas" },
  { href: "/reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? BUSINESS.siteUrl;
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export function absoluteUrl(path: string) {
  return `${SITE_URL.replace(/\/$/, "")}${path}`;
}
