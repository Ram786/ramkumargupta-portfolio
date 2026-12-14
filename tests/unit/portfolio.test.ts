import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_ARTICLES,
  CAREER_HISTORY,
  EVENT_SEQUENCE_STEPS,
  FIELD_NOTES,
  PUBLISHED_PATHS,
  RESOLVE_AI_RESULTS,
  SITE,
} from '@/content/portfolio';
import {
  buildArticleJsonLd,
  buildArticleMetadata,
  buildHomeJsonLd,
  buildHomeMetadata,
} from '@/lib/seo';

const ROOT = path.resolve(__dirname, '..', '..');

function readPngDimensions(filePath: string): { width: number; height: number } {
  const buf = fs.readFileSync(filePath);
  const sig = buf.subarray(0, 8).toString('hex');
  expect(sig).toBe('89504e470d0a1a0a');
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

function collectSourceFiles(dirs: string[]): string[] {
  const files: string[] = [];
  for (const dir of dirs) {
    const abs = path.join(ROOT, dir);
    if (!fs.existsSync(abs)) continue;
    const walk = (current: string) => {
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const full = path.join(current, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (/\.(ts|tsx|css|md|txt|json)$/.test(entry.name)) {
          files.push(full);
        }
      }
    };
    walk(abs);
  }
  return files;
}

describe('Portfolio content integrity and confidentiality gates', () => {
  it('publishes only approved routes with unique titles, descriptions, and canonical URLs', () => {
    const homeMeta = buildHomeMetadata();
    const titles = new Set<string>([String(homeMeta.title)]);
    const descriptions = new Set<string>([String(homeMeta.description)]);
    const canonicals = new Set<string>([String(homeMeta.alternates?.canonical)]);

    expect(homeMeta.alternates?.canonical).toBe('https://www.ramkg.dev/');

    for (const article of ALL_ARTICLES) {
      const meta = buildArticleMetadata(article);
      titles.add(String(meta.title));
      descriptions.add(String(meta.description));
      canonicals.add(String(meta.alternates?.canonical));
      expect(String(meta.alternates?.canonical)).toBe(
        `https://www.ramkg.dev${article.seo.path}`,
      );
      expect(String(meta.alternates?.canonical).endsWith('/')).toBe(false);
    }

    expect(titles.size).toBe(PUBLISHED_PATHS.length);
    expect(descriptions.size).toBe(PUBLISHED_PATHS.length);
    expect(canonicals.size).toBe(PUBLISHED_PATHS.length);
  });

  it('has valid decoded 1200x630 PNG social previews under 500 KB for all published routes', () => {
    const images = [
      SITE.seo.socialImage,
      ...ALL_ARTICLES.map((a) => a.seo.socialImage),
    ];

    expect(SITE.seo.socialImage).toBe('/og-image.png');

    for (const rel of images) {
      const filePath = path.join(ROOT, 'public', rel.replace(/^\//, ''));
      expect(fs.existsSync(filePath)).toBe(true);
      const stat = fs.statSync(filePath);
      expect(stat.size).toBeGreaterThan(1024);
      expect(stat.size).toBeLessThan(500 * 1024);
      const dims = readPngDimensions(filePath);
      expect(dims).toEqual({ width: 1200, height: 630 });
    }

    const homeMeta = buildHomeMetadata();
    const ogImages = Array.isArray(homeMeta.openGraph?.images)
      ? homeMeta.openGraph.images
      : [];
    expect(ogImages).toHaveLength(1);
    expect(ogImages[0]).toMatchObject({
      url: 'https://www.ramkg.dev/og-image.png',
      secureUrl: 'https://www.ramkg.dev/og-image.png',
      width: 1200,
      height: 630,
      type: 'image/png',
    });
  });

  it('contains zero outdated resume files, placeholders, solicitation, or withheld claims in public source', () => {
    expect(
      fs.existsSync(path.join(ROOT, 'public', 'Ramkumar_Gupta_Resume.pdf')),
    ).toBe(false);
    expect(fs.existsSync(path.join(ROOT, 'public', 'robots.txt'))).toBe(false);
    expect(SITE.approvedResumeUrl).toBeNull();

    const forbidden = [
      'your-domain.com',
      'builtbyram.dev',
      'Hire Me',
      'Available for work',
      'Book a call',
      'Available for consulting',
      'open to Lead/Principal roles and consulting',
      '9930769851',
      '₹0.02',
      '500+ Enterprise',
      '2TB+',
      '$300K',
      '84,000+',
      '1B+ annual',
      '33.4%',
      'SingleStore',
      'key-collision',
      'OpenTelemetry',
      'Backstage',
    ];

    const files = collectSourceFiles(['app', 'components', 'content', 'lib']);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const term of forbidden) {
        expect(
          content.toLowerCase().includes(term.toLowerCase()),
          `Forbidden term "${term}" found in ${path.relative(ROOT, file)}`,
        ).toBe(false);
      }
    }
  });

  it('preserves mathematically valid synthetic event-order state transitions', () => {
    expect(EVENT_SEQUENCE_STEPS).toHaveLength(4);
    expect(EVENT_SEQUENCE_STEPS[0]).toMatchObject({
      totalPicked: 0,
      latestTemp: '—',
    });
    expect(EVENT_SEQUENCE_STEPS[1]).toMatchObject({
      totalPicked: 2,
      latestTemp: '4 °C',
      lastSeq: '42',
    });
    // Retry must not double-count
    expect(EVENT_SEQUENCE_STEPS[2]).toMatchObject({
      totalPicked: 2,
      latestTemp: '4 °C',
      lastSeq: '42',
    });
    // Late unique event adds +1 carton without regressing temperature
    expect(EVENT_SEQUENCE_STEPS[3]).toMatchObject({
      totalPicked: 3,
      latestTemp: '4 °C',
      lastSeq: '42',
    });
  });

  it('matches saved ResolveAI ablation metrics and career progression', () => {
    expect(RESOLVE_AI_RESULTS).toEqual([
      { setup: 'Vectors', recallAt5: '0.9524', ndcgAt5: '0.8813', meanTime: '173 ms' },
      { setup: 'Hybrid', recallAt5: '1.0000', ndcgAt5: '0.9600', meanTime: '173 ms' },
      { setup: 'Full pipeline', recallAt5: '1.0000', ndcgAt5: '0.9739', meanTime: '824 ms' },
    ]);

    const quantiphi = CAREER_HISTORY.find((c) => c.company === 'Quantiphi');
    expect(quantiphi?.role).toBe(
      'Full Stack Developer to Associate Technical Architect',
    );
    expect(CAREER_HISTORY.map((c) => c.company)).toEqual([
      'Chargebee',
      '7-Eleven',
      'Quantiphi',
      'Servify',
      'Accion Labs',
    ]);

    for (const note of FIELD_NOTES) {
      expect(PUBLISHED_PATHS).toContain(note.href);
    }
  });

  it('produces valid JSON-LD structured data for home and all articles', () => {
    const home = buildHomeJsonLd();
    expect(home['@graph']).toHaveLength(2);
    expect(home['@graph'][1]['@type']).toBe('ProfilePage');

    for (const article of ALL_ARTICLES) {
      const ld = buildArticleJsonLd(article);
      expect(ld['@type']).toBe('Article');
      expect(ld.mainEntityOfPage).toBe(
        `https://www.ramkg.dev${article.seo.path}`,
      );
    }
  });
});
