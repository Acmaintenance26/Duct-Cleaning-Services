"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Renders the site header, footer and floating widgets around the page,
 * except on /embed routes, which are meant to be shown inside an iframe on another site.
 */
export function SiteChrome({ header, footer, widgets, children }: { header: ReactNode; footer: ReactNode; widgets: ReactNode; children: ReactNode }) {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/embed")) return <main id="main">{children}</main>;
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {header}
      <main id="main">{children}</main>
      {footer}
      {widgets}
    </>
  );
}
