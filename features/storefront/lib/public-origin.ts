import 'server-only'

import { headers } from 'next/headers'
import { originFromHeaders } from '@/features/keystone/mcp-oauth/core'

// Absolute origin of the current request, for robots.txt and sitemap.xml links.
// APP_URL, else the Host header; X-Forwarded-* is never read.
export async function publicOrigin() {
  return originFromHeaders(await headers()) || 'http://localhost'
}
