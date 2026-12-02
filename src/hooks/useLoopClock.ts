import { useEffect, useRef, useState, type RefObject } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

// Looping clock, runs only in view
export function useLoopClock(ref: RefObject<HTMLElement | null>, durationMs: number, still = 0.62, fps = 30) {
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotion();
  const acc = useRef(0);
  const [t, setT] = useState(0);

  useEffect(() => {
    // Reduced motion freezes a frame
    if (reduce) {
      setT((still * durationMs) / 1000);
      return;
    }
    if (!inView) return;
    const step = 1000 / fps;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      acc.current += Math.min(100, now - last);
      last = now;
      const ms = acc.current % durationMs;
      setT((Math.floor(ms / step) * step) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, durationMs, still, fps]);

  return t;
}
