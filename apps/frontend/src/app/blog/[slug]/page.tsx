import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { publishedServices } from "@duct/shared-config";
import { Prose } from "@/components/Prose";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { article, breadcrumbs, faqPage } from "@/lib/schema";
import { serverGet } from "@/lib/api";
import { SEED_POSTS } from "@/lib/blog-seed";

interface ApiPost { slug: string; title: string; excerpt: string | null; body: string; seoTitle?: string | null; seoDescription?: string | null; publishedAt: string | null }

async function load(slug: string) {
  const api = await serverGet<ApiPost>(`/blog/${slug}`);
  if (api) return { answer: "", faq: [], title: api.title, excerpt: api.excerpt ?? "", paragraphs: api.body.split(/\n{2,}/), seoTitle: api.seoTitle, seoDescription: api.seoDescription, date: api.publishedAt };
  const seed = SEED_POSTS.find((p) => p.slug === slug);
  return seed ? { answer: seed.answer, faq: seed.faq, title: seed.title, excerpt: seed.excerpt, paragraphs: seed.body, seoTitle: null, seoDescription: null, date: seed.publishedAt } : null;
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
      <JsonLd data={[article(p.title, p.excerpt, `/blog/${slug}`, p.date), breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${slug}` }]), ...(p.faq.length ? [faqPage(p.faq)] : [])]} />
      <PageHero title={p.title} trail={[{ name: "Blog", href: "/blog" }, { name: p.title }]} />
      <Section>
        <article className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed">
          {p.answer && <p className="rounded-lg border-l-4 border-gold bg-card p-5 font-medium"><strong>Quick answer: </strong>{p.answer}</p>}
          <Prose blocks={p.paragraphs} />
          {p.faq.length > 0 && (
            <>
              <h2 className="pt-6 text-3xl">Frequently asked questions</h2>
              <Faq items={p.faq} />
            </>
          )}
          <h2 className="pt-6 text-3xl">Related pages</h2>
          <ul className="list-disc space-y-2 pl-6">
            {publishedServices().map((s) => (
              <li key={s.slug}><Link className="underline underline-offset-4" href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
            <li><Link className="underline underline-offset-4" href="/pricing">Estimated duct service prices</Link></li>
            <li><Link className="underline underline-offset-4" href="/service-areas">Areas we cover in Dubai</Link></li>
          </ul>
        </article>
      </Section>
      <CtaBand />
    </>
  );
}
