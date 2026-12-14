import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { ResolveAiDiagram } from '@/components/ResolveAiDiagram';
import { RESOLVE_AI_RESULTS, getArticleBySlug } from '@/content/portfolio';
import { buildArticleMetadata } from '@/lib/seo';

const article = getArticleBySlug('lab', 'resolve-ai');

export const metadata = article ? buildArticleMetadata(article) : {};

export default function ResolveAiPage() {
  if (!article) {
    notFound();
  }

  const resultsTable = (
    <>
      <div className="table-wrap">
        <table aria-label="Saved ResolveAI ablation results">
          <thead>
            <tr>
              <th scope="col">Setup</th>
              <th scope="col">Recall@5</th>
              <th scope="col">NDCG@5</th>
              <th scope="col">Mean time</th>
            </tr>
          </thead>
          <tbody>
            {RESOLVE_AI_RESULTS.map((row) => (
              <tr key={row.setup}>
                <td>{row.setup}</td>
                <td>{row.recallAt5}</td>
                <td>{row.ndcgAt5}</td>
                <td>{row.meanTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tablecap">
        Repository report, 13 December 2026. Recall@5 and NDCG@5 cover 21 scored
        cases with a parent-document fallback. Mean time covers all 25 cases
        (including 4 abstention cases) and is rounded to whole milliseconds.
      </p>
    </>
  );

  return (
    <ArticleView
      article={article}
      leadVisual={resultsTable}
      closingVisual={<ResolveAiDiagram />}
    />
  );
}
