import Link from 'next/link';
import { CartonMark } from '@/components/CartonMark';
import { ThemeToggle } from '@/components/ThemeToggle';
import { NAV_ITEMS, SITE } from '@/content/portfolio';

export function SiteHeader() {
  return (
    <header id="top">
      <div className="wrap header-bar">
        <Link className="brand" href="/">
          <CartonMark />
          <span>{SITE.name}</span>
        </Link>
        <nav aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
