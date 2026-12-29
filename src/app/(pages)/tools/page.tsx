import PageHeader from '@/components/PageHeader'
import PageWrapper from '@/components/PageWrapper'
import SkillsRepository from '@/components/tools/SkillsRepository'
import ToolCatalog from '@/components/tools/ToolCatalog'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'

export const metadata = {
  ...getPageMetadata('TOOLS'),
  metadataBase: new URL('https://lucasmaues.com'),
  alternates: {
    canonical: `https://lucasmaues.com${ROUTES.TOOLS.path}`,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ToolsPage() {
  return (
    <PageWrapper>
      <section>
        <div className="container">
          <PageHeader
            title={ROUTES.TOOLS.title}
            description={ROUTES.TOOLS.description}>
            <SkillsRepository />
          </PageHeader>
          <ToolCatalog />
        </div>
      </section>
    </PageWrapper>
  )
}
