import { shareImage } from '@/site/share/share-image'

// The site's share image at a fixed address, built once. Case studies and articles have their own.
export const dynamic = 'force-static'

export function GET() {
  return shareImage()
}
