import { ArticleCard } from "@/components/artikel/article-card";
import { Icon } from "@/components/ui/icon";
import type { ArticleSummary } from "@/lib/article-types";

type ArticlesTeaserProps = {
  articles: ArticleSummary[];
};

export function ArticlesTeaser({ articles }: ArticlesTeaserProps) {
  if (articles.length === 0) return null;

  return (
    <section className="hp-section hp-section-tint" id="artikel">
      <div className="container">
        <div className="hp-heading">
          <h2>Artikel kesehatan</h2>
          <a className="hp-link" href="/artikel">
            Semua artikel <Icon name="arrow" />
          </a>
        </div>

        <div className="article-grid teaser-grid">
          {articles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
