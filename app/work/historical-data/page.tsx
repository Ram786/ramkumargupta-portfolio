import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { getArticleBySlug } from '@/content/portfolio';
import { buildArticleMetadata } from '@/lib/seo';

const article = getArticleBySlug('work', 'historical-data');

export const metadata = article ? buildArticleMetadata(article) : {};

export default function HistoricalDataPage() {
  if (!article) {
    notFound();
  }
  return <ArticleView article={article} />;
}
