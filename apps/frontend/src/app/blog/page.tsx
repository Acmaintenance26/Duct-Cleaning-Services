import type { Metadata } from "next";
import Link from "next/link";
import { Card, Section } from "@/components/ui";
import { PageHero } from "@/components/Common";
import { serverGet } from "@/lib/api";
import { SEED_POSTS } from "@/lib/blog-seed";
import { BLOG_LINKS } from "@/lib/blog-links";

export const metadata: Metadata = {
  title: "Duct Cleaning Blog",
  description: "Guides on duct cleaning in Dubai: what it is, how often to do it, how it works and what affects cost.",
  alternates: { canonical: "/blog" },
};

export default async function Page() {
  const api = await serverGet<{ data: { slug: string; title: string; excerpt: string | null }[] }>("/blog?limit=50");
  const posts = api && api.data.length > 0 ? api.data : SEED_POSTS;
  return (
    <>
      <PageHero title="Duct cleaning guides" lead="Clear answers to the questions we hear most." trail={[{ name: "Blog" }]} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Card key={p.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {BLOG_LINKS[p.slug] && <img src={`/blog/${p.slug}.jpg`} alt={`Illustration for: ${p.title}`} width={1200} height={675} loading="lazy" className="mb-4 h-auto w-full rounded-xl" />}
              <h2 className="text-2xl">{p.title}</h2>
              {p.excerpt && <p className="mt-2 text-muted">{p.excerpt}</p>}
              <Link href={`/blog/${p.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Read article</Link>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
