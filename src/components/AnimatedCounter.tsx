import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  indianFormat?: boolean;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
  prefix = "",
  duration = 1.2,
  indianFormat = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          const rounded = Math.round(latest);
          setDisplay(
            indianFormat
              ? rounded.toLocaleString("en-IN")
              : rounded.toLocaleString("en-US"),
          );
        }
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, indianFormat]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
