import type { IconType } from 'react-icons';
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss3, SiTailwindcss, SiSass, SiMui,
  SiNodedotjs, SiPostgresql, SiJsonwebtokens, SiStrapi, SiVitest, SiStorybook, SiVite, SiEslint,
  SiGit, SiGithubactions, SiVercel,
} from 'react-icons/si';
import { LuCode, LuServer, LuBox, LuGlobe, LuWrench, LuDatabase } from 'react-icons/lu';

/**
 * Technologies grouped as in the resume's "Technical skills". An item gets its
 * brand icon when there is one; concepts and Web APIs are text-only. No
 * proficiency levels on purpose.
 */
export interface Tech {
  label: string;
  icon?: IconType;
}

export interface TechGroup {
  title: string;
  icon: IconType;
  items: Tech[];
}

export const techGroups: TechGroup[] = [
  {
    title: 'Frontend',
    icon: LuCode,
    items: [
      { label: 'React', icon: SiReact },
      { label: 'Next.js', icon: SiNextdotjs },
      { label: 'TypeScript', icon: SiTypescript },
      { label: 'JavaScript', icon: SiJavascript },
      { label: 'HTML5', icon: SiHtml5 },
      { label: 'CSS3', icon: SiCss3 },
      { label: 'Tailwind CSS', icon: SiTailwindcss },
      { label: 'Sass', icon: SiSass },
      { label: 'MUI', icon: SiMui },
    ],
  },
  {
    title: 'Backend',
    icon: LuServer,
    items: [
      { label: 'Node.js', icon: SiNodedotjs },
      { label: 'Next.js Route Handlers', icon: SiNextdotjs },
      { label: 'PostgreSQL', icon: SiPostgresql },
      { label: 'SQL', icon: LuDatabase },
      { label: 'JWT', icon: SiJsonwebtokens },
      { label: 'Strapi', icon: SiStrapi },
    ],
  },
  {
    title: 'Architecture',
    icon: LuBox,
    items: [
      { label: 'App Router' },
      { label: 'Server/Client Components' },
      { label: 'Zustand' },
      { label: 'Context API' },
      { label: 'PWA' },
      { label: 'Offline-first' },
    ],
  },
  {
    title: 'Web APIs',
    icon: LuGlobe,
    items: [
      { label: 'IndexedDB' },
      { label: 'Service Workers' },
      { label: 'Canvas API' },
      { label: 'Fetch' },
      { label: 'AbortController' },
      { label: 'Web Speech API' },
    ],
  },
  {
    title: 'Testing & tooling',
    icon: LuWrench,
    items: [
      { label: 'Vitest', icon: SiVitest },
      { label: 'fast-check' },
      { label: 'Storybook', icon: SiStorybook },
      { label: 'Vite', icon: SiVite },
      { label: 'ESLint', icon: SiEslint },
      { label: 'Git', icon: SiGit },
      { label: 'GitHub Actions', icon: SiGithubactions },
      { label: 'Vercel', icon: SiVercel },
      { label: 'Kiro' },
    ],
  },
];
