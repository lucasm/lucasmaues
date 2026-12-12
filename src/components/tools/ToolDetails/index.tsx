import ExternalLinks, {
  type ExternalLink,
} from '@/components/tools/ExternalLinks'
import toolDetails from '@/components/tools/data/tool-references.json'
import styles from './ToolDetails.module.css'

interface ToolDetail {
  title: string
  paragraphs: string[]
  links: ExternalLink[]
}

export default function ToolDetails({ slug }: { slug: string }) {
  const detail: ToolDetail | undefined =
    toolDetails[slug as keyof typeof toolDetails]
  if (!detail) return null

  return (
    <article className={styles.details}>
      <h2>{detail.title}</h2>
      {detail.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <h3>References</h3>
      <ExternalLinks links={detail.links} />
    </article>
  )
}
