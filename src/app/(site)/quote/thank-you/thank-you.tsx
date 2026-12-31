"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { readLastLeadRaw } from "@/lib/forms";
import { useClientValue } from "@/lib/use-client-value";
import { site, phoneHref } from "@/config/site";

export function ThankYou() {
  const raw = useClientValue(readLastLeadRaw, null);
  const lead = useMemo<Record<string, string> | null>(() => {
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [raw]);
  const first = lead?.name?.split(" ")[0];

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-sage-50 to-cream px-4 pb-24 pt-32 sm:px-6 lg:pt-40">
      <div aria-hidden className="stripes absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto max-w-2xl text-center">
        <h1 className="font-display mt-6 text-4xl font-extrabold leading-tight sm:text-5xl">
          {first ? `Thanks, ${first}. We got it.` : "Thanks. We got your request."}
        </h1>
        <p className="measure mx-auto mt-5 text-lg leading-relaxed text-muted-foreground">
          {lead?.estimate
            ? `Your ${lead.service_name?.toLowerCase() ?? "lawn care"} estimate is ${lead.estimate}. `
            : ""}
          We will call within one business day to confirm the details and set your start date.
        </p>
        {site.demoMode && (
          <p className="mx-auto mt-4 max-w-md rounded-2xl bg-wheat-100 px-4 py-3 text-sm text-foreground/80">
            This is a demo site by {site.builtBy.name}. Nothing was sent. Connect a form endpoint in the site config to
            receive real leads.
          </p>
        )}

        <ol className="mt-12 grid gap-4 text-left sm:grid-cols-3">
          {[
            { title: "We call you", desc: "Within one business day, at the number you gave us." },
            { title: "Quick site visit", desc: "A crew lead confirms the price. Takes ten minutes." },
            { title: "Service starts", desc: "Same crew, same day, every week after that." },
          ].map((s) => (
            <li key={s.title} className="border-t-2 border-forest-700 pt-4">
              <p className="font-semibold">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="cta" size="lg">
            <a href={phoneHref} className="group">
              Call now: <span className="nowrap">{site.phone.display}</span>
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/blog">
              Read lawn care tips
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
