import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/page-parts";
import { ContactForm } from "@/components/site/contact-form";
import { ServiceMap } from "@/components/site/service-map";
import { Reveal } from "@/components/site/reveal";
import { site, phoneHref, smsHref, mailHref, addressLine } from "@/config/site";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: `Call, text or email ${site.name}. ${addressLine}. ${site.phone.display}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        job="mow"
        title="Talk to a real person"
        lead="Call, text, or send a note. Our office answers during business hours and replies to messages within one business day."
      />

      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
          <div>
            <dl className="border-b border-forest-700/40 text-lg">
              {[
                { label: "Call", value: site.phone.display, href: phoneHref },
                { label: "Text", value: site.phone.display, href: smsHref },
                { label: "Email", value: site.email, href: mailHref },
                { label: "Shop", value: addressLine },
                ...site.hours.map((h) => ({ label: h.days, value: h.label, href: undefined })),
              ].map((c) => (
                <div key={c.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-forest-700/40 py-3.5">
                  <dt className="text-muted-foreground">{c.label}</dt>
                  <dd className="font-semibold [overflow-wrap:anywhere]">
                    {c.href ? <a href={c.href} className="underline underline-offset-4 hover:text-primary">{c.value}</a> : c.value}
                  </dd>
                </div>
              ))}
            </dl>
            <ServiceMap active="maple-grove" className="mt-10" />
          </div>

          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-extrabold">Send us a note</h2>
            <p className="mt-2 text-muted-foreground">
              Looking for a price? The <Link href="/quote" className="font-semibold text-primary underline-offset-4 hover:underline">instant quote</Link> is faster.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
