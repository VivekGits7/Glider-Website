import { useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { useLoopClock } from '@/hooks/useLoopClock';
import { Keys } from '@/components/ui/Keys';
import { Dots, Pill, Spinner, Wave } from '@/components/overlay/Overlay';
import { Composer, Fade, Inked, Msg, Stage } from './Stage';

// What gets said
export const SAID = ['Yes,', 'find', 'two', 'near', 'the', 'station,', 'under', '120', 'euros', 'a', 'night.'];

// The assistant's long reply, read aloud in the next scene
export const REPLY = [
  "Here's an easy plan for the weekend: fly into Lisbon on Friday and spend two days walking the old town.",
  'On Sunday morning, take the train up to Porto, which takes about three hours.',
  'Want me to find hotels near the station?',
];

// Hold a key and talk: the words land in the message box, then get underlined
export function Dictation() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useLoopClock(ref, 9000);

  // Timeline, in seconds
  let st = 'idle', step = -1;
  if (t >= 0.6 && t < 4.2) [st, step] = ['listen', t < 1 ? 0 : 1];
  else if (t >= 4.2 && t < 5) [st, step] = ['work', 2];
  else if (t >= 5 && t < 8.4) [st, step] = ['done', 3];
  else if (t >= 8.4) st = 'out';
  const typed = st === 'done';

  return (
    <Stage
      ref={ref}
      title="Chat · Assistant"
      keys={<Keys combo="dictate" small />}
      keyDown={st === 'listen'}
      keyLabel="holding"
      steps={['Hold the key', 'Talk', 'Let go', 'Typed at cursor']}
      step={step}
      color="var(--v)"
      overlay={
        <AnimatePresence mode="popLayout">
          {st === 'listen' && (
            <Fade key="listen">
              <Pill>
                <Wave active />
              </Pill>
            </Fade>
          )}
          {st === 'work' && (
            <Fade key="work">
              <Pill>
                <Dots />
                <Spinner />
              </Pill>
            </Fade>
          )}
        </AnimatePresence>
      }
    >
      <Msg who="Assistant" time="6:12" tint>
        {REPLY.join(' ')}
      </Msg>
      <Composer>
        {typed && (
          <Inked on={t >= 5.5} color="var(--vf)">
            {SAID.map((w, i) => (
              <span key={i} className="pop-word" style={{ ['--i' as string]: i }}>
                {w}
              </span>
            ))}
          </Inked>
        )}
        <i className="caret" />
      </Composer>
    </Stage>
  );
}
