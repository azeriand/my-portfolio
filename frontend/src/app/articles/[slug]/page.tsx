import type { Metadata } from "next";
import { ArticleClient } from './article-client';
import { getArticleBySlug, getArticles } from "../../../lib/articles";

export async function generateStaticParams() {
  try {
    const articles = await getArticles();
    return articles.map((article) => ({ slug: article.slug }));
  } catch (error) {
    console.error('Failed to generate static params:', error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: "Article" }
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      images: [{ url: article.cover }],
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [article, all] = await Promise.all([getArticleBySlug(slug), getArticles()])
  const related = all.filter((a) => a.slug !== slug).slice(0, 5)
  return <ArticleClient article={article} lastArticles={related} />
}
