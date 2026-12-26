'use client';
import { Card } from 'azeriand-library';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import type { Project } from '../../data/projects';
import LinkButton from './linkButton';
import Tag from './tag';

interface ProjectCardProps {
  project: Project;
  /** Heading level for the title: h2 on /projects, h3 inside a home section. */
  headingLevel?: 2 | 3;
  /** Compact hides the highlights list (used for the featured slot on the home page). */
  compact?: boolean;
  /** Drop the card surface when already inside a section card. */
  embedded?: boolean;
}

/**
 * One project entry: preview, title, year · role, summary, highlights, stack
 * tags and clearly labelled links. Used on /projects and on the home page.
 */
export default function ProjectCard({ project, headingLevel = 2, compact = false, embedded = false }: ProjectCardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  const { preview, live, repo } = project;
  const titleId = `project-${project.slug}`;

  return (
    <Card
      as="article"
      aria-labelledby={titleId}
      appearance={embedded ? 'ghost' : 'mate'}
      noPadding={embedded}
      color="blue"
      intensity={500}
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-x-8 items-center rounded-xl"
    >
      {/* width/height attributes reserve the aspect ratio, so there is no layout shift while the image loads. */}
      <img
        src={preview.src}
        alt={preview.alt}
        width={preview.width}
        height={preview.height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto lg:col-span-7 rounded-lg"
      />
      <div className="flex flex-col gap-y-3 lg:col-span-5 min-w-0 justify-center">
        <div className="flex flex-col gap-y-1">
          <Heading id={titleId} className="text-2xl font-bold" style={{ color: 'var(--text-blue)' }}>
            {project.title}
          </Heading>
          <p className="text-sm font-semibold text-muted">
            <time dateTime={project.year}>{project.year}</time> · {project.role}
          </p>
        </div>
        <p className="text-strong">{project.summary}</p>
        {!compact && (
          <ul className="list-disc pl-5 flex flex-col gap-y-1.5 text-sm text-strong marker:text-[var(--text-blue)]">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 pt-1">
          {live && (
            <LinkButton
              href={live.href}
              label={live.label}
              context={project.title}
              icon={<FaArrowUpRightFromSquare />}
              color="blue"
              intensity={800}
              textColor="var(--on-accent)"
            />
          )}
          <LinkButton href={repo} label="Source code" context={project.title} icon={<FaGithub />} appearance="ghost" color="blue" intensity={800} textColor="var(--text-blue)" />
        </div>
      </div>
    </Card>
  );
}
