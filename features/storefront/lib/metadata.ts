import 'server-only'

import type { Metadata } from 'next'

import { carrierMetadata } from './branding'
import { getStorefrontCarrierIdentity, type PublicCarrierIdentity } from './carrier'

// Storefront tab titles. A failed carrier lookup falls back to the neutral metadata instead of failing the page head.
// One line per page for search results and link previews; the home page keeps the carrier's own description.
function pageDescription(pageTitle: string, name: string) {
  switch (pageTitle) {
    case 'Destinations': return `Where ${name} flies, with the timetable for every route.`
    case 'Flight status': return `Check the departure and arrival times of any ${name} flight.`
    case 'Help': return `Answers about booking, bags, check-in, changes and refunds with ${name}.`
    case 'Contact': return `How to reach ${name} customer service.`
    case 'My account': return `Sign in to see your ${name} trips.`
    case 'Manage booking': return `Find your ${name} booking to pay, choose a seat, change or cancel.`
    case 'Check in': return `Check in online for your ${name} flight and get your boarding pass.`
    default: return `${name}: ${pageTitle.toLowerCase()} policy.`
  }
}

export async function storefrontPageMetadata(pageTitle?: string): Promise<Metadata> {
  let carrier: PublicCarrierIdentity | null
  try {
    carrier = await getStorefrontCarrierIdentity()
  } catch {
    return carrierMetadata(null)
  }
  const metadata = carrierMetadata(carrier)
  // Servicing pages render for an identified carrier even before its marketing branding is complete.
  if (!carrier || (!carrier.storefrontConfigured && !pageTitle)) return metadata
  return { ...metadata, title: pageTitle ? `${pageTitle} · ${carrier.name}` : carrier.name, ...(pageTitle ? { description: pageDescription(pageTitle, carrier.name) } : {}) }
}
