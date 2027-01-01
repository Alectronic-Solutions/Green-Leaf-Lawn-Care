"use client";

import { useEffect, useState } from "react";
import css from "./alive.module.css";

/** A line through the chart at today's date. Worked out in the browser, so it is never stale. */
export function ThisMonth() {
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const d = new Date();
    const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    setAt(((d.getMonth() + (d.getDate() - 0.5) / days) / 12) * 100);
  }, []);
  return at === null ? null : <i className={css.now} style={{ left: `${at}%` }} />;
}
