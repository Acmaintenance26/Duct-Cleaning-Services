import type { Metadata } from "next";
import { BUSINESS } from "@duct/shared-config";
import { CtaBand, PageHero } from "@/components/Common";
import { Card, Section } from "@/components/ui";
import { serverGet } from "@/lib/api";

interface ReviewItem {
  id: string;
  authorName: string;
  rating: number;
  body: string;
  verified: boolean;
  createdAt: string;
}

async function load() {
  return (await serverGet<ReviewItem[]>("/reviews", 300)) ?? [];
}

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await load();
  return {
    title: "Customer Reviews",
    description: "Approved customer reviews of Al Naveed AC Repair & Maintenance duct cleaning in Dubai.",
    alternates: { canonical: "/reviews" },
    // Keep the page out of search results until it has genuine reviews to show.
    robots: reviews.length > 0 ? undefined : { index: false, follow: true },
  };
}

export default async function Page() {
  const reviews = await load();
  return (
    <>
      <PageHero title="Customer reviews" lead="Only genuine reviews that have been checked and approved are shown here." trail={[{ name: "Reviews" }]} />
      <Section>
        {reviews.length === 0 ? (
          <Card className="mx-auto max-w-2xl p-8 text-center">
            <p className="font-display text-2xl">No published reviews yet</p>
            <p className="mt-3 opacity-80">
              We do not display invented or placeholder reviews. Approved customer reviews will appear here once they are published.
            </p>
            <p className="mt-3 opacity-80">Questions? Call {BUSINESS.phone}.</p>
          </Card>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.id}>
                <Card className="h-full p-6">
                  <p aria-label={`${r.rating} out of 5 stars`} className="text-gold">
                    {"★".repeat(r.rating)}
                    <span className="opacity-30">{"★".repeat(5 - r.rating)}</span>
                  </p>
                  <p className="mt-3 leading-relaxed">{r.body}</p>
                  <p className="mt-4 text-sm opacity-70">
                    {r.authorName}
                    {r.verified ? " · Verified customer" : ""}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
