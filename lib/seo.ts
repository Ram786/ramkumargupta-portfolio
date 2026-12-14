import type { Metadata } from 'next';
import { SITE, type ArticleRecord } from '@/content/portfolio';

export function buildAbsoluteUrl(path: string): string {
  if (path === '/') {
    return `${SITE.origin}/`;
  }
  return `${SITE.origin}${path.startsWith('/') ? path : `/${path}`}`;
}

export function buildHomeMetadata(): Metadata {
  const canonical = buildAbsoluteUrl('/');
  const imageUrl = buildAbsoluteUrl(SITE.seo.socialImage);

  return {
    title: SITE.seo.title,
    description: SITE.seo.description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      title: SITE.seo.title,
      description: SITE.seo.description,
      url: canonical,
      locale: 'en_US',
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: SITE.seo.socialAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE.seo.title,
      description: SITE.seo.description,
      images: [
        {
          url: imageUrl,
          alt: SITE.seo.socialAlt,
        },
      ],
    },
  };
}

export function buildArticleMetadata(article: ArticleRecord): Metadata {
  const canonical = buildAbsoluteUrl(article.seo.path);
  const imageUrl = buildAbsoluteUrl(article.seo.socialImage);

  return {
    title: article.seo.title,
    description: article.seo.description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'article',
      siteName: SITE.name,
      title: article.seo.title,
      description: article.seo.description,
      url: canonical,
      locale: 'en_US',
      authors: [SITE.name],
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: article.seo.socialAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seo.title,
      description: article.seo.description,
      images: [
        {
          url: imageUrl,
          alt: article.seo.socialAlt,
        },
      ],
    },
  };
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE.origin}/#website`,
        url: `${SITE.origin}/`,
        name: SITE.name,
        description: SITE.seo.description,
        inLanguage: 'en',
        publisher: {
          '@id': `${SITE.origin}/#person`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE.origin}/#profilepage`,
        url: `${SITE.origin}/`,
        mainEntity: {
          '@type': 'Person',
          '@id': `${SITE.origin}/#person`,
          name: SITE.name,
          url: `${SITE.origin}/`,
          jobTitle: 'Lead Engineer',
          sameAs: [SITE.linkedinUrl, SITE.githubUrl],
        },
      },
    ],
  };
}

export function buildArticleJsonLd(article: ArticleRecord) {
  const canonical = buildAbsoluteUrl(article.seo.path);
  const imageUrl = buildAbsoluteUrl(article.seo.socialImage);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.seo.headline,
    description: article.seo.description,
    mainEntityOfPage: canonical,
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      '@id': `${SITE.origin}/#person`,
      name: SITE.name,
      url: `${SITE.origin}/`,
      sameAs: [SITE.linkedinUrl, SITE.githubUrl],
    },
    image: imageUrl,
  };
}
