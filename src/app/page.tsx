import Button from '@/components/Button'
import CardsWorkFeatured from '@/components/CardsWorkFeatured'
import LinkHub from '@/components/LinkHub'
import PageWrapper from '@/components/PageWrapper'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'
import { IconArrowRight } from '@tabler/icons-react'
import styles from './page.module.css'

export const metadata = getPageMetadata('HOME')

export default function PageHome() {
  return (
    <PageWrapper>
      <section className={styles.hub}>
        <div className="container">
          <LinkHub />
        </div>
      </section>

      <section className={styles.hero}>
        <div className="container">
          <h2>Building AI products and banking platforms</h2>

          <p>
            Services that reach millions of users and power millions in BRL
            transactions every day.
          </p>

          <div className={styles.actions}>
            <Button variant="black" url={ROUTES.WORK.path}>
              Explore my work
              <IconArrowRight />
            </Button>
          </div>

          <CardsWorkFeatured />
        </div>
      </section>

      <section id="about" className={styles.about}>
        <div className="container">
          <h2>Hello,</h2>

          <p>
            I'm Lucas Maués, a Brazilian Founder, Tech Lead, and Senior Software
            Engineer with deep expertise in architecture, AI, and banking. I
            empower engineering and product teams to deliver high-performing
            services and platforms that drive measurable growth.
          </p>

          <p>
            Since 2017, I have been working on web applications, e-commerce
            platforms, mission-critical financial systems, legacy
            modernizations, and AI-driven products. My approach combines deep
            business understanding with UX, accessibility, security, automated
            testing, performance, and pragmatic engineering—turning complex
            business problems into reliable, scalable software.
          </p>

          <p>
            Today, I lead AI-driven banking product teams, mentor developers to
            grow their careers, and share knowledge through talks, content
            creation, and open-source initiatives.
          </p>

          <p>Let's build!</p>

          <div className={styles.actions}>
            <Button variant="black" url={ROUTES.CONTACT.path}>
              Let's talk about your project
              <IconArrowRight />
            </Button>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
