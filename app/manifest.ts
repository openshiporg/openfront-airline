import type { MetadataRoute } from 'next'

import { getStorefrontCarrierIdentity } from '@/features/storefront/lib/carrier'

// Read per request: the carrier's name lives in the database, which the build cannot reach.
export const dynamic = 'force-dynamic'

// Home-screen name and icon for the storefront, named after the carrier on this deployment.
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const carrier = await getStorefrontCarrierIdentity().catch(() => null)
  const name = carrier?.name ?? 'Flights'
  return {
    name,
    short_name: name,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#071f40',
    icons: [
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/storefront/wing.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  }
}
