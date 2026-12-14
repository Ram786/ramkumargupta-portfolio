import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { EventOrderFigure } from '@/components/EventOrderFigure';
import { getArticleBySlug } from '@/content/portfolio';
import { buildArticleMetadata } from '@/lib/seo';

const article = getArticleBySlug('lab', 'event-order');

export const metadata = article ? buildArticleMetadata(article) : {};

export default function EventOrderPage() {
  if (!article) {
    notFound();
  }
  return (
    <ArticleView
      article={article}
      leadVisual={<EventOrderFigure showBenchmarkLink={false} />}
    />
  );
}
