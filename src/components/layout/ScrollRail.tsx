import { useRef, type PointerEvent } from 'react';
import { useLenis } from 'lenis/react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

// Ruler: a tick per percent, numbered every 5
const TICKS = 101;
const pct = (p: number) => `${String(Math.round(p * 100)).padStart(3, '0')}%`;

// Scroll ruler: always shows where you are; the on-screen box appears with the hover map
export function ScrollRail() {
  const win = useRef<HTMLElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const lenis = useLenis();

  // Follow scroll
  useGSAP(() => {
    const setMark = gsap.quickSetter(mark.current, 'top', '%');
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => {
        const docH = document.documentElement.scrollHeight;
        setMark(s.progress * 100);
        if (label.current) label.current.textContent = pct(s.progress);
        if (win.current) {
          win.current.style.top = `${(s.scroll() / docH) * 100}%`;
          win.current.style.height = `${(window.innerHeight / docH) * 100}%`;
        }
      },
    });
  });

  // Click to jump
  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const y = ((e.clientY - r.top) / r.height) * (document.documentElement.scrollHeight - window.innerHeight);
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <div data-intro="rail" aria-hidden="true" className="fixed top-[72px] right-3 bottom-12 z-20 hidden w-14 cursor-ns-resize min-[1440px]:block" onPointerDown={scrub}>
      {/* On screen now */}
      <i ref={win} className="rail-window absolute -left-1 right-0 border-t border-ink-3 bg-[color-mix(in_srgb,var(--ink)_7%,transparent)]" />

      {/* Ticks */}
      {Array.from({ length: TICKS }, (_, i) => {
        const major = i % 5 === 0;
        return (
          <span key={i} className="absolute right-0 left-0" style={{ top: `${i}%` }}>
            {major && <span className="absolute right-[20px] -translate-y-1/2 font-mono text-[10px] leading-none text-ink-3 tabular-nums">{i}</span>}
            <i className={major ? 'absolute right-0 block h-px w-3.5 bg-ink-3' : 'absolute right-0 block h-px w-[7px] bg-rule-2'} />
          </span>
        );
      })}

      {/* Where you are */}
      <div ref={mark} className="absolute -left-1 right-0">
        <span ref={label} className="absolute right-0 bottom-1 font-mono text-[10.5px] leading-none text-speak tabular-nums">
          {pct(0)}
        </span>
        <i className="absolute inset-x-0 -top-px block h-0.5 bg-speak-fill shadow-[0_0_10px_var(--vf)]" />
      </div>
    </div>
  );
}
