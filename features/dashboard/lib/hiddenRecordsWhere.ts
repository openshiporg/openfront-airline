// Records hidden through Bookings > Hide (test or mistaken bookings and their passengers) stay out of the admin
// record lists, the same way the desks leave them out. Lists without a hidden flag get no extra condition.
const HIDDEN_RECORD_WHERE: Record<string, Record<string, unknown>> = {
  Booking: { hiddenAt: { equals: null } },
  Passenger: { hiddenAt: { equals: null } },
  Ticket: { OR: [{ booking: null }, { booking: { hiddenAt: { equals: null } } }] },
  BookingPassenger: { booking: { hiddenAt: { equals: null } } },
  BookingSegment: { booking: { hiddenAt: { equals: null } } },
  Payment: { OR: [{ booking: null }, { booking: { hiddenAt: { equals: null } } }] },
}

export function hiddenRecordsWhere(listKey: string) {
  return HIDDEN_RECORD_WHERE[listKey] ?? null
}
