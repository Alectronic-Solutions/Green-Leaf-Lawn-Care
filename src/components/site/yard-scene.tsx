"use client";

import { useEffect, useRef } from "react";
import { SceneFrames, type SceneHandle } from "@/components/site/scene-frames";
import type { YardJob } from "@/components/site/yard-jobs";

// The front yard at the top of the inner pages. The job on that page gets done
// as you scroll: rows get mown, leaves blow to the curb, the driveway clears.
// Pictures are rendered in Blender (public/scenes/yard).
const LAST = 15;

export function YardScene({ job }: { job: YardJob }) {
  const scene = useRef<SceneHandle>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return scene.current?.to(8, true);
    let frame = 0;
    const update = () => {
      frame = 0;
      scene.current?.to(LAST * Math.min(1, 0.2 + (0.8 * window.scrollY) / (window.innerHeight * 0.46)));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    return () => { window.removeEventListener("scroll", queue); cancelAnimationFrame(frame); };
  }, [job]);
  return (
    <div className="yard" aria-hidden>
      <SceneFrames handle={scene} dir={`yard/${job}`} count={LAST + 1} first={3} phoneStep={1} width={960} height={780} className="yard-picture" />
    </div>
  );
}
