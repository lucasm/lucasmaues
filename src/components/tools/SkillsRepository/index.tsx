import CommandCopy from '@/components/tools/CommandCopy'
import { SKILLS_REPOSITORY } from '@/components/tools/data/skills'
import { IconSparkle } from '@tabler/icons-react'
import styles from './SkillsRepository.module.css'

export default function SkillsRepository() {
  return (
    <div className={styles.repository}>
      <IconSparkle size={28} aria-hidden="true" />
      <p>
        Install every tool as a free and open source AI skill from{' '}
        <a
          href={SKILLS_REPOSITORY.url}
          target="_blank"
          rel="noopener noreferrer"
          translate="no">
          github.com/{SKILLS_REPOSITORY.name}
        </a>
      </p>
      <CommandCopy command={SKILLS_REPOSITORY.installCommand} />
    </div>
  )
}
