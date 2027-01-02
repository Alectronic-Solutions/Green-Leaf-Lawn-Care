import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/page-parts";
import { RevealGroup, RevealItem } from "@/components/site/reveal";
import { getPosts } from "@/lib/blog";
import { site } from "@/config/site";

export const metadata = buildMetadata({
  title: "Lawn Care Tips",
  description: `Practical lawn care advice for Central Valley homeowners from the crews at ${site.name}.`,
  path: "/blog",
});

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Lawn Care Tips", path: "/blog" }]}
        job="aerate"
        title="Advice from the crew"
        lead="What we have learned from mowing, feeding and seeding thousands of Valley lawns. No sales pitch, just what works here."
      />
      <section className="py-16 lg:py-24">
        <RevealGroup className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {posts.map((p) => (
            <RevealItem key={p.slug} as="article">
              <Link href={`/blog/${p.slug}`} className="group grid items-center gap-x-12 gap-y-5 border-t-2 border-forest-700 py-8 md:grid-cols-[1fr_1.3fr]">
                <div className="relative aspect-16/10 overflow-hidden">
                  <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <p className="text-sm text-muted-foreground">{p.readingMinutes} minute read</p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight group-hover:underline underline-offset-4">{p.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{p.description}</p>
                  <span className="mt-5 text-sm font-semibold text-primary">Read the guide</span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
      <CtaBand />
    </>
  );
}
