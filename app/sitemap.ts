import type { MetadataRoute } from 'next'
import { getLocalePath, routing } from '@/i18n/routing'
import { siteUrl } from '@/lib/site'
import { cleaningBasePath, cleaningServices } from '@/data/cleaningServices'
import { conditioningBasePath, conditioningServices } from '@/data/waterConditioningServices'
import { cleaningProductsPath } from '@/views/CleaningProductsPage'
import { blogDrafts } from '@/data/blogDrafts'
import { productPages, productPagePath } from '@/data/productPages'
import { picklingPath } from '@/data/pickling'

const paths = ['/blog', ...blogDrafts.map(post => '/blog/' + post.slug), '', '/urunlerimiz', '/hizmetlerimiz', '/hakkimizda', '/projelerimiz', '/iletisim', cleaningBasePath, cleaningProductsPath, ...cleaningServices.map(service => `${cleaningBasePath}/${service.slug}`), ...conditioningServices.map(service => `${conditioningBasePath}/${service.slug}`)]

function buildLanguageAlternates(path: string): Record<string, string> {
  const alternates: Record<string, string> = {}

  for (const locale of routing.locales) {
    alternates[locale] = `${siteUrl}${getLocalePath(locale, path)}`
  }

  alternates['x-default'] = `${siteUrl}${getLocalePath(routing.defaultLocale, path)}`

  return alternates
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [picklingPath, ...paths, ...productPages.map(productPagePath)].flatMap((path) => routing.locales.map((locale) => ({
    url: `${siteUrl}${getLocalePath(locale, path)}`,
    // Only include dates verified from project history.
    lastModified: path === picklingPath ? new Date('2026-12-23') : path === '/projelerimiz' || path === '' ? new Date('2026-10-09') : path.startsWith('/urunlerimiz/') ? new Date('2026-10-08') : undefined,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
    alternates: {
      languages: buildLanguageAlternates(path),
    },
  })))
}
