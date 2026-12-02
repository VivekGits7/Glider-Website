import type { AnchorHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

// Button looks
const VARIANTS = {
  primary: 'bg-ink text-bg hover:bg-[color-mix(in_srgb,var(--ink)_84%,var(--vf))] [&:hover_svg]:translate-y-0.5',
  quiet: 'border border-rule-2 text-ink hover:border-ink-3 hover:bg-plate [&:hover_svg]:translate-x-[3px]',
};
const SIZES = {
  md: 'h-12 gap-3 px-6 text-[12.5px]',
  sm: 'h-9 gap-2 px-3.5 text-[11.5px]',
};

// Link styled as button
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES }) {
  return (
    <a
      className={cn(
        'relative inline-flex items-center font-mono font-medium tracking-[0.14em] whitespace-nowrap uppercase no-underline transition-[background-color,border-color] duration-200 ease-glide [&_svg]:flex-none [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-glide',
        SIZES[size],
        VARIANTS[variant],
        className,
      )}
      {...rest}
    />
  );
}
