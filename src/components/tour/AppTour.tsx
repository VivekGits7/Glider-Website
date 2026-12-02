import { useState } from 'react';
import { motion } from 'motion/react';
import type { Theme } from '@/hooks/useTheme';
import { cn } from '@/utils/cn';
import { SectionHead } from '@/components/ui/SectionHead';
import home from '@/assets/screenshots/dark/home.webp';
import dictation from '@/assets/screenshots/dark/dictation.webp';
import readAloud from '@/assets/screenshots/dark/read-aloud.webp';
import rewrite from '@/assets/screenshots/dark/rewrite.webp';
import insights from '@/assets/screenshots/dark/insights.webp';
import models from '@/assets/screenshots/dark/models.webp';
import homeLight from '@/assets/screenshots/light/home.webp';
import dictationLight from '@/assets/screenshots/light/dictation.webp';
import readAloudLight from '@/assets/screenshots/light/read-aloud.webp';
import rewriteLight from '@/assets/screenshots/light/rewrite.webp';
import insightsLight from '@/assets/screenshots/light/insights.webp';
import modelsLight from '@/assets/screenshots/light/models.webp';

// Real app screens
const SHOTS = [
  { id: 'home', label: 'Home', dark: home, light: homeLight },
  { id: 'dictation', label: 'Dictation', dark: dictation, light: dictationLight },
  { id: 'read', label: 'Read Aloud', dark: readAloud, light: readAloudLight },
  { id: 'rewrite', label: 'Rewrite', dark: rewrite, light: rewriteLight },
  { id: 'insights', label: 'Insights', dark: insights, light: insightsLight },
  { id: 'models', label: 'Models', dark: models, light: modelsLight },
];

// App tour section
export function AppTour({ theme }: { theme: Theme }) {
  const [tab, setTab] = useState('home');
  return (
    <section id="app" className="wrap -mt-px pb-8 lg:min-h-svh lg:pb-12">
      <SectionHead
        index="03"
        label="The app"
        caption="Pick a screen to explore"
        title={
          <>
            The window you open <em>now and then.</em>
          </>
        }
      >
        Set your keys, pick models and voices, look back at what you said. Day to day, you just talk.
      </SectionHead>

      {/* Screen tabs */}
      <div role="tablist" aria-label="App screens" data-reveal className="mb-[18px] flex flex-wrap gap-1">
        {SHOTS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={tab === s.id}
            onClick={() => setTab(s.id)}
            className={cn('relative h-[38px] cursor-pointer border-0 bg-transparent px-3.5 font-mono text-[11.5px] font-medium tracking-[0.12em] uppercase transition-colors', tab === s.id ? 'text-ink' : 'text-ink-2 hover:text-ink')}
          >
            {tab === s.id && <motion.span layoutId="tour-tab" className="absolute inset-0 border border-rule-2 bg-plate" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
            <span className="relative">{s.label}</span>
          </button>
        ))}
      </div>

      {/* Screens, all loaded, crossfaded */}
      <div className="border-y border-rule-2 lg:-mx-10 lg:px-10">
        <div className="grid-paper border-x border-rule-2 p-8 max-md:p-3">
          <div className="relative aspect-[1732/1114]">
            {SHOTS.map((s) => (
              <img
                key={s.id}
                src={s[theme]}
                alt={`Glider ${s.label} screen`}
                loading="lazy"
                decoding="async"
                className={cn('absolute inset-0 size-full object-contain transition-opacity duration-500 ease-glide', tab === s.id ? 'opacity-100' : 'opacity-0')}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
