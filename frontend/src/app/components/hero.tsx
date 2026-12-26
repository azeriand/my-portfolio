'use client';

import { Card } from 'azeriand-library';
import { FaEnvelope, FaFilePdf } from 'react-icons/fa6';
import { LuMapPin } from 'react-icons/lu';
import { mailto, site } from '../../data/site';
import LinkButton from './linkButton';

/**
 * Home hero, one column with a single left edge and three groups: who and
 * where (the h1 is name · role, with the location under it), the intro, and
 * the actions.
 */
export default function Hero() {
  return (
    <Card
      as="section"
      aria-labelledby="hero-title"
      appearance="outlined"
      color="orange"
      intensity={500}
      className="flex flex-col gap-y-6 rounded-xl"
    >
      <div className="flex flex-col gap-y-2">
        <h1 id="hero-title" className="flex flex-wrap items-baseline gap-x-3 text-2xl sm:text-4xl font-extrabold leading-tight">
          <span style={{ color: 'var(--text-red)' }}>{site.name}</span>
          <span aria-hidden="true" className="hidden sm:inline text-muted">·</span>
          <span style={{ color: 'var(--text-role)' }}>{site.role}</span>
        </h1>
        <p className="flex items-center gap-x-1.5 text-sm font-semibold text-muted">
          <LuMapPin aria-hidden="true" className="shrink-0" />
          {site.location}
        </p>
      </div>

      <p className="text-lg sm:text-xl text-strong max-w-2xl">
        Full-Stack Developer with a product-focused approach, building end-to-end web applications with React,
        TypeScript, Next.js and Node.js.
      </p>

      <div className="flex flex-wrap gap-2">
        <LinkButton href={mailto} label="Get in touch" icon={<FaEnvelope />} color="orange" intensity={800} textColor="var(--on-accent)" />
        <LinkButton href="/projects" label="View projects" appearance="outlined" color="orange" intensity={800} />
        <LinkButton href={site.resume} label="Resume (PDF)" icon={<FaFilePdf />} appearance="ghost" color="orange" intensity={800} />
      </div>
    </Card>
  );
}
