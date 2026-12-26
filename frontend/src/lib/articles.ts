import client from '../../strapi';

/**
 * Article data access shared by the home page, the articles list and the
 * article page. Strapi is only reachable at build time (static export).
 */
export interface ArticleSummary {
  id: string;
  title: string;
  description: string;
  slug: string;
  category?: { name: string };
  /** Resolved image URL (static upload in production, Strapi URL in development). */
  cover: string;
  /** ISO date from Strapi `publishedAt`. */
  publishedAt?: string;
  /** Estimated from the body that is actually rendered. */
  readingMinutes?: number;
  content?: string;
}

interface StrapiArticle {
  id: string | number;
  title: string;
  description: string;
  slug: string;
  publishedAt?: string;
  category?: { name?: string };
  cover?: { url?: string };
  blocks?: { __component?: string; body?: string }[];
}

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const WORDS_PER_MINUTE = 200;

function resolveCover(url?: string): string {
  if (!url) return '/default-image.png';
  // Static uploads are downloaded at build time for production.
  return process.env.NODE_ENV === 'production'
    ? `/uploads/${url.split('/').pop()}`
    : `${STRAPI_URL}${url}`;
}

function readingMinutes(body?: string): number | undefined {
  if (!body) return undefined;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function toSummary(doc: StrapiArticle): ArticleSummary {
  const content = doc.blocks?.[0]?.body;
  return {
    id: String(doc.id),
    title: doc.title,
    description: doc.description,
    slug: doc.slug,
    category: doc.category?.name ? { name: doc.category.name } : undefined,
    cover: resolveCover(doc.cover?.url),
    publishedAt: doc.publishedAt,
    readingMinutes: readingMinutes(content),
    content,
  };
}

/** All published articles, newest first. */
export async function getArticles(): Promise<ArticleSummary[]> {
  const result = await client.collection('articles').find({
    populate: '*',
    sort: ['publishedAt:desc'],
  });
  return (result.data as unknown as StrapiArticle[]).map(toSummary);
}

export async function getArticleBySlug(slug: string): Promise<ArticleSummary | null> {
  const articles = await getArticles();
  return articles.find((a) => a.slug === slug) ?? null;
}
