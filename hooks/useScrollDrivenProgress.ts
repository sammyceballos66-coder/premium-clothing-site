"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SETTLED_EPSILON = 1e-5;

type ScrollDrivenProgressOptions = {
  scrub?: number;
  lerpStiffness?: number;
  /** When false, scroll listener stays but won't request frames */
  enabled?: boolean;
};

/**
 * Scroll → 0–1 progress via ScrollTrigger scrub.
 * Calls registered invalidate for R3F frameloop="demand".
 */
export function useScrollDrivenProgress({
  scrub = 1.35,
  lerpStiffness = 5.5,
  enabled = true,
}: ScrollDrivenProgressOptions = {}) {
  const target = useRef(0);
  const current = useRef(0);
  const invalidateRef = useRef<(() => void) | null>(null);
  const enabledRef = useRef(enabled);

  enabledRef.current = enabled;

  const requestRender = useCallback(() => {
    if (enabledRef.current) {
      invalidateRef.current?.();
    }
  }, []);

  const registerInvalidate = useCallback((fn: (() => void) | null) => {
    invalidateRef.current = fn;
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          target.current = self.progress;
          requestRender();
        },
      });
    });

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [scrub, requestRender]);

  const getProgress = useCallback(
    (delta: number) => {
      const before = current.current;
      const t = 1 - Math.exp(-lerpStiffness * delta);
      current.current += (target.current - current.current) * t;

      const isSettled =
        Math.abs(target.current - current.current) < SETTLED_EPSILON &&
        Math.abs(current.current - before) < SETTLED_EPSILON;

      if (!isSettled) {
        requestRender();
      }

      return current.current;
    },
    [lerpStiffness, requestRender],
  );

  return { getProgress, registerInvalidate, requestRender };
}
