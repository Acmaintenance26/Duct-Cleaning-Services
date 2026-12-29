import type { MetadataRoute } from "next";
import { LOCATIONS, publishedServices } from "@duct/shared-config";
import { absoluteUrl } from "@/lib/site";
import { SEED_POSTS } from "@/lib/blog-seed";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["/", "/services", "/3d-experience", "/our-process", "/pricing", "/calculators", "/calculators/duct-cleaning-cost", "/calculators/duct-size", "/service-areas", "/about", "/contact", "/booking", "/villa-apartment-ducts", "/office-shop-ducts", "/faq", "/blog", "/privacy-policy", "/terms-and-conditions"];
  return [
    ...fixed.map((p) => ({ url: absoluteUrl(p), lastModified: now, priority: p === "/" ? 1 : 0.7 })),
    ...publishedServices().map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: now, priority: 0.9 })),
    ...LOCATIONS.map((l) => ({ url: absoluteUrl(`/service-areas/${l.slug}`), lastModified: now, priority: 0.7 })),
    ...SEED_POSTS.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: new Date(p.publishedAt), priority: 0.6 })),
  ];
}
