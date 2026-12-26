/**
 * Projects. Titles, summaries, links and previews are the ones already on the
 * site. Years, stacks and highlights come from the resume PDF (public/).
 * `role` is derived from the resume wording ("Built…", "Designed and published…").
 */
export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  preview: { src: string; alt: string; width: number; height: number };
  live?: { href: string; label: string };
  repo: string;
}

export const projects: Project[] = [
  {
    slug: 'golden-core',
    title: 'Golden·Core',
    year: '2026',
    role: 'Full-stack development',
    summary:
      'A premium event photography platform that makes it easy to share, discover, and relive memories in one private designed space.',
    highlights: [
      'Resilient media uploads straight to Vercel Blob, with progress, cancellation, retries and up to 3 concurrent uploads.',
      'Offline navigation through a custom Service Worker, and upload recovery across reloads with IndexedDB.',
      'JWT authentication with httpOnly cookies, backed by 118 Vitest tests including property-based testing.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Zustand', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    preview: { src: '/golden_core_preview.webp', alt: 'Golden·Core app preview', width: 1200, height: 716 },
    live: { href: 'https://golden-core.andrearc.com/demo', label: 'Live demo' },
    repo: 'https://github.com/azeriand/golden-core',
  },
  {
    slug: 'azeriand-library',
    title: 'Azeriand Library',
    year: '2025',
    role: 'Design & development',
    summary: 'A library of reusable, customizable UI components for consistent application interfaces.',
    highlights: [
      'Polymorphic Card primitive built with TypeScript generics, plus Context-based light/dark theming.',
      'Published as an npm package with ESM/UMD builds and TypeScript declarations.',
      'Storybook documentation deployed automatically through GitHub Actions.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Storybook'],
    preview: { src: '/azeriand_library_preview.webp', alt: 'Azeriand Library Storybook preview', width: 1200, height: 675 },
    live: { href: 'https://library.andrearc.com/', label: 'Storybook' },
    repo: 'https://github.com/azeriand/azeriand-library',
  },
  {
    slug: 'fitness-app',
    title: 'Fitness App',
    year: '2024',
    role: 'Frontend development',
    summary: 'A fitness platform that helps users track workouts and progress in a simple, intuitive way.',
    highlights: [
      'React SPA with 7 routed views and an in-house component library.',
      'Context API and persistent localStorage state simulate the backend for demos.',
      'Reusable native HTML5 drag-and-drop hook for immutable item reordering.',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'MUI'],
    preview: { src: '/fitness_app_preview.webp', alt: 'Fitness App preview', width: 1200, height: 678 },
    live: { href: 'https://fitness.andrearc.com/', label: 'Live site' },
    repo: 'https://github.com/azeriand/fitness-app',
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    year: '2025',
    role: 'Design & development',
    summary: 'My own web development portfolio where I showcase my projects, technical skills, and experience.',
    highlights: [
      'Statically generated with Next.js App Router and Strapi, using generateStaticParams for pre-rendered content.',
      'Build-time image pipeline and automated deployment to GitHub Pages through GitHub Actions.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Strapi', 'Tailwind CSS'],
    preview: { src: '/portfolio_preview.webp', alt: 'Portfolio preview', width: 1200, height: 701 },
    repo: 'https://github.com/azeriand/my-portfolio',
  },
];

export const featuredProject = projects[0];
