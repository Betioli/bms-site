import {cn} from "@/lib/utils";
import type {CSSProperties, ReactNode} from "react";

type RadialGlowBackgroundProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function RadialGlowBackground({children, className, style}: RadialGlowBackgroundProps) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-[#020617]", className)} style={style}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{backgroundImage: "radial-gradient(circle 500px at 50% 200px, #3e3e3e, transparent)"}}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
