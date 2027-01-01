import Link from "next/link";
import { Button } from "@/components/ui/button";
import { OpeningVideo } from "@/components/site/opening-video";
import { LotPrice } from "@/components/site/lot-price";
import { YearChart } from "@/components/site/year-chart";
import { BeforeAfterSlider } from "@/components/site/before-after-slider";
import { Faq } from "@/components/site/faq";
import { GameSection } from "@/components/game/game-section";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand, SectionHeading } from "@/components/site/page-parts";
import { buildMetadata, faqLd } from "@/lib/seo";
import { site, phoneHref } from "@/config/site";
import { cities } from "@/content/cities";
import { steps } from "@/content/company";
import { faqs } from "@/content/faqs";

export const metadata = buildMetadata({ path: "/" });

const featuredFaqs = faqs.filter((f) => f.featured).slice(0, 5);
const textLink = "font-semibold text-primary underline underline-offset-4 hover:text-forest-800";

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(featuredFaqs)} />

      <section className="opening" aria-labelledby="hero-heading">
        <OpeningVideo />
        <div className="opening-words">
          <h1 id="hero-heading" className="max-w-[11ch] font-display text-[3.1rem] font-extrabold leading-[1] sm:text-7xl xl:text-[5.75rem]">
            Let us push the mower.
          </h1>
          <p className="mt-5 max-w-[27rem] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            We mow, feed and clean up lawns in {site.address.city} and across {site.region}. Same crew, same day, every week.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild variant="cta" size="lg">
              <a href="#price">See my price</a>
            </Button>
            <a href={phoneHref} className="py-2 text-lg font-semibold underline underline-offset-4">Call {site.phone.display}</a>
          </div>
        </div>
      </section>

      <div id="price" className="follow scroll-mt-4">
        <LotPrice />
      </div>

      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="A Lodi lawn, month by month"
            lead="Six services, each at the time of year it actually works. Book one, or hand us the whole year."
          />
          <div className="mt-10">
            <YearChart />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <BeforeAfterSlider
            before="/images/transformation-before.webp"
            after="/images/transformation-after.webp"
            alt="Thin, patchy turf on the left and the same lawn thick and green on the right"
          />
          <div>
            <SectionHeading
              title="Thin in September, thick by November"
              lead="Drag across the photo. This is the plan we use on a lawn coming out of a hard summer: aerate and overseed with tall fescue, feed it in five steps, and mow at 3.5 inches so the new grass shades out weeds."
            />
            <p className="mt-5 text-[15px] text-muted-foreground">Example images made for this concept site.</p>
            <p className="mt-6">
              <Link href="/gallery" className={textLink}>
                See more of our work
              </Link>
            </p>
          </div>
        </div>
      </section>

      <GameSection />

      <section id="how-it-works" className="scroll-mt-20 bg-card py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20 lg:px-8">
          <SectionHeading title="After you pick a price" />
          <ol className="space-y-7">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                <span aria-hidden className="font-display text-3xl font-extrabold leading-none text-forest-700">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="measure mt-1.5 leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Nine towns, nine kinds of soil"
            lead={`We are based in ${site.address.city}. Pick your city to see what we watch for on lawns there.`}
          />
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((c) => (
              <li key={c.slug} className="border-t border-border">
                <Link href={`/service-areas/${c.slug}`} className="group block py-4">
                  <span className="font-semibold underline-offset-4 group-hover:underline">{c.name}</span>
                  <span className="mt-0.5 block text-[15px] text-muted-foreground">{c.lawnNote}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20 lg:px-8">
          <div>
            <SectionHeading title="Things people ask before they call" />
            <p className="mt-5 text-muted-foreground">
              <Link href="/faq" className={textLink}>
                Read every question
              </Link>{" "}
              or{" "}
              <a href={phoneHref} className={`${textLink} nowrap`}>
                call us
              </a>
              .
            </p>
          </div>
          <Faq items={featuredFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
