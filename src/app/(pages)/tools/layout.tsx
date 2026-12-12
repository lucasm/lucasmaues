import { ToolUrlProvider } from '@/contexts/ToolUrlContext'

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ToolUrlProvider>{children}</ToolUrlProvider>
}
