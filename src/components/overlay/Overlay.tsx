import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/utils/cn';
import { useOS } from '@/hooks/useOS';
import './overlay.css';

// Stroke icon base
function Stroke({ size, width = 2, children }: { size: number; width?: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

// Overlay icons
export const XIcon = () => (
  <Stroke size={11} width={2.4}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Stroke>
);
export const CheckIcon = () => (
  <span className="grid text-[var(--mo-moss)]">
    <Stroke size={12} width={2.6}>
      <path d="M20 6 9 17l-5-5" />
    </Stroke>
  </span>
);
const PrevIcon = () => (
  <Stroke size={12}>
    <path d="M19 20 9 12l10-8z" fill="currentColor" />
    <path d="M5 19V5" />
  </Stroke>
);
const NextIcon = () => (
  <Stroke size={12}>
    <path d="m5 4 10 8-10 8z" fill="currentColor" />
    <path d="M19 5v14" />
  </Stroke>
);
const PauseIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);
const MinusIcon = () => (
  <Stroke size={11} width={2.2}>
    <path d="M5 12h14" />
  </Stroke>
);
const PlusIcon = () => (
  <Stroke size={11} width={2.2}>
    <path d="M5 12h14M12 5v14" />
  </Stroke>
);
const CopyIcon = () => (
  <Stroke size={12} width={1.9}>
    <rect width="14" height="14" x="8" y="8" rx="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </Stroke>
);
const AgainIcon = () => (
  <Stroke size={12} width={1.9}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </Stroke>
);

// Eight tick spinner
export function Spinner() {
  const ticks = ['M12 3v4', 'M5.64 5.64l2.83 2.83', 'M3 12h4', 'M5.64 18.36l2.83-2.83', 'M12 21v-4', 'M18.36 18.36l-2.83-2.83', 'M21 12h-4', 'M18.36 5.64l-2.83 2.83'];
  const fade = [1, 0.85, 0.7, 0.56, 0.44, 0.34, 0.26, 0.18];
  return (
    <svg className="mo-spin" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        {ticks.map((d, i) => (
          <path key={d} d={d} opacity={fade[i]} />
        ))}
      </g>
    </svg>
  );
}

// Live mic waveform
export function Wave({ active, bars = 11 }: { active: boolean; bars?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const items = Array.from(ref.current?.children ?? []) as HTMLElement[];
    const n = items.length;
    // Bar height from fake levels
    const level = (t: number, i: number) => {
      const env = 0.55 + 0.45 * Math.sin(t * 2.1 + Math.sin(t * 0.7) * 2);
      const w = Math.abs(Math.sin(t * 7.3 + i * 1.9) * Math.sin(t * 4.1 + i * 0.7 + 1.3));
      const mid = 1 - Math.abs(i - (n - 1) / 2) / n;
      return 2 + Math.min(1, Math.pow(w * env * (0.6 + mid), 0.7)) * 10;
    };
    const paint = (t: number | null) => items.forEach((el, i) => (el.style.height = `${t === null ? 2 : level(t, i).toFixed(1)}px`));
    if (!active) return paint(null);
    if (reduce) return paint(1.3);
    const id = window.setInterval(() => paint(performance.now() / 1000), 55);
    return () => window.clearInterval(id);
  }, [active, reduce]);

  return (
    <div ref={ref} className="mo-wave" aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

// Transcribing dots
export function Dots() {
  return (
    <div className="mo-wave dots" aria-hidden="true">
      {Array.from({ length: 11 }, (_, i) => (
        <i key={i} style={{ animationDelay: `${(i * 0.09).toFixed(2)}s` }} />
      ))}
    </div>
  );
}

// Pill shell
export function Pill({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mo-pill', className)} {...rest} />;
}

// Read Aloud player
export function Player({ progress, segments = 3, speed = '1.0x', speedChanged = false }: { progress: number; segments?: number; speed?: string; speedChanged?: boolean }) {
  const q = progress * segments;
  return (
    <div className="mo-player">
      <span className="mo-ibtn">
        <PrevIcon />
      </span>
      <span className="mo-play">
        <PauseIcon />
      </span>
      <span className="mo-ibtn">
        <NextIcon />
      </span>
      <span className="mo-segs">
        {Array.from({ length: segments }, (_, i) => (
          <span key={i} className={cn('mo-seg', q > i + 1 && 'done')} style={{ ['--f' as string]: q > i + 1 ? 0 : Math.max(0, Math.min(1, q - i)) }} />
        ))}
      </span>
      <span className="mo-speed">
        <span className="mo-sbtn">
          <MinusIcon />
        </span>
        <span className={cn('mo-sval', speedChanged && 'changed')}>{speed}</span>
        <span className="mo-sbtn">
          <PlusIcon />
        </span>
      </span>
    </div>
  );
}

// Rewrite changes card; the diff comes from the scene
export function ChangesCard({ count, children }: { count: number; children: ReactNode }) {
  const { os } = useOS();
  return (
    <section className="mo-card mo-changes" aria-label="Changes">
      <div className="mo-chtop">
        <span className="mo-chtitle">{count} changes</span>
        <span className="mo-chright">
          <span className="mo-undo">
            <kbd>{os === 'mac' ? '⌘' : 'Ctrl'}</kbd>
            <kbd>Z</kbd>to undo
          </span>
          <span className="mo-close">
            <svg className="mo-ring" viewBox="0 0 30 30" aria-hidden="true">
              <circle cx="15" cy="15" r="14" />
            </svg>
            <XIcon />
          </span>
        </span>
      </div>
      <p className="mo-diff">{children}</p>
      <div className="mo-chfoot">
        <div className="mo-acts">
          <span className="mo-abtn">
            <CopyIcon />
          </span>
          <span className="mo-abtn">
            <AgainIcon />
          </span>
        </div>
        <span className="mo-meta">Polish · Qwen3</span>
      </div>
    </section>
  );
}
