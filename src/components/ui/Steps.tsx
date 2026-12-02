import { Fragment, useRef, useState, type ReactNode } from 'react';
import { ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/utils/cn';
import './steps.css';

const pad = (n: number) => String(n).padStart(2, '0');

// Where a step sits relative to the one on screen
export const stepState = (i: number, idx: number) => (i === idx ? 'on' : i < idx ? 'past' : 'next');

// Text split into words that arrive one at a time; start continues the stagger from earlier words
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={i}>
      <span className="step-w" style={{ ['--i' as string]: start + i }}>
        {w}
      </span>{' '}
    </Fragment>
  ));
}

// A tall scroll box with a sticky stage: one step on screen per stretch of scroll, with dots to show which
export function StepStage({ count, color, children }: { count: number; color: (i: number) => string; children: (idx: number) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(-1);

  // Step from scroll; nothing shows until the stage is well on screen
  useGSAP(() => {
    const el = box.current;
    if (!el) return;
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: () => {
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.6) return setIdx(-1);
        const step = (r.height - (window.innerHeight - 48)) / count;
        setIdx(Math.max(0, Math.min(count - 1, Math.floor((48 - r.top) / step))));
      },
      onLeaveBack: () => setIdx(-1),
    });
  });

  return (
    <div ref={box} className="relative" style={{ height: `${count * 60 + 50}svh` }}>
      <div className="sticky top-12 flex h-[calc(100svh-48px)] items-center">
        {children(idx)}

        {/* Which step you are on */}
        <div aria-hidden="true" className="absolute top-1/2 right-0 flex -translate-y-1/2 flex-col items-center gap-3">
          <span className="hud mb-2 tabular-nums">{pad(Math.max(1, idx + 1))}</span>
          {Array.from({ length: count }, (_, i) => (
            <i
              key={i}
              className={cn('block size-1.5 rounded-full transition-[background-color,scale] duration-300', i === idx ? 'scale-150' : 'bg-rule-2')}
              style={i === idx ? { background: color(i) } : undefined}
            />
          ))}
          <span className="hud mt-2 tabular-nums">{pad(count)}</span>
        </div>
      </div>
    </div>
  );
}
