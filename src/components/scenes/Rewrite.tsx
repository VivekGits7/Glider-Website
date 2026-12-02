import { useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { cn } from '@/utils/cn';
import { useLoopClock } from '@/hooks/useLoopClock';
import { Keys } from '@/components/ui/Keys';
import { ChangesCard, CheckIcon, Pill, Spinner } from '@/components/overlay/Overlay';
import { Composer, Fade, Inked, Msg, Pointer, Stage } from './Stage';

// Before and after Polish; nothing added that wasn't said
const MESSY = 'yeah so i can come but maybe little late cuz work stuff'.split(' ');
const CLEAN = 'I can come, but I might be a little late because of work.';

// What Polish changed, as the changes card shows it
const DIFF = (
  <>
    <del>yeah so i</del> <ins>I</ins> can come<ins>,</ins> but <del>maybe</del> <ins>I might be a</ins> little late <del>cuz work stuff</del>{' '}
    <ins>because of work.</ins>
  </>
);

// Select, press, pasted back clean and underlined, then click to see what changed
export function Rewrite() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoopClock(ref, 10500);

  // Timeline, in seconds
  let st = 'idle', step = -1;
  if (t >= 0.5 && t < 1.8) [st, step] = ['select', 0];
  else if (t >= 1.8 && t < 3.4) [st, step] = ['using', 1];
  else if (t >= 3.4 && t < 5.2) [st, step] = ['pasted', 2];
  else if (t >= 5.2 && t < 9.8) [st, step] = ['changes', 3];
  else if (t >= 9.8) st = 'out';
  const swapped = t >= 3.4 && t < 9.8;

  // I-beam drags across the text to select it
  const drag = t >= 0.2 && t < 1.75;

  // Arrow glides to See changes and clicks it
  const pointer = t >= 3.9 && t < 6.2;
  const arrived = t >= 4.1;
  const down = t >= 5 && t < 5.2;
  const sel = t >= 0.5 && !swapped ? Math.min(MESSY.length, Math.ceil(((t - 0.5) / 1) * MESSY.length)) : 0;

  return (
    <Stage
      ref={ref}
      title="Chat · Sam"
      keys={<Keys combo="rewrite" small />}
      keyDown={t >= 1.8 && t < 2.15}
      keyLabel="pressed"
      steps={['Select', 'Press', 'Pasted back', 'See changes']}
      step={step}
      color="var(--m)"
      overlay={
        <AnimatePresence mode="popLayout">
          {st === 'using' && (
            <Fade key="using">
              <Pill>
                <span className="mo-shimmer">Using Polish</span>
                <Spinner />
              </Pill>
            </Fade>
          )}
          {st === 'changes' && (
            <Fade key="changes">
              <ChangesCard count={5}>{DIFF}</ChangesCard>
            </Fade>
          )}
          {(st === 'pasted' || st === 'changes') && (
            <Fade key="done">
              <Pill>
                <CheckIcon />
                <span className="mo-strong">Done</span>
                <span className="mo-link relative">
                  See changes
                  {/* Pointer, tip on the link */}
                  <Pointer
                    className="top-1/2 left-1/2"
                    style={{
                      translate: arrived ? '0 0' : '-170px -110px',
                      scale: down ? 0.82 : 1,
                      opacity: pointer ? 1 : 0,
                      transition: 'translate 0.75s cubic-bezier(0.22,1,0.36,1), scale 0.12s ease-out, opacity 0.2s',
                    }}
                  />
                </span>
              </Pill>
            </Fade>
          )}
        </AnimatePresence>
      }
    >
      <Msg who="Sam" time="11:02">
        Dinner at ours on Friday, can you make it?
      </Msg>
      <Composer>
        {swapped ? (
          <Inked on={t >= 3.7} color="var(--m)">
            <span className="pop-word" style={{ ['--i' as string]: 0 }}>
              {CLEAN}
            </span>
          </Inked>
        ) : (
          MESSY.map((w, i) => (
            <span key={i} className={cn('relative', i < sel && 'bg-[var(--sel)]')}>
              {w}
              {i < MESSY.length - 1 ? ' ' : ''}
              {drag && i === Math.max(0, sel - 1) && <Pointer kind="text" className={sel ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'} />}
            </span>
          ))
        )}
        <i className="caret" />
      </Composer>
    </Stage>
  );
}
