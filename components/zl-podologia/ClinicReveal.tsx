"use client";

import {
  createElement,
  type CSSProperties,
  type JSX,
  type ReactNode,
} from "react";

type Props = {
  as?: keyof JSX.IntrinsicElements;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  delay?: number;
  [key: `data-${string}`]: string | number | boolean | undefined;
};

// Start once near the viewport. The server markup remains readable without JS.
// One observer serves every section, including cards mounted after a selection.
let observer: IntersectionObserver | undefined;
function observe(node: HTMLElement | null) {
  if (
    !node ||
    !("IntersectionObserver" in window) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer?.unobserve(entry.target);
        // A deep link or keyboard jump must never wait for the entrance.
        if (entry.boundingClientRect.top > window.innerHeight * 0.68)
          entry.target.setAttribute("data-clinic-enter", "");
      }
    },
    { rootMargin: "0px 0px 36px" },
  );
  observer.observe(node);
  return () => observer?.unobserve(node);
}

export function Reveal({
  as = "div",
  delay = 0,
  style,
  children,
  ...props
}: Props) {
  return createElement(
    as,
    {
      ...props,
      ref: observe,
      style: { ...style, "--enter-delay": Math.min(delay * 0.55, 100) + "ms" },
    },
    children,
  );
}
