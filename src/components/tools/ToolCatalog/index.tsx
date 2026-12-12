import { IconArrowRight } from '@tabler/icons-react'
import Link from 'next/link'
import CategoryIcon from '../CategoryIcon'
import { TOOLS } from '../data/categories'
import styles from './ToolCatalog.module.css'

export default function ToolCatalog() {
  return (
    <ul className={styles.catalog}>
      {TOOLS.map((tool) => (
        <li key={tool.slug}>
          <Link className={styles.card} href={`/tools/${tool.slug}`}>
            <CategoryIcon icon={tool.icon} />
            <span className={styles.content}>
              <span className={styles.title}>{tool.title}</span>
              <span className={styles.description}>{tool.description}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">
              <IconArrowRight size={20} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
