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
                Tech Lead, Founder and Senior Software Engineer building AI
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

              {/* <Button variant="whiteBorder" url={ROUTES.CONTACT.path}>
                <>Get in touch</>
              </Button> */}
            </div>
          </div>
          <CardsWorkFeatured />
        </div>

        <div className="container">
          <div className="specialContainer">
            <h2>Hello,</h2>

            <p>
              I'm Lucas Maués, a Brazilian Tech Lead, Senior Software Engineer
              and Founder. I empower teams to deliver high-performing products
              that drive measurable business growth. I take pride in building
              services that reach millions of users daily and power millions in
              BRL transactions every day.
            </p>

            <p>
              Since 2017, I have been creating web applications, e-commerce
              platforms, mission-critical financial systems, legacy
              modernization, and today, AI-driven solutions and experiences. My
              approach centers on deep business understanding, crisp
              communication, accessibility, security, quality, architecture, and
              pragmatic engineering — eliminating unnecessary complexity to
              build software thats reliable and scalable.
            </p>

            <p>
              I'm currently leading teams to build AI banking platforms and
              products, mentoring developers to grow in their careers, and
              sharing my knowledge through talks, social media and founding open
              source initiatives.
            </p>

            <p>Let's make!</p>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
