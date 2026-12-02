import type { CSSProperties, ReactNode, Ref } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/utils/cn';

// App's 200 ms overlay fade
export function Fade({ children }: { children: ReactNode }) {
  return (
    <motion.div
      layout="position"
      className="flex justify-center"
      initial={{ opacity: 0, y: 4, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 2, scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

// Text that gets an underline drawn under it once it lands
export function Inked({ on, color, children }: { on: boolean; color: string; children: ReactNode }) {
  return (
    <span data-on={on ? '' : undefined} className="ink-line" style={{ '--line': color } as CSSProperties}>
      {children}
    </span>
  );
}

// Mouse pointer for the demos: an arrow to click, an I-beam to drag-select text
export function Pointer({ kind = 'arrow', className, style }: { kind?: 'arrow' | 'text'; className?: string; style?: CSSProperties }) {
  return kind === 'arrow' ? (
    <svg aria-hidden="true" width="15" height="21" viewBox="0 0 15 21" className={cn('pointer-events-none absolute drop-shadow-[0_2px_3px_rgb(0_0_0/0.45)]', className)} style={style}>
      <path d="M1 1v16.5l4.2-4 2.9 6.6 2.9-1.3-2.9-6.4H14z" fill="#0b0b0c" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" width="9" height="20" viewBox="0 0 9 20" className={cn('pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 drop-shadow-[0_1px_2px_rgb(0_0_0/0.5)]', className)} style={style}>
      <g fill="none" strokeLinecap="round">
        <path d="M1.5 1.5c1.8 0 3 .7 3 2.2v12.6c0 1.5-1.2 2.2-3 2.2M7.5 1.5c-1.8 0-3 .7-3 2.2M7.5 18.5c-1.8 0-3-.7-3-2.2M2.8 10h3.4" stroke="#fff" strokeWidth="3" />
        <path d="M1.5 1.5c1.8 0 3 .7 3 2.2v12.6c0 1.5-1.2 2.2-3 2.2M7.5 1.5c-1.8 0-3 .7-3 2.2M7.5 18.5c-1.8 0-3-.7-3-2.2M2.8 10h3.4" stroke="#0b0b0c" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

// One message in the thread
export function Msg({ who, time, tint, children }: { who: string; time: string; tint?: boolean; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className={cn('grid size-8 flex-none place-items-center text-[13px] font-semibold', tint ? 'bg-[color-mix(in_srgb,var(--vf)_30%,var(--raised))] text-ink' : 'bg-raised text-ink-2')}>{who[0]}</span>
      <div className="min-w-0">
        <p className="m-0 flex items-baseline gap-2 text-[13px]">
          <span className="font-semibold text-ink">{who}</span>
          <span className="font-mono text-[11px] text-ink-3">{time}</span>
        </p>
        <p className="m-0 mt-0.5 text-[16px] leading-relaxed text-ink max-md:text-[14px]">{children}</p>
      </div>
    </div>
  );
}

// The message box the text lands in
export function Composer({ children }: { children: ReactNode }) {
  return <div className="min-h-[58px] border border-rule-2 bg-bg px-4 py-3.5 text-[16px] leading-relaxed">{children}</div>;
}

// A clean app window; Glider's overlay floats over it at the bottom centre, like on a real screen
export function Stage({
  ref,
  title,
  keys,
  keyDown,
  keyLabel,
  overlay,
  steps,
  step,
  color,
  children,
}: {
  ref: Ref<HTMLDivElement>;
  title: string;
  keys: ReactNode;
  keyDown: boolean;
  keyLabel: string;
  overlay: ReactNode;
  steps: string[];
  step: number;
  color: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div ref={ref} className="relative overflow-hidden border border-rule-2 bg-plate shadow-[0_40px_80px_-50px_rgb(0_0_0/0.8)]">
        {/* Title bar: window controls, channel, keys being pressed */}
        <div className="flex h-11 items-center justify-between gap-4 border-b border-rule bg-bar px-4">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="flex gap-1.5">
              <i className="size-2.5 bg-rule-2" />
              <i className="size-2.5 bg-rule-2" />
              <i className="size-2.5 bg-rule-2" />
            </span>
            <span className="hud whitespace-nowrap text-ink-2">{title}</span>
          </div>
          <span
            aria-hidden="true"
            className={cn(
              'flex items-center gap-2 transition-opacity duration-200',
              keyDown ? 'opacity-100 [&_kbd]:translate-y-px [&_kbd]:border-b [&_kbd]:border-speak-fill [&_kbd]:bg-[color-mix(in_srgb,var(--vf)_26%,var(--bg))]' : 'opacity-40',
            )}
          >
            <span className="hud text-[10px]">{keyLabel}</span>
            {keys}
          </span>
        </div>

        {/* The app: thread and message box, leaving the bottom of the screen for Glider */}
        <div className="grid-paper flex flex-col gap-5 px-6 pt-6 pb-[84px] max-md:px-4">{children}</div>

        {/* Glider's overlay, at the app's own size, floating over the bottom of the screen */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[84px] items-end justify-center bg-linear-to-t from-[color-mix(in_srgb,var(--bg)_70%,transparent)] to-transparent pb-5">
          <div className="mo mo-stack">{overlay}</div>
        </div>
      </div>

      {/* Step bar */}
      <ol aria-label="Steps" className="m-0 mt-3.5 flex list-none p-0">
        {steps.map((s, i) => (
          <li key={s} className={cn('hud relative flex-1 pt-2.5 text-[10.5px] transition-colors duration-300 max-md:text-[9px] max-md:tracking-[0.06em]', i === step && 'text-ink')}>
            <i className="absolute top-0 right-1.5 left-0 h-0.5 bg-rule-2" />
            <i className={cn('absolute top-0 right-1.5 left-0 h-0.5 origin-left transition-transform duration-500 ease-glide', i === step ? 'scale-x-100' : 'scale-x-0')} style={{ background: color }} />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
