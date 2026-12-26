'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Card } from 'azeriand-library';

/**
 * A real link (<a>) that looks and behaves like azeriand-library's Button.
 * The library Button always renders a <button>, which forced the site into
 * `window.open` handlers and `<Link><Button/></Link>` (nested interactive
 * elements, two tab stops, no middle-click). This keeps the same Card styling
 * with correct semantics.
 *
 * - http(s) URLs and PDFs open in a new tab with rel="noopener noreferrer" and
 *   announce it to screen readers.
 * - Internal paths use next/link.
 */
interface LinkButtonProps {
  href: string;
  label?: string;
  /** Required when there is no visible label (icon-only). */
  ariaLabel?: string;
  icon?: ReactNode;
  appearance?: 'mate' | 'ghost' | 'outlined';
  color?: string;
  intensity?: number;
  size?: 'sm' | 'md';
  /** Label color. Defaults to the strong text token. */
  textColor?: string;
  className?: string;
  /** Extra screen-reader context, e.g. the project name for a generic "Source code" label. */
  context?: string;
  /** Marks the link as the current page (aria-current). */
  current?: boolean;
}

const isExternal = (href: string) => /^https?:\/\//.test(href) || href.endsWith('.pdf');

export default function LinkButton({
  href,
  label,
  ariaLabel,
  icon,
  appearance = 'mate',
  color = 'red',
  intensity = 200,
  size = 'md',
  textColor = 'var(--text-strong)',
  className = '',
  current,
  context,
}: LinkButtonProps) {
  const external = isExternal(href);
  const iconOnly = icon && !label;
  const sizing = iconOnly
    ? 'h-11 w-11 p-2'
    : size === 'sm'
      ? 'min-h-9 px-3 py-1.5 text-sm'
      : 'min-h-11 min-w-11 px-4 py-2.5';
  const classes = `inline-flex items-center justify-center gap-x-1.5 box-border cursor-pointer w-fit font-bold rounded-lg hoverable ${sizing} ${className}`;
  const common = {
    noBlur: true,
    noPadding: true,
    appearance,
    color,
    intensity,
    className: classes,
    style: { color: textColor },
    'aria-label': ariaLabel,
    'aria-current': current ? ('page' as const) : undefined,
  };

  const content = (
    <>
      {icon && <span aria-hidden="true" className="inline-flex shrink-0">{icon}</span>}
      {label}
      {(context || external) && (
        <span className="sr-only">
          {context ? ` – ${context}` : ''}
          {external ? ' (opens in a new tab)' : ''}
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <Card as="a" href={href} target="_blank" rel="noopener noreferrer" {...common}>
        {content}
      </Card>
    );
  }
  if (href.startsWith('mailto:')) {
    return <Card as="a" href={href} {...common}>{content}</Card>;
  }
  return <Card as={Link} href={href} {...common}>{content}</Card>;
}
