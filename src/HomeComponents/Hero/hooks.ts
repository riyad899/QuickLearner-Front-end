"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export function useInView(ref: RefObject<HTMLElement | null>, threshold = 0.12) {
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return vis;
}

export function useMultiLayerParallax(
  ref: RefObject<HTMLElement | null>,
  speeds = { bg: 0.12, mid: 0.22, content: 0.38 }
) {
  const [offsets, setOffsets] = useState({ bgY: 0, midY: 0, contentY: 0 });
  const targetRef = useRef({ bgY: 0, midY: 0, contentY: 0 });
  const currentRef = useRef({ bgY: 0, midY: 0, contentY: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const calc = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2 - vh / 2;

      targetRef.current = {
        bgY: center * speeds.bg,
        midY: center * speeds.mid,
        contentY: center * speeds.content * 0.5,
      };
    };

    const animate = () => {
      const target = targetRef.current;
      const current = currentRef.current;
      const lerp = 0.07;

      currentRef.current = {
        bgY: current.bgY + (target.bgY - current.bgY) * lerp,
        midY: current.midY + (target.midY - current.midY) * lerp,
        contentY: current.contentY + (target.contentY - current.contentY) * lerp,
      };

      setOffsets({ ...currentRef.current });
      rafRef.current = requestAnimationFrame(animate);
    };

    calc();
    window.addEventListener("scroll", calc, { passive: true });
    window.addEventListener("resize", calc, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", calc);
      window.removeEventListener("resize", calc);
      cancelAnimationFrame(rafRef.current);
    };
  }, [ref, speeds.bg, speeds.mid, speeds.content]);

  return offsets;
}
