import Button from '@/components/Button'
import CardsWorkFeatured from '@/components/CardsWorkFeatured'
import PageWrapper from '@/components/PageWrapper'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'
import { IconArrowRight } from '@tabler/icons-react'

export const metadata = getPageMetadata('HOME')

export default function PageHome() {
  return (
    <PageWrapper>
      <section id="about">
        <div className="container">
          <div className="home">
            <div>
              <h1>
                Founder, Tech Lead, and Senior Software Engineer building AI
                products and banking platforms.
              </h1>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'start',
                gap: 16,
                flexWrap: 'wrap',
                margin: '2rem 0',
              }}>
              <Button variant="black" url={ROUTES.WORK.path}>
                Explore my work
                <IconArrowRight />
              </Button>

              <Button variant="whiteBorder" url={ROUTES.CONTACT.path}>
                <>Get in touch</>
              </Button>
            </div>
          </div>
          <CardsWorkFeatured />
        </div>

        <div className="container">
          <div className="specialContainer">
            <h2>Hello,</h2>

            <p>
              I'm Lucas Maués, a Brazilian Founder, Tech Lead, and Senior
              Software Engineer with deep expertise in architecture, AI, and
              banking. I empower engineering and product teams to deliver
              high-performing services and platforms that reach millions of
              users, power millions in BRL transactions every day, and drive
              measurable growth.
            </p>

            <p>
              Since 2017, I have been architecting web applications, e-commerce
              platforms, mission-critical financial systems, legacy
              modernizations, and AI-driven products. My approach combines deep
              business understanding with UX, accessibility, security, automated
              testing, performance, and pragmatic engineering—turning complex
              business problems into reliable, scalable software.
            </p>

            <p>
              Today, I lead teams building AI-powered banking platforms, mentor
              developers to accelerate their careers, and share knowledge
              through talks, writing, and open-source initiatives.
            </p>

            <p>Let's build!</p>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
