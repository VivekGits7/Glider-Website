import { cn } from '@/utils/cn';
import { Crosshair } from './Crosshair';

// Ruled section bar running frame line to frame line, crosshairs where it meets them
export function SectionBar({ index, label, caption, className }: { index: string; label: string; caption?: string; className?: string }) {
  return (
    <div data-choreo className={cn('relative lg:-mx-10', className)}>
      <i data-draw-rule className="absolute inset-x-0 top-0 h-px origin-left bg-rule-2" />
      <Crosshair className="-top-1 -left-1" />
      <Crosshair className="-top-1 -right-1" />
      <div className="flex items-center justify-between gap-6 border-b border-rule py-4 lg:px-10">
        <span data-draw-eyebrow className="hud">
          <span className="text-ink-3">{index} /</span> <span className="text-ink">{label}</span>
        </span>
        {caption && <span className="hud max-sm:hidden">{caption}</span>}
      </div>
    </div>
  );
}
