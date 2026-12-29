'use client'

import Button from '@/components/Button'
import { IconMoon, IconMoon2, IconSun } from '@tabler/icons-react'
import { useUser } from '../../contexts/UserContext'

export default function ButtonTheme() {
  const { theme, setTheme } = useUser()

  const toggleTheme = (): void => {
    try {
      if (theme === 'system') {
        setTheme('light')
      } else if (theme === 'light') {
        setTheme('dark')
      } else {
        setTheme('system')
      }
    } catch (error) {
      console.error('Error toggling theme:', error)
    }
  }

  const getThemeLabel = (): string => {
    if (theme === 'system') return 'System'
    return theme === 'dark' ? 'Dark' : 'Light'
  }

  const getThemeIcon = () => {
    if (theme === 'system') return <IconMoon2 />
    return theme === 'dark' ? <IconMoon /> : <IconSun />
  }

  return (
    <Button variant="blackBorder" size="small" onClick={toggleTheme}>
      {getThemeIcon()}
      Theme: {getThemeLabel()}
    </Button>
  )
}
