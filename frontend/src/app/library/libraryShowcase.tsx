'use client';

import { useState, useSyncExternalStore } from 'react';
import { Badge, Button, Card, Input, Tab } from 'azeriand-library';
import { FaGithub, FaArrowUpRightFromSquare, FaHeart, FaNpm } from 'react-icons/fa6';
import { SiStorybook } from 'react-icons/si';
import { site } from '../../data/site';
import LinkButton from '../components/linkButton';
import Demo, { CodeBlock, DemoLabel } from './demo';

const sections = [
  { id: 'buttons', label: 'Buttons' },
  { id: 'badges', label: 'Badges' },
  { id: 'cards', label: 'Cards' },
  { id: 'inputs', label: 'Inputs' },
  { id: 'tokens', label: 'Tokens' },
];

const accents = ['blue', 'purple', 'orange', 'red'] as const;
const strong = { color: 'var(--text-strong)' };
const onAccent = { color: 'var(--on-accent)' };
// The library's Button type does not declare `disabled`, but it forwards it to the <button>.
const disabledProps = { disabled: true };

/** CSS variables from globals.css, read at runtime so the swatches never drift from the real tokens. */
const colorTokens = [
  '--background',
  '--color-blue-500', '--color-blue-700', '--color-blue-800',
  '--color-purple-500', '--color-purple-800',
  '--color-orange-500', '--color-orange-800',
  '--color-red-500',
  '--color-yellow-500',
  '--text-blue', '--text-purple', '--text-orange', '--text-red',
  '--text-strong', '--text-muted',
];

const noopSubscribe = () => () => {};
const readTokens = () => {
  const styles = getComputedStyle(document.documentElement);
  return JSON.stringify(Object.fromEntries(colorTokens.map((t) => [t, styles.getPropertyValue(t).trim()])));
};

function TokenSwatches() {
  // Client-only read of the live CSS variables (empty on the server / first render).
  const values: Record<string, string> = JSON.parse(useSyncExternalStore(noopSubscribe, readTokens, () => '{}'));
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
      {colorTokens.map((token) => (
        <li key={token} className="flex items-center gap-x-3 min-w-0">
          <span
            aria-hidden="true"
            className="h-10 w-10 shrink-0 rounded-lg border border-black/20"
            style={{ background: `var(${token})` }}
          />
          <span className="flex flex-col min-w-0 text-xs leading-4">
            <code className="font-mono font-semibold text-black break-all">{token}</code>
            <span className="text-muted font-mono">{values[token] ?? ' '}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function LibraryShowcase() {
  const [pressed, setPressed] = useState(false);
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const [tab, setTab] = useState('Components');

  return (
    <div className="flex flex-col gap-y-4">
      <Card as="section" aria-labelledby="library-title" appearance="mate" color="purple" intensity={500} className="flex flex-col gap-y-4 rounded-xl">
        <div className="flex flex-col gap-y-2">
          <h1 id="library-title" className="text-2xl! sm:text-3xl! leading-tight! font-extrabold" style={{ color: 'var(--text-purple)' }}>
            Azeriand Library
          </h1>
          <p className="text-strong max-w-3xl">
            A library of reusable, customizable UI components for consistent application interfaces. It is published on
            npm and this portfolio is built with it. Everything below is rendered by the real components.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <LinkButton href={site.storybook} label="Storybook" icon={<SiStorybook />} color="purple" intensity={800} textColor="var(--on-accent)" />
          <LinkButton href={site.libraryRepo} label="Source code" icon={<FaGithub />} appearance="outlined" color="purple" intensity={800} />
          <LinkButton href={site.npm} label="npm package" icon={<FaNpm />} appearance="outlined" color="purple" intensity={800} />
        </div>
        <CodeBlock
          label="Install command"
          code={`npm install azeriand-library

import 'azeriand-library/dist/styles.css';
import { Button, Card, Badge } from 'azeriand-library';`}
        />
        <nav aria-label="Library sections">
          <ul className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-9 items-center rounded-lg border border-black/20 bg-white/50 px-3 text-sm font-semibold text-black hover:bg-white/80 transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Card>

      <Demo
        id="buttons"
        title="Buttons"
        description="One component, three appearances and any palette color. Hover, focus and pressed states are real: tab to them or press them."
        code={`<Button appearance="mate" color="blue" intensity={800} label="Mate" />
<Button appearance="ghost" color="blue" intensity={800} label="Ghost" />
<Button appearance="outlined" color="blue" intensity={800} label="Outlined" />
<Button size="sm" label="Small" icon={<FaHeart />} />
<Button icon={<FaHeart />} aria-label="Like" />
<Button label="Disabled" disabled />
<Button label={pressed ? 'Pressed' : 'Toggle'} aria-pressed={pressed} onClick={toggle} />`}
      >
        <DemoLabel>Appearances</DemoLabel>
        <Button appearance="mate" color="blue" intensity={800} label="Mate" style={onAccent} />
        <Button appearance="ghost" color="blue" intensity={800} label="Ghost" style={{ color: 'var(--text-blue)' }} />
        <Button appearance="outlined" color="blue" intensity={800} label="Outlined" style={strong} />
        <DemoLabel>Colors</DemoLabel>
        {accents.map((c) => (
          <Button key={c} appearance="mate" color={c} intensity={c === 'red' ? 500 : 800} label={c[0].toUpperCase() + c.slice(1)} style={onAccent} />
        ))}
        <DemoLabel>Sizes and icon-only</DemoLabel>
        <Button size="sm" appearance="mate" color="purple" intensity={800} label="Small" icon={<FaHeart />} style={onAccent} />
        <Button appearance="mate" color="purple" intensity={800} label="Default" icon={<FaArrowUpRightFromSquare />} style={onAccent} />
        <Button appearance="mate" color="purple" intensity={800} icon={<FaHeart />} aria-label="Like" style={onAccent} />
        <DemoLabel>States</DemoLabel>
        <Button appearance="mate" color="orange" intensity={800} label="Disabled" style={onAccent} {...disabledProps} />
        <Button
          appearance={pressed ? 'mate' : 'outlined'}
          color="orange"
          intensity={800}
          label={pressed ? 'Pressed' : 'Toggle'}
          aria-pressed={pressed}
          onClick={() => setPressed((v) => !v)}
          style={pressed ? onAccent : strong}
        />
        <Button appearance="mate" color="red" intensity={300} label={`Clicked ${count}×`} onClick={() => setCount((c) => c + 1)} style={strong} />
        <span className="sr-only" role="status" aria-live="polite">{`Clicked ${count} times`}</span>
      </Demo>

      <Demo
        id="badges"
        title="Badges"
        description="Compact labels in three sizes. Used for article categories on this site."
        code={`<Badge size="sm" color="orange" intensity={800} label="Small" />
<Badge color="purple" intensity={800} label="Default" />
<Badge size="lg" color="blue" intensity={800} label="Large" />`}
      >
        <Badge appearance="mate" size="sm" color="orange" intensity={800} label="Small" style={onAccent} />
        <Badge appearance="mate" color="purple" intensity={800} label="Default" style={onAccent} />
        <Badge appearance="mate" size="lg" color="blue" intensity={800} label="Large" style={onAccent} />
      </Demo>

      <Demo
        id="cards"
        title="Cards"
        description="Card is the shared primitive every other component is built on. It is polymorphic (as) and takes appearance, color and intensity. Hover a card to see the lift."
        code={`<Card appearance="mate" color="blue" intensity={500}>Mate</Card>
<Card appearance="outlined" color="red" intensity={300}>Outlined</Card>
<Card appearance="ghost">Ghost</Card>
<Card as="a" href="/projects" appearance="mate" color="orange" intensity={500}>As a link</Card>`}
      >
        <Card appearance="mate" color="blue" intensity={500} className="rounded-xl min-w-40"><span className="font-semibold text-strong">Mate</span></Card>
        <Card appearance="outlined" color="red" intensity={300} className="rounded-xl min-w-40"><span className="font-semibold text-strong">Outlined</span></Card>
        <Card appearance="ghost" className="rounded-xl min-w-40"><span className="font-semibold text-strong">Ghost</span></Card>
        <Card as="a" href="/projects" appearance="mate" color="orange" intensity={500} className="rounded-xl min-w-40 block">
          <span className="font-semibold text-strong">As a link</span>
        </Card>
      </Demo>

      <Demo
        id="inputs"
        title="Input and tabs"
        description="A text input and a tab switcher, wired to live state. They are designed for the library's dark theme, so they are shown on a dark surface."
        dark
        code={`<Input placeholder="Type something" onChange={setText as never} />
<Tab items={['Components', 'Tokens']} defaultValue="Components" onTabSelected={setTab} />`}
      >
        <div className="flex flex-col gap-y-1">
          <Input appearance="mate" color="blue" intensity={800} placeholder="Type something" onChange={setText as never} />
          <p className="text-sm text-white/70">Value: <span className="font-semibold text-white">{text || '—'}</span></p>
        </div>
        <div className="flex flex-col gap-y-1">
          <Tab items={['Components', 'Tokens', 'Docs']} defaultValue="Components" onTabSelected={setTab} />
          <p className="text-sm text-white/70">Tab: <span className="font-semibold text-white">{tab}</span></p>
        </div>
      </Demo>

      <Demo
        id="tokens"
        title="Design tokens"
        description="The palette and text tokens this site passes to the library through CSS variables. Accent text uses the darker --text-* tones; the brand accents are kept for fills."
        code={`:root {
  --color-blue-800: #17a7ee;   /* fills, borders */
  --text-blue: #1785B0;        /* accent text */
  --text-strong: #000000;      /* body text */
  --focus: #D13634;            /* keyboard focus ring */
}`}
      >
        <TokenSwatches />
      </Demo>
    </div>
  );
}
