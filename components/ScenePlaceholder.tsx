type ScenePlaceholderProps = {
  className?: string;
};

/**
 * Lightweight hero backdrop — no Three.js. Improves LCP while Canvas loads.
 */
export default function ScenePlaceholder({
  className = "",
}: ScenePlaceholderProps) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden bg-[#050505] ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_42%,rgba(212,184,122,0.09),transparent_68%)]" />
      <div className="absolute top-[38%] left-1/2 h-[min(42vw,280px)] w-[min(42vw,280px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.04)_0%,transparent_70%)] blur-2xl" />
      <div className="absolute inset-0 opacity-[0.03] [background-image:repeating-linear-gradient(90deg,transparent,transparent_3px,rgba(255,255,255,0.04)_3px,rgba(255,255,255,0.04)_4px)]" />
    </div>
  );
}
