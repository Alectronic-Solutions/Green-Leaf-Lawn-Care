import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/page-parts";
import { BeforeAfterSlider } from "@/components/site/before-after-slider";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { gallery } from "@/content/company";
import { getCity } from "@/content/cities";
import { getService } from "@/content/services";
import { site } from "@/config/site";

export const metadata = buildMetadata({
  title: "Our Work",
  description: `Example before and after lawn photos for ${site.name}, a concept site.`,
  path: "/gallery",
});

function Where({ city, services }: { city: string; services: string[] }) {
  return (
    <p className="mt-3 text-[15px] text-muted-foreground">
      {getCity(city)?.name}. {services.map((s) => getService(s)?.name).join(", ")}.
    </p>
  );
}

export default function GalleryPage() {
  const [featured, ...rest] = gallery;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Our Work", path: "/gallery" }]}
        job="feed"
        title="What a season can do"
        lead="Drag the slider to compare before and after. These are example photos made for this concept site, not real customers."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featured.before && (
            <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
              <Reveal>
                <BeforeAfterSlider before={featured.before} after={featured.after} alt={featured.alt} />
              </Reveal>
              <Reveal delay={0.1}>
                <Where city={featured.city} services={featured.services} />
                <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{featured.title}</h2>
                <p className="measure mt-4 text-lg leading-relaxed text-muted-foreground">{featured.summary}</p>
              </Reveal>
            </div>
          )}

          <RevealGroup className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {rest.map((g) => (
              <RevealItem key={g.title} as="article" className="sm:even:mt-20">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image src={g.after} alt={g.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="pt-1">
                  <Where city={g.city} services={g.services} />
                  <h2 className="mt-1 font-display text-2xl font-extrabold">{g.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{g.summary}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <CtaBand title="Want your lawn in the next photo?" />
    </>
  );
}
