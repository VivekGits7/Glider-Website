import { useState } from 'react';
import { ArrowUpRight, Download as DownloadIcon, Laptop, PanelsTopLeft, Terminal } from 'lucide-react';
import { LINKS, type OS } from '@/lib/site';
import { useRelease, type Installer } from '@/hooks/useRelease';
import { useOS } from '@/hooks/useOS';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHead } from '@/components/ui/SectionHead';

const PLATFORMS = {
  mac: { name: 'macOS', icon: Laptop },
  win: { name: 'Windows', icon: PanelsTopLeft },
  lin: { name: 'Linux', icon: Terminal },
} satisfies Record<OS, { name: string; icon: typeof Laptop }>;

const BUILDS: Record<OS, { label: string; detail: string; installer?: Installer }[]> = {
  mac: [
    { label: 'Apple silicon', detail: 'M1 or newer', installer: 'macArm' },
    { label: 'Intel', detail: 'Intel-based Macs', installer: 'macIntel' },
  ],
  win: [{ label: 'Intel or AMD', detail: '64-bit installer', installer: 'win' }],
  lin: [{ label: 'Build from source', detail: 'Platform prerequisites and build steps' }],
};

export function Download() {
  const { os } = useOS();
  const [selection, setSelection] = useState<OS | null>(null);
  const platform = selection ?? os;
  const name = PLATFORMS[platform].name;
  const release = useRelease();
  const releaseUrl = release?.url ?? LINKS.latestRelease;

  return (
    <section id="download" className="wrap -mt-px scroll-mt-12 pb-16 lg:pb-20">
      <SectionHead index="04" label="Download" caption="Free · MIT" title={<>Get <em>Glider.</em></>} />

      <div className="border-y border-rule-2 lg:-mx-10 lg:px-10">
        <div className="border-x border-rule-2 bg-plate">
          <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-rule-2 px-4 sm:px-6">
            <p className="m-0 py-3 font-mono text-sm font-medium tabular-nums">{release?.tag ?? 'Latest release'}</p>
            <a href={releaseUrl} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-2 underline-offset-4 hover:text-ink hover:underline">
              Release notes <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>

          <div className="grid md:grid-cols-[200px_minmax(0,1fr)]">
            <fieldset className="m-0 grid min-w-0 grid-cols-3 gap-1 border-0 border-b border-rule-2 bg-bg p-2 md:auto-rows-min md:grid-cols-1 md:content-start md:border-r md:border-b-0 md:p-3">
              <legend className="sr-only">Operating system</legend>
              {(Object.keys(PLATFORMS) as OS[]).map((id) => {
                const { name: label, icon: Icon } = PLATFORMS[id];
                return (
                  <label key={id} className="relative min-w-0">
                    <input
                      type="radio"
                      name="download-platform"
                      value={id}
                      className="peer sr-only"
                      checked={id === platform}
                      onChange={() => setSelection(id)}
                    />
                    <span className="flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-transparent px-1.5 text-sm font-semibold text-ink-2 hover:bg-plate hover:text-ink peer-checked:border-rule-2 peer-checked:bg-plate peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-speak-fill md:min-h-10 md:justify-start md:px-3">
                      <Icon aria-hidden="true" size={16} className="shrink-0 max-[360px]:hidden" />
                      {label}
                    </span>
                  </label>
                );
              })}
            </fieldset>

            <div className="min-w-0 px-4 pt-5 pb-2 sm:px-6 md:min-h-51 md:px-8 md:pt-6">
              <h3 className="m-0 border-b border-rule-2 pb-3 text-lg font-semibold tracking-tight">Glider for {name}</h3>
              <ul className="m-0 list-none divide-y divide-rule p-0">
                {BUILDS[platform].map(({ label, detail, installer }) => {
                  const downloadUrl = installer && release?.installers[installer];
                  const action = downloadUrl ? 'Download' : installer ? 'View release' : 'Build guide';
                  const Icon = downloadUrl ? DownloadIcon : ArrowUpRight;
                  return (
                    <li key={label} className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 md:py-2.5">
                      <div className="min-w-0">
                        <p className="m-0 text-base font-semibold">{label}</p>
                        <p className="m-0 text-sm text-ink-2">{detail}</p>
                      </div>
                      <ButtonLink
                        href={installer ? downloadUrl ?? releaseUrl : LINKS.build}
                        variant={downloadUrl ? 'primary' : 'quiet'}
                        size="sm"
                        className="h-11 shrink-0 focus-visible:rounded-none md:h-10 motion-reduce:transition-none"
                        aria-label={installer ? `${action} for ${name}, ${label}` : 'Linux build guide'}
                      >
                        {action}
                        <Icon aria-hidden="true" size={15} />
                      </ButtonLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mt-12">
        <h3 className="m-0 border-b border-rule-2 pb-3 text-lg font-semibold tracking-tight">Installation help</h3>
        <div className="grid border-b border-rule-2 md:grid-cols-2 md:divide-x md:divide-rule">
          <div className="py-5 md:pr-7">
            <h4 className="m-0 text-base font-semibold">First open on macOS</h4>
            <p className="m-0 mt-1.5 max-w-[55ch] text-sm leading-relaxed text-ink-2">
              Glider isn’t signed by Apple yet. If macOS can’t verify it, open <strong className="text-ink">System Settings</strong>, go to <strong className="text-ink">Privacy &amp; Security</strong>, then scroll down and click <strong className="text-ink">Open Anyway</strong>.
            </p>
          </div>
          <div className="border-t border-rule py-5 md:border-t-0 md:pl-7">
            <h4 className="m-0 text-base font-semibold">First open on Windows</h4>
            <p className="m-0 mt-1.5 max-w-[55ch] text-sm leading-relaxed text-ink-2">
              If you see “Windows protected your PC,” click <strong className="text-ink">More info</strong>, then <strong className="text-ink">Run anyway</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
