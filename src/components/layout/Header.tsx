import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { REPO, SECTIONS } from '@/lib/site';
import { useRelease } from '@/hooks/useRelease';
import type { Theme } from '@/hooks/useTheme';
import { MicMark } from './MicMark';

// Nav links shown in header
const NAV = SECTIONS.filter((s) => s.id !== 'download');

// Sticky site header
export function Header({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const [active, setActive] = useState('');
  const release = useRelease();
  const bar = useRef<HTMLElement>(null);

  // Progress line and active section
  useGSAP(() => {
    const setX = gsap.quickSetter(bar.current, 'scaleX');
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => setX(s.progress) });
    SECTIONS.forEach(({ id }) => {
      // Sections only exist on the home page
      if (!document.getElementById(id)) return;
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (s) => setActive((a) => (s.isActive ? id : a === id ? '' : a)),
      });
    });
  });

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-[14px]">
      <div data-intro="nav" className="wrap flex h-12 items-stretch justify-between">
        <a href="/#top" aria-label="Glider home" className="flex items-center gap-2.5 self-center text-[17px] font-semibold tracking-[-0.01em] no-underline">
          <MicMark className="h-[19px] w-[15px]" />
          Glider
          {release && <span className="border border-rule-2 px-[7px] py-0.5 font-mono text-[11px] font-medium tracking-[0.04em] text-ink-3 max-md:hidden">{release.tag}</span>}
        </a>

        {/* Section links */}
        <nav aria-label="Sections" className="hud flex gap-1.5 self-center max-lg:hidden">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className="group relative inline-flex h-9 items-center px-3 text-ink-3 no-underline transition-colors hover:text-ink aria-[current]:text-ink"
            >
              {label}
              <i className="absolute inset-x-3 bottom-1.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-glide group-hover:scale-x-100" />
              {active === id && <motion.i layoutId="nav-line" className="absolute inset-x-3 bottom-1.5 h-px bg-speak-fill" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            </a>
          ))}
          <a href={REPO} className="group relative inline-flex h-9 items-center px-3 text-ink-3 no-underline transition-colors hover:text-ink">
            GitHub
            <i className="absolute inset-x-3 bottom-1.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-glide group-hover:scale-x-100" />
          </a>
        </nav>

        <div className="flex items-stretch lg:-mr-10">
          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggle}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="grid w-12 cursor-pointer place-items-center overflow-hidden border-0 border-l border-rule bg-transparent text-ink transition-colors hover:bg-plate"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className="grid"
                initial={{ y: 14, rotate: -40, opacity: 0 }}
                animate={{ y: 0, rotate: 0, opacity: 1 }}
                exit={{ y: -14, rotate: 40, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {theme === 'light' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href="/#download"
            className="flex items-center gap-2.5 bg-ink px-5 font-mono text-[11.5px] font-medium tracking-[0.14em] text-bg uppercase no-underline transition-colors hover:bg-[color-mix(in_srgb,var(--ink)_84%,var(--vf))] max-md:hidden"
          >
            <span className="eq inline-flex h-3 items-center gap-[2px]" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            Download
          </a>
        </div>
      </div>
      <i ref={bar} aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-speak-fill" />
    </header>
  );
}
