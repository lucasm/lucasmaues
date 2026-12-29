import { projects } from '@/data/projects'
import { IconArrowUpRight } from '@tabler/icons-react'
import Style from './CardsWork.module.css'

export default function CardsWork() {
  const workProjects = projects.filter((project) => project.active)

  return (
    <ul className={Style.cards}>
      {workProjects.map((project) => (
        <li key={project.name} className={Style.card}>
          <div className={Style.top} aria-hidden="true">
            <span className={Style.logo}>{project.icon}</span>
            <IconArrowUpRight className={Style.arrow} />
          </div>

          <h2 className={Style.name}>
            <a
              href={project.url + '?utm_source=lucasmaues.com'}
              target="_blank"
              rel="noopener noreferrer"
              translate="no">
              {project.name}
            </a>
          </h2>

          <p className={Style.description}>{project.description}</p>

          <ul className={Style.tags} aria-label="Technologies and topics">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
