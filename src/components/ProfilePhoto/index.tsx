import type { JSX } from 'react'
import styles from './ProfilePhoto.module.css'

export default function ProfilePhoto(): JSX.Element {
  return (
    <span className={styles.photo}>
      <img
        src="https://github.com/lucasm.png?size=320"
        alt="Lucas Maués"
        width={160}
        height={160}
        fetchPriority="high"
      />
    </span>
  )
}
