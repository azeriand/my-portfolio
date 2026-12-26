import { education, experience, languages } from '../../data/experience';
import SectionCard from './sectionCard';

/**
 * Compact editorial timeline: dates in a narrow left column, role + company
 * and responsibilities on the right. Education and languages sit underneath
 * as a quiet meta row. Content comes from data/experience.ts (resume).
 */
export default function ExperienceSection() {
  return (
    <SectionCard id="experience" title="Experience" color="orange">
      <ol className="flex flex-col gap-y-6">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start.iso}`} className="grid grid-cols-1 md:grid-cols-[9rem_1fr] gap-x-6 gap-y-1">
            <p className="text-sm font-semibold text-muted md:pt-1 tabular-nums">
              <time dateTime={job.start.iso}>{job.start.label}</time>
              {' – '}
              <time dateTime={job.end.iso}>{job.end.label}</time>
            </p>
            <div className="flex flex-col gap-y-2 min-w-0 md:border-l-2 md:border-black/15 md:pl-6">
              <h3 className="text-lg font-bold text-strong">
                {job.role} <span className="font-semibold text-muted">· {job.company}</span>
                <span className="ml-2 align-middle rounded-md border border-black/15 bg-white/60 px-2 py-0.5 text-xs font-medium text-strong">
                  {job.kind}
                </span>
              </h3>
              <ul className="list-disc pl-5 flex flex-col gap-y-1.5 text-strong marker:text-[var(--text-orange)]">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-black/15 pt-4 text-sm">
        <div>
          <dt className="font-bold text-muted">Education</dt>
          <dd className="text-strong">
            {education.title} <span className="text-muted">· {education.issuer}</span>
          </dd>
        </div>
        <div>
          <dt className="font-bold text-muted">Languages</dt>
          <dd className="text-strong">{languages.join(' · ')}</dd>
        </div>
      </dl>
    </SectionCard>
  );
}
