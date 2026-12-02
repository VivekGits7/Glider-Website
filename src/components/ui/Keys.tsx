import { cn } from '@/utils/cn';
import { KEYS, type Combo } from '@/lib/site';
import { useOS } from '@/hooks/useOS';

// Single keycap
export function Kbd({ children, small, className }: { children: string; small?: boolean; className?: string }) {
  return <kbd className={cn('kbd', small && 'kbd-sm', className)}>{children}</kbd>;
}

// Shortcut for current OS
export function Keys({ combo, small, className }: { combo: Combo; small?: boolean; className?: string }) {
  const { os } = useOS();
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      {KEYS[combo][os].map((k) => (
        <Kbd key={k} small={small}>
          {k}
        </Kbd>
      ))}
    </span>
  );
}
