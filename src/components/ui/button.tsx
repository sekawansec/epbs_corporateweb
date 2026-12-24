import type { ComponentPropsWithoutRef } from 'react';
type Variant = 'primary' | 'secondary' | 'outline' | 'text';
type Props = { variant?: Variant } & (
  | ({ href: string } & ComponentPropsWithoutRef<'a'>)
  | ({ href?: never } & ComponentPropsWithoutRef<'button'>)
);
export function Button({
  variant = 'primary',
  className = '',
  ...props
}: Props) {
  const classes = `button button--${variant} ${className}`;
  if ('href' in props && props.href !== undefined)
    return <a {...props} className={classes} />;
  const buttonProps = props as ComponentPropsWithoutRef<'button'>;
  return <button type="button" {...buttonProps} className={classes} />;
}
