import * as React from "react";
import { cn } from "@/app/components/ui/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
  vertical?: boolean;
  repeat?: number;
}

const MARQUEE_CSS = `
@keyframes bpr-marquee-x {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% - var(--gap))); }
}
@keyframes bpr-marquee-y {
  from { transform: translateY(0); }
  to { transform: translateY(calc(-100% - var(--gap))); }
}
.bpr-marquee-track {
  animation: bpr-marquee-x var(--duration, 30s) linear infinite;
}
.bpr-marquee-track-vertical {
  animation: bpr-marquee-y var(--duration, 30s) linear infinite;
}
.bpr-marquee-reverse {
  animation-direction: reverse;
}
.bpr-marquee-pause:hover .bpr-marquee-track,
.bpr-marquee-pause:hover .bpr-marquee-track-vertical {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .bpr-marquee-track,
  .bpr-marquee-track-vertical {
    animation: none;
  }
}
`;

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--duration:30s] [--gap:1rem] [gap:var(--gap)]",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
          "bpr-marquee-pause": pauseOnHover,
        },
        className
      )}
    >
      <style>{MARQUEE_CSS}</style>
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={cn("flex shrink-0 justify-around [gap:var(--gap)]", {
              "bpr-marquee-track flex-row": !vertical,
              "bpr-marquee-track-vertical flex-col": vertical,
              "bpr-marquee-reverse": reverse,
            })}
          >
            {children}
          </div>
        ))}
    </div>
  );
}
