"use client";
import { useEffect, useRef } from "react";

export function Botanical() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (
      !canvas ||
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData
    )
      return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    let cancelled = false;
    async function mount() {
      if (!canvas || cancelled || motion.matches || stop) return;
      const context = canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      if (!context) return;
      try {
        const { grow } = await import("./branch");
        if (!cancelled && !motion.matches && !stop)
          stop = grow(canvas, context);
      } catch {
        delete canvas.dataset.ready;
      }
    }
    function reset() {
      stop?.();
      stop = undefined;
    }
    function update() {
      if (motion.matches) reset();
      else void mount();
    }
    const timer = window.setTimeout(update, 650);
    motion.addEventListener("change", update);
    canvas.addEventListener("webglcontextlost", reset);
    canvas.addEventListener("webglcontextrestored", update);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      reset();
      motion.removeEventListener("change", update);
      canvas.removeEventListener("webglcontextlost", reset);
      canvas.removeEventListener("webglcontextrestored", update);
    };
  }, []);
  return <canvas aria-hidden="true" ref={ref} className="clinic-botanical" />;
}
