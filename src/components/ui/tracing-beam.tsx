"use client";

import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type TracingBeamProps = {
  children?: ReactNode;
  className?: string;
  railClassName?: string;
  targetRef?: RefObject<HTMLElement | null>;
};

export function TracingBeam({ children, className, railClassName, targetRef }: TracingBeamProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const target = targetRef ?? wrapper;
  const [height, setHeight] = useState(0);
  const gradientId = useId();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 70%", "end 70%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 350, damping: 55 });
  const trace = useRef<SVGPathElement>(null);
  useMotionValueEvent(progress, "change", (value) => {
    trace.current?.setAttribute("stroke-dashoffset", String(1 - value));
  });

  useEffect(() => {
    const element = target.current;
    if (!element) return;

    const measure = () => setHeight(Math.round(element.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  const path = `M 4 3 V ${Math.round(height * 0.15)} l 8 12 V ${Math.round(height * 0.8)} l -8 12 V ${height - 3}`;

  return (
    <div ref={wrapper} className={cn("relative mx-auto w-full max-w-4xl", className)}>
      {height > 40 && (
        <svg aria-hidden="true" focusable="false" width="16" height={height}
          viewBox={`0 0 16 ${height}`}
          className={cn("pointer-events-none absolute -left-5 top-0 block overflow-visible", railClassName)}>
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="var(--beam-start, #9e3f62)" />
              <stop offset=".52" stopColor="var(--beam-mid, #b27483)" />
              <stop offset="1" stopColor="var(--beam-end, #916331)" />
            </linearGradient>
          </defs>
          <path d={path} fill="none" stroke="var(--beam-track, #d6bcc5)" strokeWidth="1" />
          <circle cx="4" cy="4" r="3" fill="var(--beam-start, #9e3f62)" />
          {!reduceMotion && (
            <path
              ref={trace}
              d={path}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="2"
              strokeLinecap="round"
              className="motion-reduce:hidden"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - progress.get()}
            />
          )}
        </svg>
      )}
      {children}
    </div>
  );
}
