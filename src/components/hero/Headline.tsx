import { useReducedMotion } from 'motion/react';
import { cn } from '@/utils/cn';

const WORDS = 'Speak to type. Select to listen. Press to rewrite.'.split(' ');

// Hero headline: one serif italic line, dictated in word by word, ending on a violet caret
export function Headline() {
  const reduce = useReducedMotion();
  return (
    <div className="flex items-center gap-8 self-stretch lg:-mx-10">
      {/* Faint rules out to the frame lines, with a tick where each stops */}
      <span aria-hidden="true" className="relative h-px flex-1 bg-rule max-lg:hidden">
        <i className="absolute -top-2 right-0 h-[17px] w-px bg-rule-2" />
      </span>
      <h1 className="m-0 shrink-0 text-center text-[clamp(34px,4vw,60px)] leading-[1.1] font-normal tracking-[-0.01em] text-balance accent max-lg:shrink">
        {WORDS.map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span className={cn('inline-block', !reduce && 'hero-word')} style={{ animationDelay: `${(0.2 + i * 0.09).toFixed(2)}s` }}>
              {word}
            </span>
          </span>
        ))}
        <i aria-hidden="true" className="hero-caret" />
      </h1>
      <span aria-hidden="true" className="relative h-px flex-1 bg-rule max-lg:hidden">
        <i className="absolute -top-2 left-0 h-[17px] w-px bg-rule-2" />
      </span>
    </div>
  );
}
