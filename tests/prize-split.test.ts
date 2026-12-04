import { test } from "node:test"
import assert from "node:assert/strict"
import { splitPrizePool } from "../lib/prize-split.ts"

const players = [
  { id: "a", score: 600 },
  { id: "b", score: 300 },
  { id: "c", score: 100 },
]

const total = (xs: { amount: number }[]) => xs.reduce((s, x) => s + x.amount, 0)

test("payouts always add up to the pool", () => {
  const out = splitPrizePool(200000, players, { floor: 10000, ranked: true })
  assert.equal(total(out), 200000)
})

test("every player gets at least the floor", () => {
  const out = splitPrizePool(100000, [...players, { id: "d", score: 0 }], { floor: 10000, ranked: true })
  for (const p of out) assert.ok(p.amount >= 10000)
})

test("higher score never earns less", () => {
  const out = splitPrizePool(200000, players, { floor: 10000, ranked: true })
  assert.ok(out[0].amount >= out[1].amount && out[1].amount >= out[2].amount)
})

test("even split when ranking is off", () => {
  const out = splitPrizePool(90000, players, { floor: 0, ranked: false })
  assert.deepEqual(out.map((p) => p.amount), [30000, 30000, 30000])
})

test("rejects a pool smaller than the guaranteed floor", () => {
  assert.throws(() => splitPrizePool(20000, players, { floor: 10000, ranked: true }))
})
