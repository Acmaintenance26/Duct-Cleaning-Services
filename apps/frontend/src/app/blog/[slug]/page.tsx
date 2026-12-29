import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Prose } from "@/components/Prose";
import { CtaBand, Faq, PageHero } from "@/components/Common";
import { Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { article, breadcrumbs, faqPage } from "@/lib/schema";
import { serverGet } from "@/lib/api";
import { SEED_POSTS } from "@/lib/blog-seed";
import { BLOG_LINKS } from "@/lib/blog-links";
import { BUSINESS } from "@duct/shared-config";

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
  return { title: p.seoTitle ?? p.title, description: p.seoDescription ?? p.excerpt, alternates: { canonical: `/blog/${slug}` }, ...(BLOG_LINKS[slug] ? { openGraph: { type: "article", images: [`/blog/${slug}.jpg`] } } : {}) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await load(slug);
  if (!p) notFound();
  const links = BLOG_LINKS[slug];
  const written = p.date ? new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dubai" }) : "";
  const second = p.paragraphs.map((t, i) => (t.startsWith("## ") ? i : -1)).filter((i) => i >= 0)[1] ?? p.paragraphs.length;
  const A = ([href, label]: [string, string]) => <Link key={href} className="font-semibold underline underline-offset-4" href={href}>{label}</Link>;
  return (
    <>
      <JsonLd data={[article(p.title, p.excerpt, `/blog/${slug}`, p.date, links ? `/blog/${slug}.jpg` : undefined), breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${slug}` }]), ...(p.faq.length ? [faqPage(p.faq)] : [])]} />
      <PageHero title={p.title} trail={[{ name: "Blog", href: "/blog" }, { name: p.title }]} />
      <Section className="!pt-6">
        <article className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed">
          <p className="text-sm text-muted">By {BUSINESS.name}{written && ` · ${written}`}</p>
          {links && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/blog/${slug}.jpg`} alt={`Illustration for: ${p.title}`} width={1200} height={675} className="h-auto w-full rounded-2xl" />
              <figcaption className="mt-2 text-xs text-muted">Illustrative image</figcaption>
            </figure>
          )}
          {p.answer && <p className="rounded-lg border-l-4 border-gold bg-card p-5 font-medium"><strong>Quick answer: </strong>{p.answer}</p>}
          <Prose blocks={p.paragraphs.slice(0, second)} />
          {links && <p className="text-muted">Related services: {A(links.services[0])} and {A(links.services[1])}. {links.areas.length > 1 && <>We cover {A(links.areas[0])}, {A(links.areas[1])} and other parts of Dubai.</>}</p>}
          <Prose blocks={p.paragraphs.slice(second)} />
          {p.faq.length > 0 && (
            <>
              <h2 className="pt-6 text-3xl">Frequently asked questions</h2>
              <Faq items={p.faq} />
            </>
          )}
          <h2 className="pt-6 text-3xl">Related pages</h2>
          <ul className="list-disc space-y-2 pl-6">
            {links && [...links.posts, ...links.services].map((l) => <li key={l[0]}>{A(l)}</li>)}
            <li><Link className="underline underline-offset-4" href="/pricing">Estimated duct service prices</Link></li>
          </ul>
        </article>
      </Section>
      <CtaBand />
    </>
  );
}
