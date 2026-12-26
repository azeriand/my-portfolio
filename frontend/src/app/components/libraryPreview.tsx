'use client';

import { useState } from 'react';
import { Badge, Button } from 'azeriand-library';
import { FaGithub } from 'react-icons/fa6';
import { SiStorybook } from 'react-icons/si';
import { site } from '../../data/site';
import LinkButton from './linkButton';
import SectionCard from './sectionCard';

/**
 * Home "Design Library" card. Replaces the cropped Storybook screenshot with a
 * small live preview built from the real library components, then points to
 * the full /library showcase.
 */
export default function LibraryPreview() {
  const [tab, setTab] = useState('Buttons');

  return (
    <SectionCard id="design-library" title="Design Library" color="purple">
      <div className="flex flex-col gap-y-3 rounded-lg bg-white/50 border border-black/10 p-4">
        <div role="group" aria-label="Component type" className="flex gap-2">
          {['Buttons', 'Badges'].map((name) => (
            <Button
              key={name}
              size="sm"
              appearance={tab === name ? 'mate' : 'ghost'}
              color="purple"
              intensity={800}
              label={name}
              aria-pressed={tab === name}
              onClick={() => setTab(name)}
              style={{ color: tab === name ? 'var(--on-accent)' : 'var(--text-purple)' }}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 min-h-12">
          {tab === 'Buttons' ? (
            <>
              <Button appearance="mate" color="purple" intensity={800} label="Mate" style={{ color: 'var(--on-accent)' }} />
              <Button appearance="outlined" color="purple" intensity={800} label="Outlined" style={{ color: 'var(--text-strong)' }} />
              <Button appearance="ghost" color="purple" intensity={800} label="Ghost" style={{ color: 'var(--text-purple)' }} />
            </>
          ) : (
            <>
              <Badge appearance="mate" size="sm" color="orange" intensity={800} label="Small" style={{ color: 'var(--on-accent)' }} />
              <Badge appearance="mate" color="purple" intensity={800} label="Default" style={{ color: 'var(--on-accent)' }} />
              <Badge appearance="mate" size="lg" color="blue" intensity={800} label="Large" style={{ color: 'var(--on-accent)' }} />
            </>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-y-2 min-w-0">
        <h3 className="font-bold text-strong">Azeriand Library</h3>
        <p className="text-strong">A library of reusable, customizable UI components for consistent application interfaces.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <LinkButton href="/library" label="Explore components" color="purple" intensity={800} textColor="var(--on-accent)" />
        <LinkButton href={site.storybook} label="Storybook" icon={<SiStorybook />} appearance="ghost" color="purple" intensity={800} textColor="var(--text-purple)" />
        <LinkButton href={site.libraryRepo} label="Repo" icon={<FaGithub />} appearance="ghost" color="purple" intensity={800} textColor="var(--text-purple)" />
      </div>
    </SectionCard>
  );
}
