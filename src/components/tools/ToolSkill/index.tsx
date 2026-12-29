import Button from '@/components/Button'
import CommandCopy from '@/components/tools/CommandCopy'
import {
  getSkillInstallCommand,
  getSkillUrl,
  SKILLS_REPOSITORY,
} from '@/components/tools/data/skills'
import { IconArrowUpRight, IconSparkle } from '@tabler/icons-react'
import styles from './ToolSkill.module.css'

export default function ToolSkill({ slug }: { slug: string }) {
  return (
    <section className={styles.skill} aria-labelledby="skill-title">
      <div className={styles.text}>
        <IconSparkle size={28} aria-hidden="true" />
        <h2 id="skill-title">Use it as an AI skill</h2>
        <p>
          Give your AI agent this same expertise. The{' '}
          <strong translate="no">{slug}</strong> skill is free and open source
          in the{' '}
          <a
            href={SKILLS_REPOSITORY.url}
            target="_blank"
            rel="noopener noreferrer"
            translate="no">
            {SKILLS_REPOSITORY.name}
          </a>{' '}
          repository on GitHub, and works with Claude Code, Codex, Grok, and
          other agents.
        </p>
      </div>
      <div className={styles.actions}>
        <CommandCopy command={getSkillInstallCommand(slug)} />
        <Button url={getSkillUrl(slug)} isExternal variant="blackBorder">
          View skill on GitHub
          <IconArrowUpRight aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
