import { techGroups } from '../../data/techStack';
import SectionCard from './sectionCard';
import Tag from './tag';

/** Technologies grouped by purpose. Plain lists with visible labels; no ratings. */
export default function TechStackSection() {
  return (
    <SectionCard id="tech-stack" title="Tech stack" color="purple">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-6">
        {techGroups.map((group) => {
          const GroupIcon = group.icon;
          const headingId = `tech-${group.title.toLowerCase().replace(/\W+/g, '-')}`;
          return (
            <section key={group.title} aria-labelledby={headingId} className="flex flex-col gap-y-2 min-w-0">
              <h3 id={headingId} className="flex items-center gap-x-2 font-bold text-strong">
                <GroupIcon aria-hidden="true" className="shrink-0 text-[var(--text-purple)]" />
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map(({ label, icon: Icon }) => (
                  <Tag key={label} label={label} icon={Icon} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </SectionCard>
  );
}
