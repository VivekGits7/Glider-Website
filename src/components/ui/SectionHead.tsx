import type { ReactNode } from 'react';
import { Dock } from '@/components/layout/ChapterRelay';
import { SectionBar } from './SectionBar';

// Section header: ruled bar, then title and intro
export function SectionHead({ index, label, caption, title, children }: { index: string; label: string; caption: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="relative mb-13">
      <SectionBar index={index} label={label} caption={caption} className="mb-10" />
      {/* Slot for the chapter relay side label, below the bar */}
      <Dock className="top-[76px] -right-8" />
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-end">
        <h2 data-split className="accent m-0 text-[clamp(40px,4.4vw,64px)] leading-[1.04] text-balance [&_em]:not-italic">
          {title}
        </h2>
        {children != null && (
          <p data-reveal className="m-0 max-w-[46ch] text-lg text-ink-2">
            {children}
          </p>
        )}
      </div>
    </div>
  );
}
