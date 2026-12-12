'use client'

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

interface ToolUrlContextValue {
  url: string
  setUrl: (url: string) => void
}

const ToolUrlContext = createContext<ToolUrlContextValue | null>(null)

export function ToolUrlProvider({ children }: { children: ReactNode }) {
  const [url, setUrl] = useState('')

  return (
    <ToolUrlContext.Provider value={{ url, setUrl }}>
      {children}
    </ToolUrlContext.Provider>
  )
}

export function useToolUrl() {
  const context = useContext(ToolUrlContext)

  if (!context) {
    throw new Error('useToolUrl must be used within ToolUrlProvider')
  }

  return context
}
