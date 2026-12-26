/** Experience and education, taken from the resume PDF in /public. */
export interface ExperienceEntry {
  role: string;
  company: string;
  kind: string;
  start: { label: string; iso: string };
  end: { label: string; iso: string };
  points: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Freelance Frontend Developer',
    company: 'Studio Vi',
    kind: 'Project',
    start: { label: 'Sep 2024', iso: '2024-09' },
    end: { label: 'Jan 2025', iso: '2025-01' },
    points: [
      'Built animation-rich conversational interfaces for an AI-powered virtual agent deployed across kiosk and web environments, turning detailed UI specifications into production-ready HTML and CSS.',
      'Developed a JSON-based configuration system that lets non-technical users change chatbot behaviour through contextual rules.',
      'Designed explicit interaction states for user presence, proximity and inactivity using browser APIs including Camera and Web Speech.',
    ],
  },
];

export const education = {
  title: 'Front-End Developer Professional Certificate',
  issuer: 'Meta · Coursera',
};

export const languages = ['Spanish', 'Catalan', 'English'];
