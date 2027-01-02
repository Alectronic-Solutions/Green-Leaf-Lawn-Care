import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { GrassHeight } from "@/components/site/grass-height";
import { JsonLd } from "@/components/site/json-ld";
import { Faq } from "@/components/site/faq";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { CtaBand, IconList, PageHero, SectionHeading } from "@/components/site/page-parts";
import { CityCard, ReviewCard, ServiceRows } from "@/components/site/cards";
import { JOB_BY_SERVICE } from "@/components/site/yard-jobs";
import { buildMetadata, faqLd, serviceLd } from "@/lib/seo";
import { services, getService, formatFrom, unitLabel } from "@/content/services";
import { cities } from "@/content/cities";
import { reviews } from "@/content/reviews";
import { site, phoneHref } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({
    title: `${s.name} in ${site.address.city}, ${site.address.region}`,
    description: `${s.summary} Serving ${site.address.city} and ${site.region}. From ${formatFrom(s).replace(" ", " ")}.`,
    path: `/services/${s.slug}`,
    image: s.image,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => !!s);
  const serviceReviews = reviews.filter((r) => r.service === service.slug).slice(0, 2);

  return (
    <>
      <JsonLd data={[serviceLd(service), faqLd(service.faqs)]} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        title={service.name}
        lead={service.summary}
        job={JOB_BY_SERVICE[service.slug]}
      >
        <Button asChild variant="cta" size="lg">
          <Link href={`/quote?service=${service.slug}`}>
            Price my lawn
          </Link>
        </Button>
        <Button asChild variant="glass" size="lg">
          <a href={phoneHref} className="group">
            <span className="nowrap">{site.phone.display}</span>
          </a>
        </Button>
      </PageHero>

      {/* Intro + what's included */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:px-8">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
              How we handle {service.short.toLowerCase()} in {site.region}
            </h2>
            {service.intro.map((p) => (
              <p key={p} className="measure">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="border-t-2 border-forest-700 pt-6">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-semibold">What is included</h2>
            </div>
            <IconList className="mt-6 text-[15px]" items={service.included} />
          </Reveal>
        </div>
      </section>

      {service.slug === "lawn-mowing" && <GrassHeight />}

      {/* Process */}
      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What to expect" />
          <RevealGroup as="ol" className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {service.process.map((step, i) => (
              <RevealItem as="li" key={step.title} className="border-t-2 border-forest-700 pt-5">
                <span className="font-display text-4xl font-extrabold text-forest-500">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.desc}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="grain on-dark rounded-lg bg-ink p-8 text-ink-foreground  sm:p-10">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-sm text-cream/85">Starting at</p>
                <p className="font-display flex flex-wrap items-baseline gap-x-2">
                  <span className="text-5xl font-semibold">${service.price.from}</span>
                  <span className="text-xl text-cream/75">{unitLabel[service.price.unit]}</span>
                </p>
              </div>
            </div>
            <p className="measure-narrow mt-6 leading-relaxed text-cream/80">
              Most lawns land close to the starting price. Your exact number is confirmed on site before the first visit,
              never on the invoice.
            </p>
            <Button asChild variant="cta" size="lg" className="mt-7">
              <Link href={`/quote?service=${service.slug}`}>
                See my exact price
              </Link>
            </Button>
          </Reveal>
          <div>
            <SectionHeading title="What changes the price" />
            <Reveal delay={0.1}>
              <IconList className="mt-7 text-base" items={service.pricingFactors} />
              <p className="measure mt-6 text-muted-foreground">
                New customers get {site.offers.firstVisitPct}% off their first visit, and there are never contracts or
                cancellation fees.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {serviceReviews.length > 0 && (
        <section className="bg-cream-deep py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title="Sample reviews" lead="Written for this concept site. Not real customers." />
            <RevealGroup className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {serviceReviews.map((r) => (
                <RevealItem key={r.name}>
                  <ReviewCard review={r} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
          <SectionHeading title={`${service.name} FAQ`} />
          <Reveal>
            <Faq items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Areas + related */}
      <section className="bg-card py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={`${service.name} near you`} />
          <RevealGroup className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((c) => (
              <RevealItem key={c.slug}>
                <CityCard city={c} />
              </RevealItem>
            ))}
          </RevealGroup>

          <SectionHeading title="Related services" className="mt-24" />
          <ServiceRows services={related} className="mt-8" />
        </div>
      </section>

      <CtaBand service={service.slug} title={`Ready for better ${service.short.toLowerCase()}?`} />
    </>
  );
}
