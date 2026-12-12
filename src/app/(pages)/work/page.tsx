import Button from '@/components/Button'
import CardsWork from '@/components/CardsWork'
import PageHeader from '@/components/PageHeader'
import PageWrapper from '@/components/PageWrapper'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'
import { IconArrowRight } from '@tabler/icons-react'

export const metadata = getPageMetadata('WORK')

export default function PageWork() {
  return (
    <PageWrapper>
      <section>
        <div className="container">
          <PageHeader
            title={ROUTES.WORK.title}
            description={ROUTES.WORK.description}
          />

          <CardsWork />
        </div>
      </section>

      <section>
        <div className="container">
          {/* <h2 className="subtitle">Contact</h2> */}

          <div className="aboutContainer">
            <h2>Let's talk about your project</h2>

            <Button variant="black" url={ROUTES.CONTACT.path} fullWidth>
              Get in touch
              <IconArrowRight />
            </Button>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
