import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/site-footer";
import { YardScene } from "@/components/site/yard-scene";
import { Button } from "@/components/ui/button";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main id="main" className="flex-1">
          <section className="yard-hero fresh relative overflow-hidden pt-28 lg:pb-20 lg:pt-36">
            <div className="relative mx-auto grid max-w-7xl gap-2 px-4 sm:px-6 lg:min-h-[26rem] lg:grid-cols-2 lg:px-8">
              <div className="relative z-2">
                <h1 className="font-display mt-8 max-w-[16ch] text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
                  Somebody mowed over this page
                </h1>
                <p className="measure mt-5 text-lg leading-relaxed text-muted-foreground">
                  The address is wrong or the page has moved. One of these is probably what you wanted.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild variant="cta" size="lg">
                    <Link href="/quote">Get a free quote</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/">Back to home</Link>
                  </Button>
                </div>
              </div>
              <YardScene job="storm" />
            </div>
          </section>
          <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold">What we do</h2>
            <ul className="mt-6 grid gap-x-10 border-t-2 border-forest-950 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <li key={s.slug} className="border-b border-forest-700/30">
                  <Link href={`/services/${s.slug}`} className="block py-4 text-lg font-semibold underline-offset-4 hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
