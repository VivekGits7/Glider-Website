import { cn } from '@/utils/cn';

// Plus mark where a rule meets the frame line
export function Crosshair({ className }: { className?: string }) {
  return (
    <i
      aria-hidden="true"
      className={cn(
        'absolute hidden size-[9px] before:absolute before:inset-x-0 before:top-1 before:h-px before:bg-ink-3 after:absolute after:inset-y-0 after:left-1 after:w-px after:bg-ink-3 lg:block',
        className,
      )}
    />
  );
}
