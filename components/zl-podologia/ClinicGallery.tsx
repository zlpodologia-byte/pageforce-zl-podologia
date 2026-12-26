"use client";
import {
  Children,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

export function ClinicGallery({
  children,
  storyRef,
}: {
  children: ReactNode;
  storyRef?: RefObject<HTMLDivElement | null>;
}) {
  const ownRef = useRef<HTMLDivElement>(null);
  const rail = storyRef ?? ownRef;
  const story = Boolean(storyRef);
  const [index, setIndex] = useState(0);
  const count = Children.count(children);
  function move(direction: number) {
    const node = rail.current;
    if (!node) return;
    const next = (index + direction + count) % count;
    const photo = node.children[next] as HTMLElement;
    node.scrollTo({
      left: photo.offsetLeft,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function sync() {
    const node = rail.current;
    if (!node) return;
    const step = (node.children[1] as HTMLElement)?.offsetLeft;
    if (step)
      setIndex(
        Math.max(0, Math.min(count - 1, Math.round(node.scrollLeft / step))),
      );
  }
  return (
    <div
      className="clinic-gallery"
      role="group"
      aria-label={story ? "Etapas do cuidado" : "Fotos do ambiente"}
    >
      <div className="gallery-controls">
        <span aria-live="polite" aria-atomic="true">
          0{index + 1} / 0{count}
        </span>
        <div aria-hidden="true">
          <i
            style={{
              width: 100 / count + "%",
              transform: "translateX(" + index * 100 + "%)",
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label={story ? "Etapa anterior" : "Ambiente anterior"}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label={story ? "Próxima etapa" : "Próximo ambiente"}
        >
          →
        </button>
      </div>
      <div
        className={story ? "clinic-story-rail" : "gallery-rail"}
        ref={rail}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
        onScroll={sync}
      >
        {children}
      </div>
    </div>
  );
}
