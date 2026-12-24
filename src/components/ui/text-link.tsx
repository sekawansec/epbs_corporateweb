import type { ComponentPropsWithoutRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
export function TextLink({
  children,
  className = '',
  ...props
}: ComponentPropsWithoutRef<'a'>) {
  return (
    <a className={`text-link ${className}`} {...props}>
      <span>{children}</span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}
