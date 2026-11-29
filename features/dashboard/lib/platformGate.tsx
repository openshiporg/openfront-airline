import { notFound } from 'next/navigation'

import { getAuthenticatedUser } from '@/features/dashboard/actions/auth'
import { canSeeModels, canUsePlatformPage } from './sidebarAccess'

/** A platform page for a role without the permissions its queries need is a 404, as the sidebar hides it. */
export function gatePlatformPage<P>(slug: string, Page: (props: P) => unknown) {
  return async function GatedPlatformPage(props: NonNullable<P>) {
    const me = await getAuthenticatedUser()
    if (!canUsePlatformPage(slug, me.success ? (me.data as { authenticatedItem?: Parameters<typeof canUsePlatformPage>[1] } | undefined)?.authenticatedItem : null)) notFound()
    return Page(props) as React.ReactNode
  }
}

/** The raw record pages (every table, every field) are the administrator's tool, as in the sidebar: a 404 for any other role. */
export function gateModelsPage<P>(Page: (props: P) => unknown) {
  return async function GatedModelsPage(props: NonNullable<P>) {
    const me = await getAuthenticatedUser()
    const user = me.success ? (me.data as { authenticatedItem?: Parameters<typeof canSeeModels>[0] } | undefined)?.authenticatedItem : null
    if (!canSeeModels(user)) notFound()
    return Page(props) as React.ReactNode
  }
}
