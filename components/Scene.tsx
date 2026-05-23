"use client";

import { Suspense, memo } from "react";
import dynamic from "next/dynamic";
import ScenePlaceholder from "./ScenePlaceholder";
import { useInViewLoad } from "@/hooks/useInViewLoad";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => <ScenePlaceholder />,
});

type SceneProps = {
  className?: string;
};

function SceneLazy({ className }: SceneProps) {
  const { ref, shouldLoad, isVisible } = useInViewLoad({
    rootMargin: "80px 0px",
  });

  return (
    <div ref={ref} className={className}>
      {shouldLoad ? (
        <Suspense fallback={<ScenePlaceholder className="opacity-95" />}>
          <SceneCanvas
            isVisible={isVisible}
            className="absolute inset-0 h-full w-full"
          />
        </Suspense>
      ) : (
        <ScenePlaceholder className="opacity-95" />
      )}
    </div>
  );
}

export default memo(SceneLazy);
