'use client';

import { Card, Badge } from 'azeriand-library';
import ReactMarkdown from "react-markdown";
import type { ArticleSummary } from '../../../lib/articles';
import { formatDate } from '../../../lib/format';
import ArticleCard from '../../components/articleCard';
import LinkButton from '../../components/linkButton';

function RichText({ content }: { content?: string }) {
  if (!content) return null;
  return (
    <div className="prose space-y-6">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}

interface ArticleClientProps {
  article?: ArticleSummary | null;
  lastArticles?: ArticleSummary[];
}

export function ArticleClient({ article, lastArticles }: ArticleClientProps) {
  if (!article) {
    return (
      <Card appearance="mate" color="red" intensity={500} className='justify-center'>
        <h1 className='font-bold text-4xl! text-strong'>Article Not Found</h1>
        <p className='text-lg mt-4 text-strong'>The article you are looking for does not exist.</p>
      </Card>
    );
  }

  return (
    <Card appearance="mate" color="orange" intensity={500} className='flex flex-col gap-y-6 rounded-xl'>
      <LinkButton href="/articles" label="All articles" appearance="ghost" color="orange" intensity={800} size="sm" textColor="var(--text-orange)" className="-ml-3" />
      {/* Decorative: the title below names the article. */}
      <img src={article.cover} alt="" className='w-full h-48 sm:h-80 object-cover rounded-lg'/>
      <div className='flex flex-col lg:flex-row! gap-8'>
        <article className='lg:basis-2/3 min-w-0 flex flex-col gap-y-3'>
          <header className='flex flex-col gap-y-3'>
            <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
              {article.category?.name && (
                <Badge appearance='mate' size='sm' color='orange' intensity={800} label={article.category.name} style={{ color: 'var(--on-accent)' }}/>
              )}
              <p className='text-sm font-semibold text-muted'>
                {article.publishedAt && <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>}
                {article.publishedAt && article.readingMinutes ? ' · ' : ''}
                {article.readingMinutes ? `${article.readingMinutes} min read` : ''}
              </p>
            </div>
            <h1 className='font-bold text-2xl! sm:text-4xl! leading-tight! break-words text-strong'>{article.title}</h1>
          </header>
          <div className='w-full min-w-0 flex flex-col text-strong'>
            <RichText content={article.content}/>
          </div>
        </article>
        <aside aria-labelledby='related-title' className='lg:basis-1/3 min-w-0 flex flex-col gap-y-4'>
          <h2 id='related-title' className='font-bold text-2xl text-strong'>Related Articles</h2>
          <ul className='flex flex-col gap-y-4'>
            {lastArticles?.map(related => (
              <li key={related.id}>
                <ArticleCard article={related} variant='compact' headingLevel={3}/>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Card>
  )
}
