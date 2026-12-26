'use client';

import Link from 'next/link';
import { Card, Badge } from 'azeriand-library';
import type { ArticleSummary } from '../../lib/articles';
import { formatDate } from '../../lib/format';

interface ArticleCardProps {
  article: ArticleSummary;
  /** full: cover image on top (articles page). compact: text only (home, related). */
  variant?: 'full' | 'compact';
  headingLevel?: 2 | 3;
}

/**
 * Single article card used everywhere. The whole card is one link (stretched
 * from the title), so there is one tab stop per article. Date and reading time
 * are shown only when Strapi provides them.
 */
export default function ArticleCard({ article, variant = 'full', headingLevel = 2 }: ArticleCardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  const full = variant === 'full';
  const meta = [
    article.publishedAt ? { key: 'date', node: <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> } : null,
    article.readingMinutes ? { key: 'time', node: <span>{article.readingMinutes} min read</span> } : null,
  ].filter((m): m is { key: string; node: React.ReactElement } => m !== null);

  return (
    <Card
      as="article"
      noPadding
      appearance="mate"
      color="yellow"
      intensity={500}
      className="relative flex flex-col gap-y-3 p-4 rounded-lg min-w-0 h-full"
    >
      {full && (
        // Decorative: the title next to it already names the article.
        <img src={article.cover} alt="" loading="lazy" decoding="async" className="w-full aspect-[3/2] object-cover rounded-md" />
      )}
      <div className="flex flex-col gap-y-2 min-w-0 grow">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-h-6">
          {article.category?.name && (
            <Badge appearance="mate" size="sm" color="orange" intensity={800} label={article.category.name} style={{ color: 'var(--on-accent)' }} />
          )}
          {meta.length > 0 && (
            <p className="text-xs font-semibold text-muted flex items-center gap-x-1.5">
              {meta.map((m, i) => (
                <span key={m.key} className="flex items-center gap-x-1.5">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  {m.node}
                </span>
              ))}
            </p>
          )}
        </div>
        <Heading className="font-bold text-strong text-lg leading-snug">
          <Link href={`/articles/${article.slug}`} className="stretched-link">
            {article.title}
          </Link>
        </Heading>
        <p className="text-strong">{article.description}</p>
      </div>
    </Card>
  );
}
