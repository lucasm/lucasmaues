import PageWrapper from '@/components/PageWrapper'
import ProductDetails from '@/components/store/ProductDetails'
import { getProduct, productsBR } from '@/data/productsBR'
import { ROUTES } from '@/routes/routes'
import { IconArrowLeft } from '@tabler/icons-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import styles from './page.module.css'

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

const SHOP_URL = `https://lucasmaues.com${ROUTES.SHOP.path}`

export function generateStaticParams() {
  return productsBR.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) notFound()

  const canonical = `${SHOP_URL}/${product.slug}`
  const title = product.title.trim()
  const socialTitle = `${title} — ${ROUTES.HOME.title}`

  return {
    title,
    description: product.description,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: socialTitle,
      description: product.description,
      images: [{ url: product.image, alt: title }],
      url: canonical,
      type: 'website',
      locale: 'pt_BR',
    },
    twitter: {
      card: 'summary',
      title: socialTitle,
      description: product.description,
      images: [product.image],
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) notFound()

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: ROUTES.SHOP.title,
        item: SHOP_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.title.trim(),
        item: `${SHOP_URL}/${product.slug}`,
      },
    ],
  }

  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
        }}
      />

      {/* The site is in English, but the products are in Portuguese */}
      <section lang="pt-BR">
        <div className="container">
          <Link href={ROUTES.SHOP.path} className={styles.back}>
            <IconArrowLeft aria-hidden />
            Todos os produtos
          </Link>

          <ProductDetails product={product} />
        </div>
      </section>
    </PageWrapper>
  )
}
