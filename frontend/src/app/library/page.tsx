import type { Metadata } from "next";
import LibraryShowcase from "./libraryShowcase";

export const metadata: Metadata = {
  title: "Design Library",
  description:
    "Azeriand Library: the reusable React component library behind this portfolio, with live previews, variants, interaction states and design tokens.",
};

export default function LibraryPage() {
  return <LibraryShowcase />;
}
