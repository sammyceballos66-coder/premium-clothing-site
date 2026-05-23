"use client";

import { useEffect, useState } from "react";

const MOBILE_MQ = "(max-width: 768px)";
const MOBILE_DPR = 1;
const DESKTOP_DPR_CAP = 1.75;

/** Lower pixel ratio on mobile; cap retina on desktop */
export function useAdaptiveDpr() {
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);

    const update = () => {
      if (mq.matches) {
        setDpr(MOBILE_DPR);
        return;
      }
      setDpr(Math.min(window.devicePixelRatio || 1, DESKTOP_DPR_CAP));
    };

    update();
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);

    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return dpr;
}
