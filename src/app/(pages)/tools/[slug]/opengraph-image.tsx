import { getTool } from '@/components/tools/data/categories'
import { createSocialImage } from '@/utils/createSocialImage'
import { notFound } from 'next/navigation'

type ToolImageProps = {
  params: Promise<{ slug: string }>
}

export const alt = 'Tool preview'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function ToolOpenGraphImage({ params }: ToolImageProps) {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) notFound()

  return createSocialImage(tool.title, tool.description)
}
