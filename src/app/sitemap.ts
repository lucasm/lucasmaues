import { TOOLS } from '@/components/tools/data/categories'
import { productsBR } from '@/data/productsBR'
import { ROUTES } from '@/routes/routes'
import type { MetadataRoute } from 'next'

const SITE_URL = 'https://lucasmaues.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = Object.values(ROUTES).filter(
    (route) => !route.path.includes('#'),
  )

  return [
    ...publicRoutes.map((route) => ({
      url: new URL(route.path, SITE_URL).toString(),
    })),
    ...TOOLS.map((tool) => ({
      url: new URL(`${ROUTES.TOOLS.path}/${tool.slug}`, SITE_URL).toString(),
    })),
    ...productsBR.map((product) => ({
      url: new URL(`${ROUTES.SHOP.path}/${product.slug}`, SITE_URL).toString(),
    })),
  ]
}
