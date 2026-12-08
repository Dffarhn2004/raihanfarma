import { HomePage } from "@/components/home/home-page";
import { getLatestArticles } from "@/lib/articles";

export default function Home() {
  const latestArticles = getLatestArticles(3).map(
    ({ slug, title, metaDescription, category, keywords, cover, coverAlt, publishedAt }) => ({
      slug,
      title,
      metaDescription,
      category,
      keywords,
      cover,
      coverAlt,
      publishedAt
    })
  );

  return <HomePage latestArticles={latestArticles} />;
}
