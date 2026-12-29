/** Every skill lives in this repository, in a folder with the slug of its tool */
export const SKILLS_REPOSITORY = {
  name: 'lucasm/skills',
  url: 'https://github.com/lucasm/skills',
  installCommand: 'npx skills add lucasm/skills',
} as const

export function getSkillUrl(slug: string) {
  return `${SKILLS_REPOSITORY.url}/tree/main/skills/${slug}`
}

export function getSkillInstallCommand(slug: string) {
  return `${SKILLS_REPOSITORY.installCommand} --skill ${slug}`
}
