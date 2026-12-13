import Link from 'next/link'
import { projects } from '../../data/projects'
import { ROUTES } from '../../routes/routes'
import styles from './CardsWorkFeatured.module.css'

const CardsWorkFeatured = () => {
  const activeProjects = projects.filter((project) => project.active)

  // Divide em 2 listas exclusivas (índices pares na linha 1, ímpares na linha 2) para nunca duplicar o mesmo logo na mesma linha ou se encontraram repetidos na linha de cima e de baixo, evitando que o mesmo logo apareça na mesma linha ou em linhas consecutivas. Isso garante que cada linha tenha logos distintos e evita repetições visuais.
  const logoRows = [
    activeProjects.filter((_, index) => index % 2 === 0),
    activeProjects.filter((_, index) => index % 2 === 1),
  ]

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
                        isDuplicate ? undefined : `My work on ${project.name}`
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
