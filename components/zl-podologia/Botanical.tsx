"use client";
import { useEffect, useRef } from "react";

export function Botanical() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let disposed = false;
    let pending = false;
    let timer: number | undefined;
    let stop: (() => void) | undefined;
    const eligible = () => visible && !document.hidden && !motion.matches && !disposed;

    async function mount() {
      if (!eligible() || pending || stop) return;
      pending = true;
      try {
        const context = canvas?.getContext("webgl2", {
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        if (!canvas || !context || context.isContextLost()) return;
        const { grow } = await import("./branch");
        if (eligible() && !context.isContextLost()) stop = grow(canvas, context);
      } catch {
        // The server-rendered sprig stays visible if WebGL is unavailable.
        if (canvas) delete canvas.dataset.ready;
      } finally {
        pending = false;
      }
    }
    function reset() {
      clearTimeout(timer);
      stop?.();
      stop = undefined;
    }
    function update() {
      clearTimeout(timer);
      if (motion.matches) reset();
      // Once mounted, branch.ts pauses its render loop outside the viewport.
      else if (!stop && eligible()) timer = window.setTimeout(mount, 650);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    canvas.addEventListener("webglcontextlost", reset);
    canvas.addEventListener("webglcontextrestored", update);
    return () => {
      disposed = true;
      observer.disconnect();
      reset();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
      canvas.removeEventListener("webglcontextlost", reset);
      canvas.removeEventListener("webglcontextrestored", update);
    };
  }, []);
  return <canvas aria-hidden="true" ref={ref} className="clinic-botanical" />;
}
