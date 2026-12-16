// From repo root: node --test tests/next-flight-reset.test.cjs
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')
const read = file => fs.readFileSync('features/storefront/' + file, 'utf8')
const compile = source => ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 })
const source = read('components/FlightShop.tsx')
const from = source.indexOf('async function runSearch(')
const to = source.indexOf('\n  }', from)
assert.ok(from >= 0 && to > from)
const js = compile(source.slice(from, to + 4) + '\nrunSearch')
const first = { originCode: 'AAA', destinationCode: 'BBB', serviceDate: '2026-12-01', passengerCount: 1 }
const second = { ...first, destinationCode: 'CCC' }

async function initialSearch(reply) {
  const state = { requests: 0 }
  const search = vm.runInNewContext(js, {
    lastSearch: {}, pendingBooking: null, intentUnavailable: false, bookingAttempt: {},
    carrier: { code: 'XX', name: 'Example' }, datesFor: (_, destination) => [destination === 'BBB' ? '2026-12-02' : '2026-12-04'],
    setEditingSearch() {}, setSelected() {}, setHeldOffer() {}, revealFlow() {},
    setBusy: value => { state.busy = value }, setStatus: value => { state.message = value },
    setFlights: value => { state.flights = value }, setNextServiceDate: value => { state.next = value },
    graphql: async (_, args) => {
      state.requests++
      return args.destination === 'BBB' ? { publicAirlineFlightOptions: [] } : reply()
    },
  })
  await search(first)
  assert.equal(state.next, '2026-12-02')
  return { search, state }
}

test('previous route suggestion disappears while the new search is pending', async () => {
  let resolve
  const r = await initialSearch(() => new Promise(done => { resolve = done }))
  const pending = r.search(second)
  const during = r.state.next
  resolve({ publicAirlineFlightOptions: [] })
  await pending
  assert.equal(during, null)
})
test('failed search cannot offer the previous route date', async () => {
  const r = await initialSearch(() => { throw new Error('offline') })
  await r.search(second)
  assert.equal(r.state.busy, false)
  assert.equal(r.state.requests, 2)
  assert.equal(r.state.flights.length, 0)
  assert.equal(r.state.next, null)
})
test('empty results still offer the new route date', async () => {
  const r = await initialSearch(() => ({ publicAirlineFlightOptions: [] }))
  await r.search(second)
  assert.equal(r.state.next, '2026-12-04')
})
test('available flights do not show an alternate date', async () => {
  const r = await initialSearch(() => ({ publicAirlineFlightOptions: [{ id: 'new' }] }))
  await r.search(second)
  assert.equal(r.state.flights[0].id, 'new')
  assert.equal(r.state.next, null)
})
