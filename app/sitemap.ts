import type { MetadataRoute } from 'next';
import { PUBLISHED_PATHS } from '@/content/portfolio';
import { buildAbsoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLISHED_PATHS.map((path) => ({
    url: buildAbsoluteUrl(path),
  }));
}
