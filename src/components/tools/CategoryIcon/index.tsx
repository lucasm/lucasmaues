import type { ReactNode } from 'react'
import styles from './CategoryIcon.module.css'

interface CategoryIconProps {
  icon: ReactNode
}

export default function CategoryIcon({ icon }: CategoryIconProps) {
  return (
    <span className={styles.icon} aria-hidden="true">
      {icon}
    </span>
  )
}
