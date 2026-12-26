import type { ReactNode } from 'react';
import { FaEnvelope, FaFilePdf, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { mailto, site } from '../../data/site';
import LinkButton from './linkButton';

/**
 * The one list of ways to reach me (email, LinkedIn, GitHub, resume), rendered
 * by the sidebar and the mobile drawer. Add or change a link here only.
 */
const links: { key: string; label: string; href: string; icon: ReactNode }[] = [
  { key: 'email', label: 'Email', href: mailto, icon: <FaEnvelope /> },
  { key: 'linkedin', label: 'LinkedIn', href: site.linkedin, icon: <FaLinkedinIn /> },
  { key: 'github', label: 'GitHub', href: site.github, icon: <FaGithub /> },
  { key: 'resume', label: 'Resume (PDF)', href: site.resume, icon: <FaFilePdf /> },
];

export default function ContactLinks() {
  return (
    <ul className="flex flex-col gap-y-1">
      {links.map(({ key, label, href, icon }) => (
        <li key={key}>
          <LinkButton href={href} label={label} icon={icon} appearance="ghost" color="red" intensity={600} className="w-full justify-start" />
        </li>
      ))}
    </ul>
  );
}
