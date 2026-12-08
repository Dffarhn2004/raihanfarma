import { ArticleCard } from "@/components/artikel/article-card";
import { Icon } from "@/components/ui/icon";
import type { ArticleSummary } from "@/lib/article-types";

type ArticlesTeaserProps = {
  articles: ArticleSummary[];
};

export function ArticlesTeaser({ articles }: ArticlesTeaserProps) {
  if (articles.length === 0) return null;

  return (
    <section className="section articles-teaser-section" id="artikel">
      <div className="container">
        <div className="articles-heading editorial-articles-heading">
          <p className="eyebrow">06 / EDUKASI KESEHATAN</p>
          <div>
            <h2>
              Belajar hidup sehat,
              <br />
              <em>pelan-pelan.</em>
            </h2>
            <p>
              Catatan kesehatan yang bersumber jelas dan mudah diterapkan untuk keluarga di Tanjung dan Tabalong.
            </p>
          </div>
        </div>

        <div className="article-grid teaser-grid">
          {articles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} index={index} />
          ))}
        </div>

        <a className="text-link articles-teaser-link" href="/artikel">
          Lihat semua artikel <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
