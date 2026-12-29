import Style from './PageHeader.module.css'

interface PageHeaderProps {
  title: React.ReactNode
  description?: string
  children?: React.ReactNode
}

export default function PageHeader({
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <div
      className={`${Style.pageHeader} ${children ? Style.withControls : ''}`}>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {children}
    </div>
  )
}
