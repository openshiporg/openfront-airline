/** A stored calendar date ("2026-11-29" or an ISO instant's date part) as "Nov 29, 2026". */
export function dayText(value?: string | null) {
  const iso = value?.slice(0, 10)
  if (!iso || !Number.isFinite(Date.parse(`${iso}T00:00:00Z`))) return null
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', dateStyle: 'medium' }).format(new Date(`${iso}T00:00:00Z`))
}
