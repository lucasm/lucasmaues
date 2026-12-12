import Button from '@/components/Button'
import { IconArrowUpRight } from '@tabler/icons-react'
import styles from './ExternalLinks.module.css'

export interface ExternalLink {
  url: string
  text: string
}

export default function ExternalLinks({ links }: { links: ExternalLink[] }) {
  return (
    <ul className={styles.list}>
      {links.map((link) => (
        <li key={link.url}>
          <Button url={link.url} isExternal size="medium">
            <>
              {link.text}
              <IconArrowUpRight size={16} />
            </>
          </Button>
        </li>
      ))}
    </ul>
  )
}
