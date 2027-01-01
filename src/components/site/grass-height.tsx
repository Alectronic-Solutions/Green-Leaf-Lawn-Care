"use client";

import { useState } from "react";

import { assetPath } from "@/lib/asset-path";

/* A slice through the lawn. Taller blades feed deeper roots, so both move together.
   Blades and roots are drawn in a few layers, and only the layers are scaled. */
const SOIL = 190;
const PX = 38; // one inch
const rnd = (i: number, n: number) => (((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1;
const f = (n: number, d = 1) => n.toFixed(d);

// Each layer is one inch-high strip of cut blades, back to front.
const LAYERS = Array.from({ length: 6 }, (_, k) => ({
  cut: 1 - k * 0.018,
  fill: `url(#blade-${k % 3})`,
  shade: 0.62 + k * 0.076,
  d: Array.from({ length: 120 }, (_, i) => {
    const x = i * 6.75 + rnd(i, k) * 7 - 4;
    const w = 1.1 + rnd(i, k + 9) * 1.5;
    const lean = (rnd(i, k + 20) - 0.5) * 17;
    const bow = lean * (0.1 + rnd(i, k + 30) * 0.5);
    const top = 0.86 + rnd(i, k + 40) * 0.14;
    return `M${f(x - w)} 0Q${f(x + bow - w)} -.5 ${f(x + lean - w * 0.7)} -${f(top, 2)}L${f(x + lean + w * 0.7)} -${f(top - 0.012, 3)}Q${f(x + bow + w)} -.5 ${f(x + w)} 0Z`;
  }).join(""),
}));
const ROOTS = Array.from({ length: 5 }, (_, k) => ({
  deep: 1 - k * 0.16,
  d: Array.from({ length: 42 }, (_, i) => {
    const x = i * 19.5 + rnd(i, k + 50) * 19;
    const a = (rnd(i, k + 60) - 0.5) * 22;
    const b = (rnd(i, k + 70) - 0.5) * 30;
    const c = (rnd(i, k + 80) - 0.5) * 26;
    return `M${f(x)} 0C${f(x + a)} .25 ${f(x + b - a)} .5 ${f(x + b)} .72S${f(x + b + c)} .9 ${f(x + b + c / 2)} 1M${f(x + b * 0.45)} .42q${f(c / 2)} .08 ${f(c)} .2M${f(x + b * 0.8)} .6q${f(-c / 2)} .05 ${f(-c * 0.8)} .17`;
  }).join(""),
}));

function read(h: number) {
  if (h < 2) return ["Scalped", "Too little leaf to feed the roots. Bare soil heats up and weeds get the light."];
  if (h < 2.5) return ["Too short for summer", "Fine for the last cut in fall. In July it browns first."];
  if (h < 3) return ["Last cut of the year", "About 2.5 inches going into winter helps keep snow mold and voles away."];
  if (h <= 3.5) return ["Right where we mow", "3 inches in spring and fall, 3.5 in the heat. It shades its own soil and holds water."];
  return ["Getting long", "It starts to lie down and stay damp. Take off a third at most, then the rest next week."];
}

export function GrassHeight() {
  const [h, setH] = useState(3);
  const [title, body] = read(h);
  const top = h * PX;
  const root = 30 + h * 34;
  return (
    <section aria-labelledby="grass-height" className="bg-sage-100 pt-20 lg:pt-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-8">
        <div>
          <h2 id="grass-height" className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Short grass has short roots</h2>
          <p className="measure mt-4 text-lg text-muted-foreground">Slide the mower deck up and down and watch what happens under the soil.</p>
        </div>
        <div>
          <label htmlFor="deck" className="flex items-baseline justify-between gap-4 text-lg font-semibold">
            Mowing height <span className="font-display text-4xl font-extrabold tabular-nums text-forest-700">{h} in</span>
          </label>
          <input id="deck" type="range" min={1} max={4.5} step={0.25} value={h} onChange={(e) => setH(+e.target.value)} aria-valuetext={`${h} inches. ${title}. ${body}`} className="mt-1 h-11 w-full cursor-pointer accent-forest-700" />
          <div aria-hidden="true" className="mt-2 min-h-[6.5rem]">
            <p className="text-xl font-semibold">{title}</p>
            <p className="measure mt-1 text-muted-foreground">{body}</p>
          </div>
        </div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" className="mt-6 block h-[19rem] w-full sm:h-[25rem]">
        <defs>
          {[["#1f4a1c", "#5f9a34", "#a9cf62"], ["#183d1a", "#3f7d2c", "#86b84a"], ["#2a5420", "#77a93c", "#c6dd84"]].map((c, k) => (
            <linearGradient key={k} id={`blade-${k}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-1">
              <stop offset="0" stopColor={c[0]} />
              <stop offset=".45" stopColor={c[1]} />
              <stop offset="1" stopColor={c[2]} />
            </linearGradient>
          ))}
        </defs>
        {LAYERS.map((l, k) => (
          <g key={k} transform={`translate(0 ${SOIL + 4})`} style={{ filter: `brightness(${l.shade.toFixed(2)})` }}>
            <path d={l.d} fill={l.fill} style={{ transform: `scaleY(${(top * l.cut).toFixed(1)})`, transition: "transform .3s cubic-bezier(.2,.7,.2,1)" }} />
          </g>
        ))}
        <image href={assetPath("/images/soil.webp")} x="0" y={SOIL} width="800" height="210" preserveAspectRatio="xMidYMin slice" />
        {ROOTS.map((r, k) => (
          <g key={k} transform={`translate(0 ${SOIL})`}>
            <path d={r.d} fill="none" stroke="#efe3c6" strokeOpacity={0.72 - k * 0.08} strokeWidth={1.25 - k * 0.14} style={{ vectorEffect: "non-scaling-stroke", transform: `scaleY(${(root * r.deep).toFixed(1)})`, transition: "transform .5s cubic-bezier(.2,.7,.2,1)" }} />
          </g>
        ))}
        <path d="M0 0H800" stroke="var(--mower)" strokeWidth="2.5" style={{ transform: `translateY(${SOIL - top}px)`, transition: "transform .3s cubic-bezier(.2,.7,.2,1)" }} />
      </svg>
    </section>
  );
}
