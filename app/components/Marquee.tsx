import type { CSSProperties, ReactNode } from "react";

// Constant-speed infinite marquee. Renders two identical halves and slides the
// track by -50%, so the loop is seamless. Speed via durationSec; reverse flips
// the travel direction.
export default function Marquee({
  children,
  repeat = 4,
  durationSec = 30,
  reverse = false,
  itemClassName = "",
}: {
  children: ReactNode;
  repeat?: number;
  durationSec?: number;
  reverse?: boolean;
  itemClassName?: string;
}) {
  const half = (k: string) => (
    <div className="flex shrink-0" aria-hidden={k === "b"}>
      {Array.from({ length: repeat }).map((_, i) => (
        <div key={`${k}-${i}`} className={itemClassName}>
          {children}
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="flex w-max will-change-transform motion-safe:[animation:marquee_var(--mq-d)_linear_infinite]"
      style={
        {
          "--mq-d": `${durationSec}s`,
          animationDirection: reverse ? "reverse" : "normal",
        } as CSSProperties
      }
    >
      {half("a")}
      {half("b")}
    </div>
  );
}
