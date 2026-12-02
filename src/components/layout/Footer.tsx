import { LINKS, REPO, SECTIONS } from '@/lib/site';
import { useRelease } from '@/hooks/useRelease';
import { PageBand, PageFrame } from './PageFrame';

type Link = [label: string, href: string];

// Sitemap columns
const COLS: [string, Link[]][] = [
  ['Glider', SECTIONS.map(({ id, label }) => [label, `/#${id}`])],
  [
    'Project',
    [
      ['GitHub', REPO],
      ['Releases', LINKS.releases],
      ['Build from source', LINKS.build],
      ['Troubleshooting', LINKS.troubleshoot],
    ],
  ],
  [
    'Legal',
    [
      ['Privacy policy', '/privacy/'],
      ['Terms of use', '/terms/'],
      ['Licence', LINKS.license],
    ],
  ],
];

// The mic drawn as a hollow outline, so it matches the outlined wordmark and the hatching shows through
function OutlineMic({ className }: { className?: string }) {
  const shape = (
    <>
      <rect x="423" y="279" width="178" height="306" rx="89" />
      <path d="M350 491a162 162 0 0 0 324 0M512 653v60" />
    </>
  );
  return (
    <svg viewBox="310 240 404 510" fill="none" strokeLinecap="round" aria-hidden="true" className={className}>
      <defs>
        <mask id="mic-hollow" maskUnits="userSpaceOnUse" x="310" y="240" width="404" height="510">
          <rect x="310" y="240" width="404" height="510" fill="white" />
          <g stroke="black" strokeWidth="34">{shape}</g>
        </mask>
      </defs>
      <g stroke="var(--rule2)" strokeWidth="38" mask="url(#mic-hollow)">
        {shape}
      </g>
    </svg>
  );
}

// Underlined mono link; outside links get an arrow
function FootLink({ label, href }: { label: string; href: string }) {
  const out = href.startsWith('http');
  return (
    <a href={href} className="font-mono text-[14px] text-ink-2 underline decoration-rule-2 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink-3">
      {label}
      {out && <span aria-hidden="true"> ↗</span>}
    </a>
  );
}

// Site footer: ruled sitemap grid, then the mark drawn large in outline
export function Footer() {
  const release = useRelease();
  return (
    <footer className="relative isolate">
      <PageFrame />
      <PageBand />
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 border-b border-rule max-lg:gap-y-10 max-lg:py-10 lg:-mx-10 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-x-0">
          {/* Name, what it is, credit */}
          <div className="col-span-2 flex flex-col gap-5 lg:col-span-1 lg:px-10 lg:py-11">
            <p className="m-0 flex items-baseline gap-3 font-serif text-[28px] leading-none text-ink">
              Glider {release && <span className="font-mono text-[12px] tracking-[0.08em] text-ink-3">{release.tag}</span>}
            </p>
            <i aria-hidden="true" className="block h-px w-20 bg-rule-2" />
            <p className="m-0 max-w-[34ch] text-[15px] text-ink-2">Speak to type, select to listen, press to rewrite. Every model runs on your computer.</p>
            <p className="m-0 mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
              <FootLink label="MIT licence" href={LINKS.license} />
            </p>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="contents">
            {COLS.map(([title, links]) => (
              <div key={title} className="lg:border-l lg:border-rule lg:px-8 lg:py-11">
                <p className="m-0 mb-5 font-serif text-[22px] leading-none text-ink">{title}</p>
                <ul className="m-0 grid list-none gap-3.5 p-0">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <FootLink label={label} href={href} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* The mark, drawn large in outline on a hatched panel and cut off by the page edge */}
      <div className="wrap">
        <div aria-hidden="true" className="footer-mark relative flex h-[clamp(96px,20vw,300px)] items-start justify-center gap-[3vw] overflow-hidden lg:-mx-10">
          <OutlineMic className="mt-[3%] h-[118%] w-auto flex-none" />
          <span className="mt-[1%] text-[clamp(80px,22vw,330px)] leading-[0.9] font-semibold tracking-[-0.045em] text-transparent [-webkit-text-stroke:1.5px_var(--rule2)]">Glider</span>
        </div>
      </div>
    </footer>
  );
}
