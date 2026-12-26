"use client";

import {
  createElement,
  useEffect,
  useState,
  type CSSProperties,
  type JSX,
  type ReactNode,
} from "react";
import { useReducedMotionPreference } from "@/components/shell/motion";

type RevealTag = keyof JSX.IntrinsicElements;
type RevealVariant = "fade" | "line";

const REVEAL_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";
const REVEAL_THRESHOLD = 0.12;
const REVEAL_ROOT_MARGIN = "0px 0px 48px 0px";

interface RevealProps {
  [key: `data-${string}`]: string | number | boolean | undefined;
  children: ReactNode;
  as?: RevealTag;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  style?: CSSProperties;
}

interface RevealLinesProps {
  lines: ReactNode[];
  as?: RevealTag;
  className?: string;
  delay?: number;
  lineClassName?: string;
  stagger?: number;
  style?: CSSProperties;
}

export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  variant = "fade",
  style,
  ...attributes
}: RevealProps) {
  const reducedMotion = useReducedMotionPreference();
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || !node || isVisible) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) {
          return;
        }

        setIsVisible(true);
        observer.disconnect();
      },
      {
        threshold: REVEAL_THRESHOLD,
        rootMargin: REVEAL_ROOT_MARGIN,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isVisible, reducedMotion, node]);

  const fadeStyle: CSSProperties = {
    ...style,
    opacity: isVisible || reducedMotion ? 1 : 0,
    transform: isVisible || reducedMotion ? "translateY(0px)" : "translateY(14px)",
    transition: reducedMotion
      ? "none"
      : `opacity 520ms ${REVEAL_EASING} ${Math.min(delay, 160)}ms, transform 680ms ${REVEAL_EASING} ${Math.min(delay, 160)}ms`,
    willChange: isVisible || reducedMotion ? "auto" : "opacity, transform",
  };

  const lineOuterStyle: CSSProperties = {
    ...style,
    display: "block",
    overflow: "hidden",
  };

  const lineInnerStyle: CSSProperties = {
    display: "block",
    transform: isVisible || reducedMotion ? "translateY(0%)" : "translateY(110%)",
    transition: reducedMotion
      ? "none"
      : `transform 1100ms ${REVEAL_EASING} ${delay}ms`,
    willChange: "transform",
  };

  if (variant === "line") {
    return createElement(
      as,
      { ...attributes, ref: setNode, className, style: lineOuterStyle },
      createElement("span", { style: lineInnerStyle }, children),
    );
  }

  return createElement(as, { ...attributes, ref: setNode, className, style: fadeStyle }, children);
}

export function RevealLines({
  lines,
  as = "div",
  className,
  delay = 0,
  lineClassName,
  stagger = 80,
  style,
}: RevealLinesProps) {
  return createElement(
    as,
    { className, style },
    lines.map((line, index) => (
      <Reveal
        key={index}
        as="span"
        className={lineClassName ?? "block"}
        delay={delay + index * stagger}
        variant="line"
      >
        {line}
      </Reveal>
    )),
  );
}
