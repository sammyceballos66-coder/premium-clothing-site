"use client";

import { useEffect, useRef, useState } from "react";

type UseInViewLoadOptions = {
  rootMargin?: string;
  threshold?: number;
};

/**
 * Defers heavy work until near viewport; tracks visibility for pausing render loop.
 */
export function useInViewLoad({
  rootMargin = "120px 0px",
  threshold = 0,
}: UseInViewLoadOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return { ref, shouldLoad, isVisible };
}
