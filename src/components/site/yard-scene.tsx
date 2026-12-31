import type { CSSProperties } from "react";
import { House, TREES } from "@/components/site/house";

// The front yard at the top of the inner pages. The job on that page gets done
// as you scroll: rows get mown, leaves blow to the curb, the driveway clears.
// All CSS (see .yard in globals.css): one number, --p, runs 0 to 1 with the scroll.

export type YardJob = "mow" | "feed" | "aerate" | "leaves" | "spring" | "snow";

export const JOB_BY_SERVICE: Record<string, YardJob> = {
  "lawn-mowing": "mow",
  fertilization: "feed",
  "aeration-overseeding": "aerate",
  "leaf-removal": "leaves",
  "spring-cleanup": "spring",
  "snow-removal": "snow",
};

const W = 380;
const D = 356;
const ROWS: Record<YardJob, number> = { mow: 12, feed: 5, aerate: 12, leaves: 12, spring: 8, snow: 0 };
/** Same scatter on the server and in the browser. */
const spot = (n: number, salt: number) => {
  const v = Math.sin(n * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
/** Keep loose things off the house. */
const onLawn = (n: number) => {
  let x = 0;
  let y = 0;
  for (let k = 0; k < 9; k++) {
    x = 10 + spot(n, k * 2) * (W - 26);
    y = 10 + spot(n, k * 2 + 1) * (D - 26);
    if (!(x > 96 && x < 272 && y > 200 && y < 330)) break;
  }
  return { x: Math.round(x), y: Math.round(y) };
};
const vars = (v: Record<string, string | number>) => v as CSSProperties;

export function YardScene({ job }: { job: YardJob }) {
  const rows = ROWS[job];
  const w = rows ? W / rows : 0;
  const moving = job === "mow" || job === "feed" || job === "spring";
  return (
    <div className={`yard yard-${job}`} aria-hidden>
      <div className="yard-scene">
        <span className="yard-edge" />
        <span className="yard-edge yard-edge-side" />
        <div className="yard-lawn">
          {Array.from({ length: rows }, (_, i) => (
            <i key={i} className={`yard-row ${i % 2 ? "odd" : ""}`} style={vars({ left: `${i * w}px`, width: `${w + 0.5}px`, "--n": i, "--rows": rows })} />
          ))}
          <b className="yard-drive" />
          <b className="yard-path" />
          {job === "snow" && (
            <>
              <b className="yard-drive yard-cover" />
              <b className="yard-path yard-cover" />
            </>
          )}
          {job === "aerate" &&
            Array.from({ length: 64 }, (_, n) => {
              const x = 14 + (n % 8) * 47 + (Math.floor(n / 8) % 2) * 18;
              const y = 12 + Math.floor(n / 8) * 43;
              return x > 92 && x < 276 && y > 200 && y < 335 ? null : (
                <u key={n} className="yard-plug" style={vars({ left: `${x}px`, top: `${y}px`, "--n": Math.floor(n / 8) + (n % 8) / 8 })}><s /></u>
              );
            })}
        </div>
        {(job === "leaves" || job === "spring") &&
          Array.from({ length: job === "leaves" ? 74 : 34 }, (_, n) => {
            const { x, y } = onLawn(n + 3);
            const px = 24 + spot(n, 31) * 74;
            const py = D + 8 + spot(n, 32) * 22;
            return (
              <em key={n} className="yard-leaf" style={vars({
                left: `${x + 130}px`, top: `${y + 172}px`,
                "--dx": `${Math.round(px - x)}px`, "--dy": `${Math.round(py - y)}px`,
                "--z": `${Math.round(6 + spot(n, 33) * 26)}px`, "--turn": `${Math.round(spot(n, 34) * 360)}deg`,
                "--late": (y / D * 0.55).toFixed(2), "--leaf": `var(--leaf-${(n % 4) + 1})`,
              })} />
            );
          })}
        <House />
        {TREES.map(([x, y, r]) => (
          <span key={x} className="lot-tree" style={vars({ left: `${x}px`, top: `${y}px`, "--r": `${r}px` })}>
            <i /><i /><i /><i /><i />
          </span>
        ))}
        {job === "snow" && <><span className="yard-bank" /><span className="yard-bank two" /></>}
        {moving && <span className="lot-mower yard-mower" style={vars({ "--rows": rows, "--w": `${w}px` })}><i /><i /></span>}
      </div>
    </div>
  );
}
