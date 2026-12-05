import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthProvider } from "@/lib/api";
import { Shell } from "@/components/Shell";
import "./globals.css";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Shell>{children}</Shell>
        </AuthProvider>
      </body>
    </html>
  );
}
