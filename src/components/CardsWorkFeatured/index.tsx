import styles from './CardsWorkFeatured.module.css'
import { projects } from '../../data/projects'
import { ROUTES } from '../../routes/routes'
import Link from 'next/link'

const CardsWorkFeatured = () => {
  const activeProjects = projects.filter((project) => project.active)
  const logoRows = [0, 1].map((rowIndex) => {
    const offset = Math.floor((activeProjects.length / 2) * rowIndex)
    return [...activeProjects.slice(offset), ...activeProjects.slice(0, offset)]
  })

  return (
    <div className={styles.container} role="region" aria-label="Project logos">
      <div className={styles.iconContainer}>
        {logoRows.map((row, rowIndex) => (
          <div className={styles.iconRow} key={rowIndex}>
            <div className={styles.iconTrack}>
              {[false, true].map((isDuplicate) => (
                <div
                  className={styles.iconSet}
                  key={String(isDuplicate)}
                  aria-hidden={isDuplicate}>
                  {row.map((project) => (
                    <Link
                      key={project.name}
                      className={styles.icon}
                      href={ROUTES.WORK.path}
                      aria-label={
                        isDuplicate
                          ? undefined
                          : `My work on ${project.name}`
                      }
                      tabIndex={isDuplicate ? -1 : undefined}>
                      {project.icon}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CardsWorkFeatured
