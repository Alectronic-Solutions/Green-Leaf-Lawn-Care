import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/page-parts";
import { WhyGreenLeaf } from "@/components/site/why-green-leaf";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { team, values } from "@/content/company";
import { site } from "@/config/site";

export const metadata = buildMetadata({
  title: "About Us",
  description: `${site.name} is a family-owned lawn care company in ${site.address.city}, ${site.address.region}, serving ${site.region} since ${site.foundedYear}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        job="aerate"
        title={`A ${site.address.city} company since ${site.foundedYear}`}
        lead="One truck, one push mower, and a promise to show up when we said we would. We have more trucks now, and the same promise."
      />

      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="relative aspect-4/5 overflow-hidden sm:aspect-4/3 lg:aspect-4/5">
            <Image src="/images/technician.webp" alt={`A ${site.shortName} crew member in work gloves checking a mower engine`} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <h2 className="font-display max-w-[18ch] text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
              Started on one street, still run like it
            </h2>
            <p className="measure">
              {site.shortName} started in {site.foundedYear} with a handful of lawns in {site.address.city}. Neighbors told
              neighbors, and the routes grew one street at a time. Today our crews work across {site.region}.
            </p>
            <p className="measure">
              We have grown, but the way we work has not changed. Every customer gets the same crew on the same day, a text
              when we are on the way, and an honest answer about what their lawn needs. Sometimes that answer is less than
              they expected to buy.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-card py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Three rules every crew follows" />
          <RevealGroup className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {values.map((v) => (
              <RevealItem key={v.title} className="border-t-2 border-forest-700 pt-5">
                <h3 className="font-display text-2xl font-extrabold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{v.desc}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="The people on your lawn" lead="Small enough that the owner still answers the phone some days." />
          <RevealGroup className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {team.map((m) => (
              <RevealItem key={m.name} className="border-t border-forest-700/40 pt-5">
                <h3 className="font-display text-2xl font-extrabold">{m.name}</h3>
                <p className="font-medium text-primary">{m.role}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{m.bio}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <WhyGreenLeaf />
      <CtaBand />
    </>
  );
}
