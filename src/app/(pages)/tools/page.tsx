import PageHeader from '@/components/PageHeader'
import PageWrapper from '@/components/PageWrapper'
import ToolCatalog from '@/components/tools/ToolCatalog'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'

export const metadata = getPageMetadata('TOOLS')

export default function ToolsPage() {
  return (
    <PageWrapper>
      <section>
        <div className="container">
          <PageHeader
            title={ROUTES.TOOLS.title}
            description={ROUTES.TOOLS.description}
          />
          <ToolCatalog />
        </div>
      </section>
    </PageWrapper>
  )
}
