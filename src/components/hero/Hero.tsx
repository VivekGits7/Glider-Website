import { ArrowUpRight } from 'lucide-react';
import { CTA, LINKS } from '@/lib/site';
import { useRelease } from '@/hooks/useRelease';
import { useOS } from '@/hooks/useOS';
import { ButtonLink } from '@/components/ui/Button';
import { Headline } from './Headline';

// Front page: one line, then what it is and how to get it
export function Hero() {
  const { os } = useOS();
  const cta = CTA[os];
  const release = useRelease();
  const installer = os === 'mac' ? release?.installers.macArm : release?.installers.win;
  const showRelease = os !== 'lin' && !installer;

  return (
    <section id="top" className="wrap flex min-h-[calc(100svh-48px)] flex-col items-center justify-center gap-10 py-16 text-center max-md:py-12">
      <Headline />
      <p data-intro="copy" className="m-0 max-w-[48ch] text-xl leading-normal text-pretty text-ink-2 max-md:text-lg">
        <b className="block font-semibold text-ink">Your voice, in every app you type in.</b>
        Free, open source, and it never leaves your computer.
      </p>
      <div data-intro="copy" className="flex flex-col items-center gap-3.5">
        <div className="flex flex-wrap justify-center gap-2.5">
          <ButtonLink href={os === 'lin' ? '#download' : installer ?? release?.url ?? LINKS.latestRelease}>
            {showRelease ? <ArrowUpRight aria-hidden="true" size={16} /> : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
            )}
            {showRelease ? 'View latest release' : cta.label}
          </ButtonLink>
          <ButtonLink href="#download" variant="quiet">
            Other platforms
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </ButtonLink>
        </div>
        <p className="hud m-0">
          {cta.meta}{release && ` · ${release.tag}`} · MIT · no account
        </p>
      </div>
    </section>
  );
}
