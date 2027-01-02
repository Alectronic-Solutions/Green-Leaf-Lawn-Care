import { buildMetadata } from "@/lib/seo";
import { PageHero, SectionHeading, CtaBand } from "@/components/site/page-parts";
import { ServiceRows } from "@/components/site/cards";
import { YearChart } from "@/components/site/year-chart";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/config/site";

export const metadata = buildMetadata({
  title: "Lawn Care Services",
  description: `Mowing, fertilization, aeration, leaf removal, spring cleanup and storm cleanup in ${site.address.city} and ${site.region}. See starting prices and the seasonal calendar.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        job="spring"
        title="Lawn care for every season"
        lead={`Six services, one local crew, and upfront pricing on all of them. Pick what you need or let us plan the whole year for your lawn in ${site.region}.`}
      >
        <Button asChild variant="cta" size="lg">
          <Link href="/quote">
            Get a free quote
          </Link>
        </Button>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceRows services={services} className="" />
        </div>
      </section>

      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What your lawn needs, when it needs it"
            lead="Valley grass grows hardest in spring and fall. This is the calendar our crews follow for most lawns around here."
          />
          <Reveal className="mt-12">
            <YearChart />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
