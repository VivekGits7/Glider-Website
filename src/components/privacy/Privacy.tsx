import { SectionHead } from '@/components/ui/SectionHead';
import { StepStage, Words, stepState } from '@/components/ui/Steps';

// The worry, then Glider's answer; the second part of each answer is set upright
const MYTHS: { worry: string; answer: [string, string] }[] = [
  { worry: 'Is my voice going to a server?', answer: ['Your voice becomes text', 'on your computer.'] },
  { worry: 'Does it see everything I type?', answer: ['It only reads', 'the text you select.'] },
  { worry: 'AI will twist my words.', answer: ['What you say is what you get.', 'Rewrite waits until you ask.'] },
  { worry: 'Useless without Wi-Fi.', answer: ['Get the models once.', 'Then dictate on a plane.'] },
  { worry: 'Sign up to get started.', answer: ['No account.', 'Open it and talk.'] },
  { worry: 'Another monthly subscription.', answer: ['Free and open source.', 'No paid tier behind it.'] },
];

// What lives on your machine
const KEPT: [string, string][] = [
  ['Your recordings.', 'Kept for as long as you choose, from not at all up to three months.'],
  ['Your history.', 'Your latest dictations, five unless you change it. Delete one or clear them all.'],
  ['Speech detection.', 'The check that hears whether you are talking runs right here.'],
  ['Models and voices.', 'Downloaded once, then run on your own GPU.'],
  ['Settings and API keys.', 'A key only ever goes to the provider it belongs to.'],
  ['Insights.', 'Worked out from your own history, on your computer.'],
];

const pad = (n: number) => String(n).padStart(2, '0');

// Answer arriving word by word, its second part upright
function Answer({ answer: [plain, upright] }: { answer: [string, string] }) {
  return (
    <p className="accent m-0 max-w-[17ch] text-[clamp(40px,5.4vw,82px)] leading-[1.03] text-balance [&_em]:text-[var(--m)] [&_em]:not-italic">
      <Words text={plain} />
      <em>
        <Words text={upright} start={plain.split(' ').length} />
      </em>
    </p>
  );
}

// Privacy section
export function Privacy() {

  return (
    <section id="privacy" className="wrap -mt-px lg:min-h-svh">
      <SectionHead
        index="02"
        label="Privacy"
        caption="On your computer, by design"
        title={
          <>
            Nothing you say <em>leaves</em> your computer.
          </>
        }
      >
        Every model runs on your own machine. Your voice never touches a server.
      </SectionHead>

      {/* Worries, answered one at a time as you scroll */}
      <StepStage count={MYTHS.length} color={() => 'var(--m)'}>
        {(idx) => (
          <ol className="m-0 grid w-full list-none items-center p-0 pr-16 max-md:pr-8">
            {MYTHS.map((m, i) => (
              <li key={m.worry} className="step [grid-area:1/1]" data-state={stepState(i, idx)}>
                <p className="m-0 mb-6 text-[clamp(17px,1.5vw,22px)] text-ink-3">
                  <s className="step-strike">{m.worry}</s>
                </p>
                <Answer answer={m.answer} />
              </li>
            ))}
          </ol>
        )}
      </StepStage>

      {/* What stays on your computer */}
      <div className="border-t border-rule-2 pt-14 pb-6">
        <div className="mx-auto max-w-[860px]">
          <h3 data-reveal className="accent m-0 mb-8 text-center text-[clamp(32px,3.4vw,50px)] leading-[1.05] [&_em]:text-[var(--m)] [&_em]:not-italic">
            What stays on <em>your computer.</em>
          </h3>
          <ol data-reveal-group className="m-0 list-none p-0">
            {KEPT.map(([lead, rest], i) => (
              <li key={lead} data-reveal className="grid grid-cols-[52px_minmax(0,1fr)] border-t border-rule py-3.5 last:border-b">
                <span className="pt-1 font-mono text-[13px] text-[var(--m)] tabular-nums">{pad(i + 1)}</span>
                <p className="m-0 text-[17px] leading-relaxed text-ink-3">
                  <span className="text-ink">{lead}</span> {rest}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p data-reveal className="mx-auto mt-6 mb-0 max-w-[72ch] pb-20 text-center text-[15px] text-ink-3">
        Glider only goes online to download the models you pick and to check for updates, which you can turn off. Connect your own API key for Rewrite and only the text you rewrite goes to that provider.
      </p>
    </section>
  );
}
