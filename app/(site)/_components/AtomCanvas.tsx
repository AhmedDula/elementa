"use client";

import { useEffect, useRef } from "react";
import type { ChemicalElement } from "../data/elements";
import { mountAtomScene, type AtomSceneHandle } from "@/lib/atom/atomScene";

export default function AtomCanvas({
  element,
  className,
  scrollLinked = false,
}: {
  element: ChemicalElement;
  className?: string;
  scrollLinked?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const handle: AtomSceneHandle = mountAtomScene(canvas, element, { reducedMotion });

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        handle.setScroll(Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1));
      });
    };

    if (scrollLinked) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (scrollLinked) window.removeEventListener("scroll", onScroll);
      handle.dispose();
    };
  }, [element, scrollLinked]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
