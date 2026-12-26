import type { ArticleSummary } from '../../../lib/articles';
import ArticleCard from '../../components/articleCard';
import SectionCard from '../../components/sectionCard';

/** Uniform grid: 1 column on mobile, 2 on tablet, 3 on desktop. Every card has the same structure. */
export default function ArticlesPage({ articles }: { articles: ArticleSummary[] }) {
  return (
    <>
      <h1 className="sr-only">Articles</h1>
      <SectionCard id="articles" title="Articles" color="orange">
        {articles.length === 0 ? (
          <p className="text-strong">No articles published yet.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.map((article) => (
              <li key={article.id} className="min-w-0">
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </>
  );
}
