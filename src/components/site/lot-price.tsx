"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/content/services";
import { FREQUENCIES, LOT_TIERS, firstVisitPrice, visitPrice } from "@/lib/pricing";
import { site, phoneHref } from "@/config/site";
import { track } from "@/lib/analytics";
import { SceneFrames, type SceneHandle } from "@/components/site/scene-frames";
import { cn } from "@/lib/utils";

// The homepage opening: a lot modeled to scale. Every light and dark stripe is
// one real pass of a 52-inch mower, so a bigger lot shows exactly how much more
// mowing it takes, next to what that costs. The mower cuts it as you scroll.

const DECK_FT = 52 / 12;
/** Pictures per lot size in public/scenes/lot, from the first pass to the last. */
const STEPS = 7;

const passesFor = (sqft: number) => Math.round(Math.sqrt(sqft) / DECK_FT);
const fmt = (n: number) => n.toLocaleString("en-US");
const mowing = getService("lawn-mowing") ?? services[0];
const OPTIONS = ["weekly", "biweekly", "onetime"] as const;

export function LotPrice() {
  const [index, setIndex] = useState(1);
  const [freq, setFreq] = useState<(typeof OPTIONS)[number]>("weekly");
  const lot = LOT_TIERS[index];
  const price = visitPrice(mowing, lot, freq);
  const scene = useRef<SceneHandle>(null);
  const shown = useRef(index);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = () => (still ? 3 : Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85))) * (STEPS - 1));
    const base = index * STEPS;
    if (shown.current !== index) {
      shown.current = index;
      scene.current?.swap(base + step(), base, base + STEPS - 1);
    } else scene.current?.to(base + step(), true);
    if (still) return;
    const onScroll = () => scene.current?.to(base + step());
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [index]);

  return (
    <section className="lot-hero fresh">
      <div className="lot-grid">
        <div className="lot-head">
          <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.75rem]">
            Slide to your lot size. That&rsquo;s your mowing price.
          </h1>
          <p className="mt-5 hidden max-w-[27rem] text-lg leading-relaxed text-cream/90 lg:block">
            We mow, feed and clean up lawns in {site.address.city} and across {site.region}. Same crew, same day, every
            week.
          </p>
        </div>

        <div className="lot-view">
          <SceneFrames handle={scene} dir="lot" count={LOT_TIERS.length * STEPS} first={STEPS} range={[STEPS, 2 * STEPS - 1]} phoneStep={1} width={1200} height={1050} className="lot-picture" />
        </div>

        <div className="lot-controls">
          <p className="flex flex-wrap items-baseline gap-x-3" aria-live="polite">
            <span className="font-display text-6xl font-extrabold leading-none tabular-nums lg:text-7xl">${price}</span>
            <span className="text-lg">{freq === "onetime" ? "for one visit" : "a visit"}</span>
            <span className="basis-full pt-2 text-[15px] text-cream/90">
              {fmt(lot.sqft)} sq ft is {passesFor(lot.sqft)} passes of a 52 inch mower.
            </span>
          </p>

          <label htmlFor="lot-size" className="mt-5 flex justify-between text-[15px] font-medium">
            Lot size <span className="tabular-nums">{lot.label}</span>
          </label>
          <input
            id="lot-size"
            type="range"
            min={0}
            max={LOT_TIERS.length - 1}
            step={1}
            value={index}
            aria-valuetext={`${lot.label}, about ${fmt(lot.sqft)} square feet, $${price} a visit`}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="lot-range"
          />

          <fieldset className="mt-3">
            <legend className="sr-only">How often</legend>
            <div className="grid grid-cols-[auto_1fr_auto] overflow-hidden rounded-xl border border-cream/40">
              {OPTIONS.map((key, i) => (
                <label
                  key={key}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-center px-3 text-center text-sm font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-current sm:px-4",
                    i > 0 && "border-l border-cream/40",
                    freq === key ? "bg-forest-950 text-paper" : "hover:bg-cream/10"
                  )}
                >
                  <input type="radio" name="lot-frequency" value={key} checked={freq === key} onChange={() => setFreq(key)} className="sr-only" />
                  {FREQUENCIES[key].label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Button asChild variant="cta" size="lg" className="w-full sm:w-auto">
              <Link href={`/quote?service=lawn-mowing&lot=${lot.key}&freq=${freq}`}>
                Get my first visit for ${firstVisitPrice(price)}
              </Link>
            </Button>
            <a
              href={phoneHref}
              onClick={() => track("call_click", { location: "hero" })}
              className="hidden py-2 text-[15px] font-semibold underline underline-offset-4 sm:block"
            >
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
