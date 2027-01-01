import Link from "next/link";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/site/json-ld";
import { Reveal } from "@/components/site/reveal";
import { YardScene } from "@/components/site/yard-scene";
import type { YardJob } from "@/components/site/yard-jobs";
import { breadcrumbLd } from "@/lib/seo";
import { site, phoneHref } from "@/config/site";
import { cn } from "@/lib/utils";
import css from "./alive.module.css";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/50" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="font-medium text-foreground">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="transition-colors hover:text-primary">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Top of every inner page: breadcrumbs, title, lead, optional actions and icon. */
export function PageHero({
  crumbs,
  title,
  lead,
  children,
  aside,
  job,
}: {
  crumbs: Crumb[];
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  /** Shows the yard with this job getting done as the page scrolls. */
  job?: YardJob;
}) {
  return (
    <section
      className={cn(
        "fresh relative overflow-hidden pt-28 lg:pt-36",
        job ? "yard-hero lg:pb-20" : "pb-14 lg:pb-16"
      )}
    >
      <div className={cn("relative mx-auto grid max-w-7xl px-4 sm:px-6 lg:px-8", job ? "gap-2 lg:min-h-[26rem] lg:grid-cols-2" : "gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end")}>
        <div className="relative z-2">
          <Breadcrumbs items={crumbs} />
          <h1 className={cn("font-display max-w-[20ch] text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl", "mt-8")}>
            {title}
          </h1>
          {lead && <p className="measure mt-5 text-lg leading-relaxed text-muted-foreground">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {job && <YardScene job={job} />}
        {aside}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  lead,
  align = "left",
  className,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", className)}>
      <h2 className={cn("font-display max-w-[22ch] text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem]", align === "center" && "mx-auto")}>
        {title}
      </h2>
      {lead && (
        <p className={cn("measure mt-4 text-lg leading-relaxed text-muted-foreground", align === "center" && "mx-auto")}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}

/** The closing call to action used at the bottom of most pages. */
export function CtaBand({
  title = "Ready to hand off the lawn?",
  lead = "Get a price in under a minute, or call and we will walk you through it.",
  service,
}: {
  title?: string;
  lead?: string;
  service?: string;
}) {
  return (
    <section className={cn("fresh", css.lawn)} style={{ "--blades": "url(/images/turf.avif)" } as React.CSSProperties}>
      <div aria-hidden className={css.passes}>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} className={css.pass} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
      <div aria-hidden className={css.grass} />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-32">
        <h2 className="font-display relative max-w-[18ch] text-4xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h2>
        <p className="measure-narrow relative mt-5 text-lg font-medium leading-relaxed">{lead}</p>
        <div className="relative mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="cta" size="lg">
            <Link href={service ? `/quote?service=${service}` : "/quote"}>
              Get my free quote
            </Link>
          </Button>
          <Button asChild variant="glass" size="lg">
            <a href={phoneHref} className="group">
              <span className="nowrap">{site.phone.display}</span>
            </a>
          </Button>
        </div>
        <p className="relative mt-8 text-[15px] font-medium">
          Open {site.hours
            .filter((h) => h.opens)
            .map((h) => `${h.days} ${h.label}`)
            .join(", ")}
          . Estimates are free.
        </p>
      </div>
    </section>
  );
}

/** Round monogram used instead of stock-photo avatars. */
export function Monogram({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .replace(/[^A-Z]/gi, "")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden
      className={cn(
        "font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-sage-100 to-sage-200 text-sm font-extrabold text-forest-800 ring-1 ring-inset ring-paper/60",
        className
      )}
    >
      {initials}
    </span>
  );
}

/** A plain list with a small grass-blade tick, for what a service includes. */
export function IconList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("blade-list space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  );
}
