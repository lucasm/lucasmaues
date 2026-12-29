import { ROUTES } from '@/routes/routes'
import { IconArrowRight, IconBrandGithub } from '@tabler/icons-react'
import Link from 'next/link'
import CategoryIcon from '../CategoryIcon'
import { TOOLS } from '../data/categories'
import { getSkillUrl } from '../data/skills'
import styles from './ToolCatalog.module.css'

export default function ToolCatalog() {
  return (
    <ul className={styles.catalog}>
      {TOOLS.map((tool) => (
        <li key={tool.slug}>
          <Link
            className={styles.card}
            href={`${ROUTES.TOOLS.path}/${tool.slug}`}>
            <CategoryIcon icon={tool.icon} />
            <span className={styles.content}>
              <span className={styles.title}>{tool.title}</span>
              <span className={styles.description}>{tool.description}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">
              <IconArrowRight size={20} />
            </span>
          </Link>
          <a
            className={styles.skill}
            href={getSkillUrl(tool.slug)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`AI skill on GitHub: ${tool.title}`}>
            <IconBrandGithub size={18} aria-hidden="true" />
            AI skill on GitHub
          </a>
        </li>
      ))}
    </ul>
  )
}
