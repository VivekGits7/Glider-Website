import type { LucideIcon } from 'lucide-react';
import { Bot, CodeXml, FileText, GitPullRequest, Globe, Mail, MessageSquare, NotebookPen, Search, Sheet, SquareKanban, SquareTerminal } from 'lucide-react';

// Places you can talk into, each with its own icon
const PLACES: [string, LucideIcon][] = [
  ['Code editor', CodeXml],
  ['Terminal', SquareTerminal],
  ['AI chat', Bot],
  ['Pull requests', GitPullRequest],
  ['Team chat', MessageSquare],
  ['Email', Mail],
  ['Notes', NotebookPen],
  ['Issue tracker', SquareKanban],
  ['Docs', FileText],
  ['Browser', Globe],
  ['Spreadsheets', Sheet],
  ['Search bars', Search],
];

// Works wherever you type
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="m-0 flex shrink-0 list-none items-center gap-10 p-0 pr-10">
      {PLACES.map(([label, Icon]) => (
        <li key={label} className="hud flex items-center gap-2.5 whitespace-nowrap text-ink-2">
          <Icon size={16} strokeWidth={1.75} className="text-speak" aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
  return (
    <section data-reveal aria-label="Works wherever you type" className="border-y border-rule">
      <div className="wrap flex items-center gap-8 py-4">
        <span className="hud shrink-0 text-ink max-md:hidden">Works wherever you type</span>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-[marquee_48s_linear_infinite] hover:[animation-play-state:paused]">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
