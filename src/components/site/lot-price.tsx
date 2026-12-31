"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/content/services";
import { FREQUENCIES, LOT_TIERS, firstVisitPrice, visitPrice } from "@/lib/pricing";
import { site, phoneHref } from "@/config/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

// The homepage opening: a lot seen from above, drawn to scale. Every light and
// dark stripe is one real pass of a 52-inch mower, so a bigger lot shows
// exactly how much more mowing it takes, next to what that costs.

const FT = 2.4; // drawing units per foot
const DECK_FT = 52 / 12;
const CX = 320;
const FRONT = 528; // front edge of every lot, along the sidewalk
const MAX_SIDE = Math.sqrt(LOT_TIERS[LOT_TIERS.length - 1].sqft);
const PASS = DECK_FT * FT;
const MAX_PASSES = Math.round(MAX_SIDE / DECK_FT);

const passesFor = (sqft: number) => Math.round(Math.sqrt(sqft) / DECK_FT);
const fmt = (n: number) => n.toLocaleString("en-US");
const mowing = getService("lawn-mowing") ?? services[0];
const OPTIONS = ["weekly", "biweekly", "onetime"] as const;

function Plan({ index }: { index: number }) {
  const side = Math.sqrt(LOT_TIERS[index].sqft) * FT;
  const full = MAX_SIDE * FT;
  const passes = passesFor(LOT_TIERS[index].sqft);
  const first = Math.floor((MAX_PASSES - passes) / 2);
  const left = CX - (MAX_PASSES * PASS) / 2;

  return (
    <svg viewBox="0 0 640 600" className="lot-plan" aria-hidden focusable="false">
      {/* Street and sidewalk run the full width of the page. */}
      <rect x="-1600" y="534" width="4000" height="9" fill="var(--concrete)" />
      <rect x="-1600" y="553" width="4000" height="400" fill="var(--steel)" />
      <path d="M-1600 588H2400" stroke="var(--wheat-400)" strokeWidth="2.5" strokeDasharray="26 20" />

      {/* Neighbors, until the lot grows over them. */}
      <g className="lot-fade" style={{ opacity: index < 2 ? 1 : 0 }}>
        {[34, 506].map((x) => (
          <g key={x} transform={`translate(${x} 404)`}>
            <rect width="100" height="72" fill="var(--forest-900)" />
            <path d="M0 0 36 36H64L100 0M0 72 36 36M100 72 64 36" stroke="var(--forest-700)" strokeWidth="2" fill="none" />
          </g>
        ))}
      </g>

      {/* The lawn, one stripe per pass. */}
      <g>
        {Array.from({ length: MAX_PASSES }, (_, i) => {
          const on = i >= first && i < first + passes;
          return (
            <rect
              key={i}
              className="lot-pass"
              x={left + i * PASS}
              y={FRONT - full}
              width={PASS + 0.4}
              height={full}
              fill={i % 2 ? "var(--stripe-dark)" : "var(--stripe-light)"}
              style={{
                transform: `scaleY(${on ? side / full : 0})`,
                transitionDelay: `${Math.abs(i - MAX_PASSES / 2) * 9}ms`,
              }}
            />
          );
        })}
      </g>

      {/* Driveway, path and beds. */}
      <path d="M357 470h30v83h-30z" fill="var(--concrete)" />
      <path d="M296 486h9v48h-9z" fill="var(--concrete)" />
      <path d="M252 484h40v13h-40zM309 484h47v13h-47z" fill="var(--mulch)" />
      {[260, 272, 284, 317, 330, 343].map((x) => (
        <circle key={x} cx={x} cy="491" r="5" fill="var(--moss-300)" />
      ))}
      <path d="M262 404h150v76H262z" fill="var(--forest-950)" opacity="0.28" />
    </svg>
  );
}

const TREES = [
  [246, 366, 19],
  [392, 384, 15],
  [226, 508, 12],
  [418, 498, 13],
] as const;

/** The house, folded up from flat pieces with CSS 3D transforms. */
function House() {
  return (
    <div className="lot-house">
      <span className="wall front"><b /><b /><b /></span>
      <span className="wall side" />
      <span className="wall west" />
      <span className="gable east" />
      <span className="gable west" />
      <span className="roof back" />
      <span className="roof fore" />
      <span className="wall garage"><b /></span>
      <span className="wall garage-side" />
      <span className="roof garage-roof" />
    </div>
  );
}

export function LotPrice() {
  const [index, setIndex] = useState(1);
  const [freq, setFreq] = useState<(typeof OPTIONS)[number]>("weekly");
  const lot = LOT_TIERS[index];
  const price = visitPrice(mowing, lot, freq);

  return (
    <section className="lot-hero on-dark text-cream">
      <div className="lot-grid">
        <div className="lot-head">
          <h1 className="font-display text-[2.1rem] font-semibold leading-[1.05] sm:text-5xl lg:text-[3.75rem]">
            Slide to your lot size. That&rsquo;s your mowing price.
          </h1>
          <p className="mt-5 hidden max-w-[27rem] text-lg leading-relaxed text-cream/90 lg:block">
            We mow, feed and clean up lawns in {site.address.city} and across {site.region}. Same crew, same day, every
            week.
          </p>
        </div>

        <div className="lot-view" aria-hidden>
          <div className="lot-scene">
            <Plan index={index} />
            <House />
            {TREES.map(([x, y, r]) => (
              <span key={x} className="lot-tree" style={{ left: x, top: y, "--r": `${r}px` } as React.CSSProperties}>
                <i /><i /><i /><i /><i />
              </span>
            ))}
            <span className="lot-mower"><i /><i /></span>
          </div>
        </div>

        <div className="lot-controls">
          <p className="flex flex-wrap items-baseline gap-x-3" aria-live="polite">
            <span className="font-display text-6xl font-semibold leading-none tabular-nums lg:text-7xl">${price}</span>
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
                    freq === key ? "bg-cream text-forest-950" : "hover:bg-cream/10"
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
