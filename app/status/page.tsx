import { FlightStatusSearch } from '@/features/storefront/components/FlightStatusSearch'
import { PublicPageShell } from '@/features/storefront/components/PublicPageShell'
import { carrierCalendarDate } from '@/features/storefront/lib/branding'
import { getStorefrontCarrierIdentity } from '@/features/storefront/lib/carrier'
import { storefrontPageMetadata } from '@/features/storefront/lib/metadata'
import { getStorefrontNetwork } from '@/features/storefront/lib/network'

// The root layout is static, so each storefront page renders per request and sets its own carrier title.
export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  return storefrontPageMetadata('Flight status')
}

export default async function FlightStatusPage() {
  const carrier = await getStorefrontCarrierIdentity()
  const initialDate = carrierCalendarDate(new Date(), carrier?.defaultTimezone ?? 'UTC')
  // The flight numbers on the published timetable, in number order, as one-tap picks.
  const network = carrier ? await getStorefrontNetwork(carrier.id) : null
  const flights = Object.entries(network?.timetable ?? {}).map(([route, line]) => ({ flightNumber: line.flightNumber, origin: route.split('-')[0], destination: route.split('-')[1] }))
    .sort((left, right) => left.flightNumber.localeCompare(right.flightNumber, 'en', { numeric: true }))
  return <PublicPageShell carrier={carrier} current="/status" eyebrow="Travel information" title="Flight status">
    {carrier ? <FlightStatusSearch carrier={carrier} initialDate={initialDate} flights={flights} /> : <p role="status" className="af-notice" data-tone="warn"><span className="af-dot" data-tone="warn" />Flight status isn’t available right now.</p>}
  </PublicPageShell>
}
