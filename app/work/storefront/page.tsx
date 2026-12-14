import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { getArticleBySlug } from '@/content/portfolio';
import { buildArticleMetadata } from '@/lib/seo';

const article = getArticleBySlug('work', 'storefront');

export const metadata = article ? buildArticleMetadata(article) : {};

export default function StorefrontPage() {
  if (!article) {
    notFound();
  }
  return <ArticleView article={article} />;
}
