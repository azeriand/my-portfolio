'use client';
import type { ReactNode } from 'react';
import { Card } from 'azeriand-library';

/**
 * The colored section container used across the home page: a mate Card with a
 * colored heading, an optional action on the right and consistent spacing.
 * Replaces the per-section copy of this markup.
 */
type SectionColor = 'blue' | 'purple' | 'orange' | 'red';

interface SectionCardProps {
  id?: string;
  title: string;
  color: SectionColor;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

export default function SectionCard({ id, title, color, action, className = '', children }: SectionCardProps) {
  const headingId = `${id ?? title.toLowerCase().replace(/\W+/g, '-')}-title`;
  return (
    <Card
      as="section"
      id={id}
      aria-labelledby={headingId}
      appearance="mate"
      color={color}
      intensity={500}
      className={`flex flex-col gap-y-4 rounded-xl min-w-0 scroll-mt-4 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id={headingId} className="text-base font-bold" style={{ color: color === 'red' ? 'var(--text-red-aa)' : `var(--text-${color})` }}>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </Card>
  );
}
