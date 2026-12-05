import type { Metadata } from "next";
import { BUSINESS } from "@duct/shared-config";
import { CtaBand, PageHero } from "@/components/Common";
import { ButtonLink, Card, Section } from "@/components/ui";
import { serverGet } from "@/lib/api";

interface Review { id: string; authorName: string; rating: number; body: string }

async function load() {
  return (await serverGet<Review[]>("/reviews", 600)) ?? [];
}

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await load();
  return {
    title: "Customer Reviews",
    description: `Reviews from customers of ${BUSINESS.name}.`,
    alternates: { canonical: "/reviews" },
    // Keep the page out of search results until it has genuine reviews to show.
    robots: reviews.length > 0 ? undefined : { index: false, follow: true },
  };
}

/** Shows only reviews that staff have approved in the admin panel. Nothing is invented or seeded. */
export default async function Page() {
  const reviews = await load();
  const hasProfile = !BUSINESS.googleProfileUrl.startsWith("PLACEHOLDER");

  return (
    <>
      <PageHero title="Customer reviews" lead="Only reviews from real customers appear here, after we have checked that they relate to a job we did." trail={[{ name: "Reviews" }]} />
      <Section>
        {reviews.length > 0 ? (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.id}>
                <Card className="h-full">
                  <p className="text-gold" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</p>
                  <p className="mt-2 leading-relaxed">{r.body}</p>
                  <p className="mt-3 text-sm text-steel">{r.authorName}</p>
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-2xl text-lg leading-relaxed text-steel">
            We have not published any reviews on this site yet. We would rather show none than show reviews we cannot stand behind.
          </p>
        )}
        {hasProfile && (
          <div className="mt-8">
            <ButtonLink href={BUSINESS.googleProfileUrl} variant="dark">Read our Google reviews</ButtonLink>
          </div>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
