import { projects } from '../../data/projects';
import ProjectCard from '../components/projectCard';

export default function Projects() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">Projects</h1>
      <ul className="flex flex-col gap-4">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} headingLevel={2} />
          </li>
        ))}
      </ul>
    </div>
  );
}
