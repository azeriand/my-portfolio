import { featuredProject } from "../../data/projects";
import type { ArticleSummary } from "../../lib/articles";
import ArticleCard from "./articleCard";
import ExperienceSection from "./experienceSection";
import Hero from "./hero";
import LibraryPreview from "./libraryPreview";
import LinkButton from "./linkButton";
import ProjectCard from "./projectCard";
import SectionCard from "./sectionCard";
import TechStackSection from "./techStackSection";

interface HomePageProps {
  articles: ArticleSummary[];
}

/** Home: hero → featured project → library + articles → experience → tech stack. Contact lives in the sidebar (md+) and the mobile drawer. */
export default function HomePage({ articles }: HomePageProps) {
  return (
    <div className="flex flex-col gap-4">
      <Hero />

      <SectionCard
        id="featured-project"
        title="Featured Project"
        color="blue"
        action={<LinkButton href="/projects" label="View all projects" color="blue" intensity={800} textColor="var(--on-accent)" size="sm" />}
      >
        <ProjectCard project={featuredProject} headingLevel={3} compact embedded />
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LibraryPreview />
        <SectionCard
          id="latest-articles"
          title="Latest Articles"
          color="orange"
          action={<LinkButton href="/articles" label="View all" color="orange" intensity={800} textColor="var(--on-accent)" size="sm" />}
        >
          {articles.length === 0 ? (
            <p className="text-strong">No articles published yet.</p>
          ) : (
            <ul className="flex flex-col gap-y-3">
              {articles.map((article) => (
                <li key={article.id}>
                  <ArticleCard article={article} variant="compact" headingLevel={3} />
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      <ExperienceSection />
      <TechStackSection />
    </div>
  );
}
