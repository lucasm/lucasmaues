import PageHeader from '@/components/PageHeader'
import PageWrapper from '@/components/PageWrapper'
import CategoryIcon from '@/components/tools/CategoryIcon'
import categoryIconStyles from '@/components/tools/CategoryIcon/CategoryIcon.module.css'
import CryptoEncoderDecoder from '@/components/tools/CryptoEncoderDecoder'
import InputUrl from '@/components/tools/InputUrl'
import ToolDetails from '@/components/tools/ToolDetails'
import { getTool, TOOLS } from '@/components/tools/data/categories'
import { getToolSubcategories } from '@/components/tools/data/sources'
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

  return {
    title: tool.title,
    description: tool.description,
  }
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) notFound()

  return (
    <PageWrapper>
      <section>
        <div className="container">
          <PageHeader
            title={
              <span className={categoryIconStyles.heading}>
                <CategoryIcon icon={tool.icon} />
                <span>{tool.title}</span>
              </span>
            }
            description={tool.description}
          />
          {tool.slug === 'crypto-encoder-decoder' ? (
            <CryptoEncoderDecoder />
          ) : (
            <InputUrl subcategories={getToolSubcategories(tool.slug)} />
          )}
          <ToolDetails slug={tool.slug} />
        </div>
      </section>
    </PageWrapper>
  )
}
