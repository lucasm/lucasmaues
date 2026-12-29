import { getPageMetadata } from '@/utils/metadata'
import type { Metadata } from 'next'
import ShopPageClient from './ShopPageClient'

export const metadata: Metadata = {
  ...getPageMetadata('SHOP'),
  // The search and the category live in the URL: index only the clean one
  alternates: {
    canonical: 'https://lucasmaues.com/shop',
  },
}

export default function PageShop() {
  return <ShopPageClient />
}
