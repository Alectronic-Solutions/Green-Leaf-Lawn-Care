import Link from "next/link";
import { formatFrom, getService } from "@/content/services";
import { cn } from "@/lib/utils";
import { ThisMonth } from "./this-month";
import css from "./alive.module.css";

// The lawn year as a planting-chart: which months each service runs, with its
// starting price. Months are 0 to 11.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const ROWS: { slug: string; runs: number[]; when: string; tone: string }[] = [
  { slug: "spring-cleanup", runs: [1, 2], when: "February and March", tone: "bg-moss-300" },
  { slug: "lawn-mowing", runs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], when: "Weekly March through October, every two or three weeks in winter", tone: "bg-forest-500" },
  { slug: "fertilization", runs: [1, 3, 5, 8, 10], when: "February, April, June, September and November", tone: "bg-forest-700" },
  { slug: "aeration-overseeding", runs: [2, 8, 9], when: "Best in September and October, or March", tone: "bg-wheat-500" },
  { slug: "leaf-removal", runs: [10, 11], when: "November and December", tone: "bg-ember" },
  { slug: "storm-cleanup", runs: [0, 1, 2, 10, 11], when: "November through March", tone: "bg-[oklch(0.66_0.06_230)]" },
];

export function YearChart() {
  return (
    <div>
      <div aria-hidden className="mb-2 hidden grid-cols-[17rem_1fr] gap-8 md:grid">
        <span />
        <div className="grid grid-cols-12 text-center text-sm text-muted-foreground">
          {MONTHS.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
      <ul className="border-t border-border">
        {ROWS.map((row) => {
          const s = getService(row.slug);
          if (!s) return null;
          return (
            <li key={row.slug} className="border-b border-border">
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-x-8 gap-y-3 py-5 md:grid-cols-[17rem_1fr] md:items-center"
              >
                <span className="flex items-baseline justify-between gap-4 md:block">
                  <span className="text-lg font-semibold underline-offset-4 group-hover:underline">{s.name}</span>
                  <span className="shrink-0 text-[15px] text-muted-foreground md:mt-1 md:block">
                    From {formatFrom(s)}
                  </span>
                </span>
                <span>
                  <span aria-hidden className={cn(css.row, "grid h-7 grid-cols-12 bg-sage-100")}>
                    {MONTHS.map((m, i) => (
                      <span key={m} className="border-r border-card last:border-0">
                        {row.runs.includes(i) && <span className={cn("block h-full", css.month, row.tone)} style={{ "--m": i } as React.CSSProperties} />}
                      </span>
                    ))}
                    <ThisMonth />
                  </span>
                  <span className="mt-2 block text-[15px] text-muted-foreground">{row.when}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[15px] text-muted-foreground">The dark line is today.</p>
    </div>
  );
}
