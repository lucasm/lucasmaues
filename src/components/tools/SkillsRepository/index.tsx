import CommandCopy from '@/components/tools/CommandCopy'
import { SKILLS_REPOSITORY } from '@/components/tools/data/skills'
import styles from './SkillsRepository.module.css'

export default function SkillsRepository() {
  return (
    <div className={styles.repository}>
      <p>
        Each tool has a matching AI skill, free and open source at{' '}
        <a
          href={SKILLS_REPOSITORY.url}
          target="_blank"
          rel="noopener noreferrer"
          translate="no">
          github.com/{SKILLS_REPOSITORY.name}
        </a>
        . Install them in your AI agent:
      </p>
      <CommandCopy command={SKILLS_REPOSITORY.installCommand} />
    </div>
  )
}
