import { ROUTES } from '@/routes/routes'
import { createSocialImage } from '@/utils/createSocialImage'

export const alt = 'Lucas Maués AI skills and tools'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function ToolsOpenGraphImage() {
  return createSocialImage(ROUTES.TOOLS.title, ROUTES.TOOLS.description)
}
