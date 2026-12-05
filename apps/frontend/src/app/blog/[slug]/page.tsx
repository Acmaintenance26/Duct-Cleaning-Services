import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, PageHero } from "@/components/Common";
import { Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { article, breadcrumbs } from "@/lib/schema";
import { serverGet } from "@/lib/api";
import { SEED_POSTS } from "@/lib/blog-seed";

interface ApiPost { slug: string; title: string; excerpt: string | null; body: string; seoTitle?: string | null; seoDescription?: string | null; publishedAt: string | null }

async function load(slug: string) {
  const api = await serverGet<ApiPost>(`/blog/${slug}`);
  if (api) return { title: api.title, excerpt: api.excerpt ?? "", paragraphs: api.body.split(/\n{2,}/), seoTitle: api.seoTitle, seoDescription: api.seoDescription, date: api.publishedAt };
  const seed = SEED_POSTS.find((p) => p.slug === slug);
  return seed ? { title: seed.title, excerpt: seed.excerpt, paragraphs: seed.body, seoTitle: null, seoDescription: null, date: seed.publishedAt } : null;
}

export function generateStaticParams() {
  return SEED_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await load(slug);
  if (!p) return {};
  return { title: p.seoTitle ?? p.title, description: p.seoDescription ?? p.excerpt, alternates: { canonical: `/blog/${slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await load(slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={[article(p.title, p.excerpt, `/blog/${slug}`, p.date), breadcrumbs([{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${slug}` }])]} />
      <PageHero title={p.title} trail={[{ name: "Blog", href: "/blog" }, { name: p.title }]} />
      <Section>
        <article className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed">
          {p.paragraphs.map((t, i) =>
            t.startsWith("## ") ? <h2 key={i} className="pt-4 text-3xl">{t.slice(3)}</h2> : <p key={i} className="text-steel">{t}</p>,
          )}
        </article>
      </Section>
      <CtaBand />
    </>
  );
}
