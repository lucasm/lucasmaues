import BackLink from '@/components/BackLink'
import PageHeader from '@/components/PageHeader'
import PageWrapper from '@/components/PageWrapper'
import CategoryIcon from '@/components/tools/CategoryIcon'
import categoryIconStyles from '@/components/tools/CategoryIcon/CategoryIcon.module.css'
import CryptoEncoderDecoder from '@/components/tools/CryptoEncoderDecoder'
import InputUrl from '@/components/tools/InputUrl'
import ToolDetails from '@/components/tools/ToolDetails'
import ToolSkill from '@/components/tools/ToolSkill'
import { getTool, TOOLS } from '@/components/tools/data/categories'
import { getToolSubcategories } from '@/components/tools/data/sources'
import { ROUTES } from '@/routes/routes'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

type ToolPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) notFound()

  const canonical = `https://lucasmaues.com${ROUTES.TOOLS.path}/${tool.slug}`
  const socialTitle = `${tool.title} — ${ROUTES.HOME.title}`

  return {
    metadataBase: new URL('https://lucasmaues.com'),
    title: tool.title,
    description: tool.description,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: socialTitle,
      description: tool.description,
      url: canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: tool.description,
    },
  }
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) notFound()

  const header = (
    <PageHeader
      title={
        <span className={categoryIconStyles.heading}>
          <CategoryIcon icon={tool.icon} />
          <span>{tool.title}</span>
        </span>
      }
      description={tool.description}
    />
  )

  return (
    <PageWrapper>
      <section>
        <div className="container">
          <BackLink href={ROUTES.TOOLS.path}>All tools</BackLink>

          {tool.slug === 'crypto-encoder-decoder' ? (
            <>
              {header}
              <CryptoEncoderDecoder />
            </>
          ) : (
            <InputUrl
              header={header}
              subcategories={getToolSubcategories(tool.slug)}
            />
          )}
          <ToolSkill slug={tool.slug} />
          <ToolDetails slug={tool.slug} />
        </div>
      </section>
    </PageWrapper>
  )
}
