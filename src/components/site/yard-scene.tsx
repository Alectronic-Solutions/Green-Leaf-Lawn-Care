"use client";

import { useEffect, useRef } from "react";
import { PhotoScene, type PhotoHandle } from "@/components/site/photo-scene";
import type { YardJob } from "@/components/site/yard-jobs";
import type { Path } from "@/lib/photo-gl";

// A real yard at the top of the inner pages, one photo per job (public/photos/yard).
// You walk a few steps up the lawn as the page scrolls.
const walk: Path = (_, p) => ({ x: 0.05 * p, z: 0.3 * p, zoom: 1 + 0.12 * p });

export function YardScene({ job }: { job: YardJob }) {
  const scene = useRef<PhotoHandle>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      scene.current?.to(0, Math.min(1, window.scrollY / (window.innerHeight * 0.7)));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    return () => { window.removeEventListener("scroll", queue); cancelAnimationFrame(frame); };
  }, [job]);
  return <PhotoScene handle={scene} dir={`yard/${job}`} width={1400} height={1100} at={[0.5, 0.6]} path={walk} phone="(max-width: 767px)" className="yard" />;
}
