import type { Metadata } from "next";
import { getArticles } from "../../lib/articles";
import ArticlesPage from "./components/articlesPage";

export const metadata: Metadata = {
  title: "Articles",
  description: "Articles and notes on frontend development and design systems.",
};

export default async function Articles() {
  const articles = await getArticles();
  return <ArticlesPage articles={articles} />;
}
