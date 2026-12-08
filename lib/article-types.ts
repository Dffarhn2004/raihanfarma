export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  keywords: string[];
  cover?: string;
  coverAlt?: string;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  author: string;
  content: string;
};

export type ArticleSummary = Pick<
  Article,
  "slug" | "title" | "metaDescription" | "category" | "keywords" | "cover" | "coverAlt" | "readingMinutes" | "publishedAt"
>;
