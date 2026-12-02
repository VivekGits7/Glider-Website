import { useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { cn } from '@/utils/cn';
import { useLoopClock } from '@/hooks/useLoopClock';
import { Keys } from '@/components/ui/Keys';
import { CheckIcon, Pill, Player, Spinner, XIcon } from '@/components/overlay/Overlay';
import { REPLY } from './Dictation';
import { Composer, Fade, Msg, Pointer, Stage } from './Stage';

// The long reply, word by word, with its sentence
const WORDS = REPLY.flatMap((s, si) => s.split(' ').map((w) => ({ w, si })));
const N = WORDS.length;

// Select the assistant's long reply and listen to it
export function ReadAloud() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoopClock(ref, 13000);

  // Timeline, in seconds
  let st = 'idle', step = -1;
  if (t >= 0.5 && t < 2.2) [st, step] = ['select', t < 1.8 ? 0 : 1];
  else if (t >= 2.2 && t < 2.8) [st, step] = ['prep', 1];
  else if (t >= 2.8 && t < 10.8) [st, step] = ['play', 2];
  else if (t >= 10.8 && t < 12) [st, step] = ['done', 3];
  else if (t >= 12) st = 'out';

  // I-beam drags across the reply, then the word being spoken and how far through its sentence
  const drag = t >= 0.2 && t < 1.75;
  const sel = t >= 0.5 && t < 12 ? Math.min(N, Math.ceil(((t - 0.5) / 1.1) * N)) : 0;
  const cur = st === 'play' ? Math.min(N - 1, Math.floor(((t - 2.8) / 8) * N)) : st === 'done' ? N : -1;
  const si = cur >= 0 && cur < N ? WORDS[cur].si : REPLY.length - 1;
  const first = WORDS.findIndex((x) => x.si === si);
  const len = WORDS.filter((x) => x.si === si).length;
  const progress = cur >= N ? 1 : cur >= 0 ? (si + (cur - first + 1) / len) / REPLY.length : 0;

  return (
    <Stage
      ref={ref}
      title="Chat · Assistant"
      keys={<Keys combo="read" small />}
      keyDown={t >= 1.8 && t < 2.2}
      keyLabel="pressed"
      steps={['Select', 'Press', 'Listen', 'Done']}
      step={step}
      color="var(--b)"
      overlay={
        <AnimatePresence mode="popLayout">
          {st === 'prep' && (
            <Fade key="prep">
              <Pill className="endbtn">
                <Spinner />
                <span className="mo-shimmer">Preparing voice</span>
                <span className="mo-hbtn">
                  <XIcon />
                </span>
              </Pill>
            </Fade>
          )}
          {st === 'play' && (
            <Fade key="play">
              <Player progress={progress} segments={REPLY.length} />
            </Fade>
          )}
          {st === 'done' && (
            <Fade key="done">
              <Pill>
                <CheckIcon />
                <span className="mo-strong">Done reading</span>
              </Pill>
            </Fade>
          )}
        </AnimatePresence>
      }
    >
      <Msg who="Assistant" time="6:12" tint>
        {WORDS.map(({ w }, i) => (
          <span
            key={i}
            className={cn('relative transition-colors duration-150', i === cur ? 'bg-[color-mix(in_srgb,var(--b)_42%,transparent)] text-ink' : i < sel && 'bg-[var(--sel)]')}
          >
            {w}
            {i < N - 1 ? ' ' : ''}
            {drag && i === Math.max(0, sel - 1) && <Pointer kind="text" className={sel ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'} />}
          </span>
        ))}
      </Msg>
      <Composer>
        <i className="caret" />
      </Composer>
    </Stage>
  );
}
