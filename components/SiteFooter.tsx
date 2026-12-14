import { SITE } from '@/content/portfolio';

export function SiteFooter() {
  return (
    <div className="wrap">
      <footer className="foot">
        <div className="foot-meta">
          <span>
            {SITE.name} · {SITE.location}
          </span>
          <span>
            Personal engineering notes · Independent experiments are my own.
          </span>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
