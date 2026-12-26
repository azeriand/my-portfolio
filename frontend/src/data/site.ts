/**
 * Single source of truth for identity, contact details and navigation.
 * Values come from the existing site and the resume PDF in /public.
 */
export const site = {
  name: 'Andrea Romera',
  role: 'Full-stack Developer',
  location: 'Spain · Open to opportunities across Europe',
  email: 'a.romeracosta@gmail.com',
  resume: '/resume_andrea_romera_costa.pdf',
  github: 'https://github.com/azeriand',
  linkedin: 'https://www.linkedin.com/in/a-romera-costa/',
  storybook: 'https://library.andrearc.com/',
  libraryRepo: 'https://github.com/azeriand/azeriand-library',
  npm: 'https://www.npmjs.com/package/azeriand-library',
} as const;

export const mailto = `mailto:${site.email}`;

/** Internal destinations shown in the primary navigation. */
export const navItems = [
  { label: 'Projects', href: '/projects' },
  { label: 'Articles', href: '/articles' },
  { label: 'Library', href: '/library' },
] as const;
