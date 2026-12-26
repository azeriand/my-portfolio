'use client';

import type { ReactNode } from 'react';
import { Card } from 'azeriand-library';

interface DemoProps {
  id: string;
  title: string;
  description: string;
  /** Source shown under the live preview. Keep it in sync with the children. */
  code: string;
  /** Render the preview on a dark surface (these components are designed for the library's dark theme). */
  dark?: boolean;
  children: ReactNode;
}

/**
 * Showcase block: heading + description, a live preview area and the matching
 * usage snippet. The snippet is a focusable region so keyboard users can scroll it.
 */
export default function Demo({ id, title, description, code, dark = false, children }: DemoProps) {
  return (
    <Card
      as="section"
      id={id}
      aria-labelledby={`${id}-title`}
      appearance="mate"
      color="purple"
      intensity={500}
      className="flex flex-col gap-y-4 rounded-xl min-w-0 scroll-mt-4"
    >
      <div className="flex flex-col gap-y-1">
        <h2 id={`${id}-title`} className="text-xl font-bold" style={{ color: 'var(--text-purple)' }}>
          {title}
        </h2>
        <p className="text-strong max-w-3xl">{description}</p>
      </div>
      <div
        className={`flex flex-wrap items-start gap-4 rounded-lg border p-4 ${dark ? 'border-black/40 text-white' : 'border-black/10 bg-white/50'}`}
        style={dark ? { background: '#0a0e1a' } : undefined}
      >
        {children}
      </div>
      <CodeBlock code={code} label={`${title} usage example`} />
    </Card>
  );
}

/** Focusable, horizontally scrollable code snippet. */
export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      className="overflow-x-auto rounded-lg bg-white/60 border border-black/10 p-4 text-[0.8125rem] leading-6 text-black"
    >
      <code className="font-mono">{code}</code>
    </pre>
  );
}

/** Small caption used above a group of previews. */
export function DemoLabel({ children }: { children: ReactNode }) {
  return <p className="w-full text-xs font-bold uppercase tracking-wide text-muted">{children}</p>;
}
