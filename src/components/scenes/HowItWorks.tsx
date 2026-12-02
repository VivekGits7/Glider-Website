import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/utils/cn';
import type { OS } from '@/lib/site';
import { useOS } from '@/hooks/useOS';
import { SectionHead } from '@/components/ui/SectionHead';
import { Kbd, Keys } from '@/components/ui/Keys';
import { Dictation } from './Dictation';
import { ReadAloud } from './ReadAloud';
import { Rewrite } from './Rewrite';

// OS picker
function OSPicker() {
  const { os, setOS } = useOS();
  const opts: [OS, string][] = [
    ['mac', 'macOS'],
    ['win', 'Windows'],
    ['lin', 'Linux'],
  ];
  return (
    <div data-reveal className="-mt-5 mb-10 flex items-center gap-3.5">
      <span className="hud">Keys for</span>
      <div role="group" aria-label="Show shortcuts for" className="inline-flex gap-0.5 border border-rule-2 p-[3px]">
        {opts.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={os === id}
            onClick={() => setOS(id)}
            className={cn('relative h-[34px] cursor-pointer border-0 bg-transparent px-[15px] font-mono text-[11.5px] font-medium tracking-[0.12em] uppercase transition-colors', os === id ? 'text-bg' : 'text-ink-2 hover:text-ink')}
          >
            {os === id && <motion.span layoutId="os-pill" className="absolute inset-0 bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// One feature row
function Feature({ flip, color, name, title, body, keys, also, scene }: { flip?: boolean; color: string; name: string; title: ReactNode; body: string; keys: ReactNode; also: ReactNode; scene: ReactNode }) {
  return (
    <div data-reveal-group className={cn('relative grid items-center gap-14 border-t border-rule py-11 max-lg:gap-7', flip ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]' : 'lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]')}>
      <i data-draw-line aria-hidden="true" className="absolute inset-x-0 -top-px h-px origin-left" style={{ background: color }} />
      <div data-reveal className={cn(flip && 'lg:order-2')}>
        <p className="hud m-0 flex items-center gap-2.5">
          <i className="swatch" style={{ background: color }} />
          {name}
        </p>
        <h3 className="accent mt-4 mb-3.5 text-[clamp(32px,3.2vw,46px)] leading-[1.04] [&_em]:not-italic">{title}</h3>
        <p className="m-0 mb-[22px] max-w-[36ch] text-ink-2">{body}</p>
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">{keys}</div>
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 border-t border-dashed border-rule-2 pt-3 text-sm text-ink-3">{also}</div>
      </div>
      <div data-reveal>{scene}</div>
    </div>
  );
}

// How it works section
export function HowItWorks() {
  const { os } = useOS();
  return (
    <section id="how" className="wrap -mt-px lg:min-h-svh">
      <SectionHead
        index="01"
        label="How it works"
        caption="Three keys · every app"
        title={
          <>
            Three keys. <em>Every</em> app you type in.
          </>
        }
      >
        Glider sits quietly until you press a key. Then a small overlay shows up over whatever app you are in.
      </SectionHead>
      <OSPicker />

      <Feature
        color="var(--v)"
        name="Dictation"
        title={
          <>
            Hold a key. <em className="text-speak">Talk.</em>
          </>
        }
        body="Your words land wherever the cursor is: editor, terminal, chat."
        keys={
          <>
            <Keys combo="dictate" />
            <span className="text-sm text-ink-3">hold and talk, or tap to toggle</span>
          </>
        }
        also={
          <>
            <Kbd small>Esc</Kbd> cancels · optional AI clean-up
          </>
        }
        scene={<Dictation />}
      />
      <Feature
        flip
        color="var(--b)"
        name="Read Aloud"
        title={
          <>
            Select text. <em className="text-listen">Listen.</em>
          </>
        }
        body="A natural voice reads any selection, from 0.5x up to 3x. Perfect for long AI replies."
        keys={
          <>
            <Keys combo="read" />
            <span className="text-sm text-ink-3">select, then press</span>
          </>
        }
        also={
          os === 'mac' ? (
            <>
              <Kbd small>F8</Kbd> pause <Kbd small>F7</Kbd>
              <Kbd small>F9</Kbd> skip a sentence
            </>
          ) : (
            'Press the shortcut again to stop.'
          )
        }
        scene={<ReadAloud />}
      />
      <Feature
        color="var(--m)"
        name="Rewrite"
        title={
          <>
            Select. Press. <em className="text-moss">Rewritten.</em>
          </>
        }
        body="Polish it, turn it into a clear prompt or fix the grammar, right where it is."
        keys={
          <>
            <Keys combo="rewrite" />
            <span className="text-sm text-ink-3">to</span>
            <Kbd>4</Kbd>
            <span className="text-sm text-ink-3">select, then press</span>
          </>
        }
        also={
          <>
            <Keys combo="changes" small /> shows changes <Keys combo="undo" small /> undo
          </>
        }
        scene={<Rewrite />}
      />
    </section>
  );
}
