import type { Metadata } from "next";
import { getArticles } from "../lib/articles";
import Homepage from "./components/homepage";

export const metadata: Metadata = {
  title: "Andrea Romera — Frontend Developer",
  description:
    "Frontend developer who designs and maintains her own component library. See my featured work, experience, design system and articles.",
};

const MAX_ARTICLES_SHOWN = 3;

export default async function Home() {
  // getArticles() is sorted newest first; take the latest few.
  const articles = (await getArticles()).slice(0, MAX_ARTICLES_SHOWN);
  return <Homepage articles={articles} />;
}
