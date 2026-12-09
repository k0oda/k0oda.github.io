import { cn } from "@/lib/utils";

interface FadeBackgroundProps {
  className?: string;
  opacity?: number;
  insetX?: string;
  insetY?: string;
}

const FADE = (dir: string) =>
  `linear-gradient(${dir}, transparent 0%, rgb(0 0 0 / 0.3) 20%, rgb(0 0 0 / 0.7) 38%, black 50%, rgb(0 0 0 / 0.7) 62%, rgb(0 0 0 / 0.3) 80%, transparent 100%)`;

export function FadeBackground({
  className,
  opacity = 0.7,
  insetX = "-10rem",
  insetY = "-8rem",
}: FadeBackgroundProps) {
  return (
    <div
      className={cn("pointer-events-none absolute -z-10", className)}
      style={{
        inset: `${insetY} ${insetX}`,
        background: `hsl(var(--background) / ${opacity})`,
        maskImage: `${FADE("to right")}, ${FADE("to bottom")}`,
        WebkitMaskImage: `${FADE("to right")}, ${FADE("to bottom")}`,
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    />
  );
}
