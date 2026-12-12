import LinksSocial from '@/components/LinksSocial'
import PageHeader from '@/components/PageHeader'
import PageWrapper from '@/components/PageWrapper'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'

export const metadata = getPageMetadata('CONTACT')

export default function PageContact() {
  return (
    <PageWrapper>
      <section>
        <div className="container">
          <PageHeader
            title={ROUTES.CONTACT.title}
            description={ROUTES.CONTACT.description}
          />

          <LinksSocial />
        </div>
      </section>
    </PageWrapper>
  )
}
