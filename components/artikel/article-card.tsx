import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { formatArticleDate } from "@/lib/article-format";
import type { ArticleSummary } from "@/lib/article-types";

type ArticleCardProps = {
  article: ArticleSummary;
  index?: number;
};

type CoverTheme = "wellness" | "medicine" | "food" | "family" | "prevention";

function getCoverTheme(article: ArticleSummary): CoverTheme {
  const text = `${article.category} ${article.title} ${article.keywords.join(" ")}`.toLowerCase();
  if (/obat|apotek|antibiotik|swamedikasi|resep/.test(text)) return "medicine";
  if (/gizi|makan|garam|gula|hidrasi|berat badan|nutrisi/.test(text)) return "food";
  if (/anak|keluarga|stunting|imunisasi/.test(text)) return "family";
  if (/pencegahan|diabetes|hipertensi|dbd|tbc|skrining/.test(text)) return "prevention";
  return "wellness";
}

function ArticleArtwork({ article }: { article: ArticleSummary }) {
  const theme = getCoverTheme(article);

  return (
    <div className={`article-cover-art article-cover-art--${theme}`} aria-hidden="true">
      <span className="article-art-label">RAIHAN FARMA · CATATAN SEHAT</span>
      <svg viewBox="0 0 640 400" fill="none">
        <circle className="article-art-sun" cx="480" cy="111" r="58" />
        <path className="article-art-orbit" d="M83 278c64-113 146-164 248-154 77 8 111 54 174 45 38-5 63-29 92-61" />
        <path className="article-art-line" d="M52 333h536" />
        {theme === "medicine" ? (
          <g className="article-art-motif" transform="translate(310 206) rotate(-34)">
            <rect x="-49" y="-76" width="98" height="152" rx="49" />
            <path d="M-49 0h98" />
            <path d="M0-76v76" />
          </g>
        ) : null}
        {theme === "food" ? (
          <g className="article-art-motif">
            <circle cx="320" cy="212" r="92" />
            <circle cx="320" cy="212" r="68" />
            <path d="M320 144v68l52 44" />
            <path d="M320 212h-68" />
          </g>
        ) : null}
        {theme === "family" ? (
          <g className="article-art-motif">
            <circle cx="260" cy="183" r="29" />
            <circle cx="355" cy="162" r="37" />
            <circle cx="441" cy="187" r="27" />
            <path d="M204 273c5-39 26-61 56-61 29 0 49 21 55 61" />
            <path d="M290 282c7-51 29-77 65-77 38 0 61 27 68 77" />
            <path d="M407 273c5-39 18-60 39-60 22 0 37 21 42 60" />
          </g>
        ) : null}
        {theme === "prevention" ? (
          <g className="article-art-motif">
            <path d="M320 116 404 148v65c0 58-35 95-84 122-49-27-84-64-84-122v-65l84-32Z" />
            <path d="m279 214 28 28 55-60" />
          </g>
        ) : null}
        {theme === "wellness" ? (
          <g className="article-art-motif">
            <circle cx="320" cy="147" r="30" />
            <path d="M320 179v88m0-56c-29 2-52-12-65-39m65 39c29 2 52-12 65-39m-65 95c-33 0-59 18-72 48m72-48c33 0 59 18 72 48" />
            <path d="M245 176c-25-3-39-19-44-42 24-1 42 11 50 34m194 8c25-3 39-19 44-42-24-1-42 11-50 34" />
          </g>
        ) : null}
      </svg>
      <span className="article-art-category">{article.category}</span>
    </div>
  );
}

export function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  return (
    <Link href={`/artikel/${article.slug}`} className="article-card editorial-article-card">
      <div className="article-media">
        {article.cover ? (
          <Image
            src={article.cover}
            alt={article.coverAlt ?? `Ilustrasi artikel: ${article.title}`}
            fill
            sizes="(max-width: 680px) 90vw, (max-width: 1000px) 45vw, 30vw"
            loading="lazy"
          />
        ) : (
          <ArticleArtwork article={article} />
        )}
        <span className="article-no">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="article-body">
        <p className="article-card-meta">
          <span>{article.category}</span>
          <span className="article-card-reading-time">
            {article.publishedAt ? <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)} · </time> : null}
            {article.readingMinutes} mnt baca
          </span>
        </p>
        <h3>{article.title}</h3>
        <p className="article-desc">{article.metaDescription}</p>
        <div className="article-foot">
          {article.keywords.length > 0 ? (
            <ul className="article-tags" aria-label="Topik artikel">
              {article.keywords.slice(0, 2).map((keyword) => (
                <li key={keyword}>{keyword}</li>
              ))}
            </ul>
          ) : <span />}
          <span className="article-read">
            Baca <Icon name="arrow" />
          </span>
        </div>
      </div>
    </Link>
  );
}
