import sourceFile from './sources.json'

export interface ToolService {
  name: string
  url: string
  protocol?: boolean
  unavailable?: boolean
  encode?: boolean
  additional?: string
}

export interface ToolSubcategory {
  title?: string
  services: ToolService[]
}

interface ToolSourceCategory {
  url: string
  subcategories?: ToolSubcategory[]
}

const categories: ToolSourceCategory[] = sourceFile.categories

export function getToolSubcategories(slug: string): ToolSubcategory[] {
  return (
    categories.find((category) => category.url === slug)?.subcategories ?? []
  )
}
