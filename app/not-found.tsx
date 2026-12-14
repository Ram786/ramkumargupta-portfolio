import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page unavailable | Ramkumar Gupta',
  description: 'This page is unavailable.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="wrap">
      <main id="start" className="notfound" tabIndex={-1}>
        <div className="notfound-grid">
          <div className="notfound-inner">
            <div className="small">404 &nbsp; / &nbsp; Unavailable</div>
            <h1>This page is unavailable.</h1>
            <p>
              The address you opened does not match a published article or
              section on this site.
            </p>
            <div className="actions">
              <Link className="primary" href="/">
                Return to the portfolio
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
