export type ScoredPlayer = {
  id: string
  score: number
}

export type Payout = {
  id: string
  amount: number
}

type SplitOptions = {
  /** Guaranteed amount every player receives, regardless of score. */
  floor: number
  /** If false, the remaining pool is split evenly instead of by score. */
  ranked: boolean
  /** Payouts are rounded down to this step (VND). */
  step?: number
}

/**
 * Splits a prize pool between players.
 *
 * Every player first gets `floor`. What is left is shared in proportion to
 * each player's score (ranked mode) or evenly. Amounts are rounded down to
 * `step`, and the rounding remainder goes to the top scorer so the payouts
 * always add up to the full pool.
 */
export function splitPrizePool(pool: number, players: ScoredPlayer[], options: SplitOptions): Payout[] {
  const { floor, ranked, step = 1000 } = options
  const n = players.length
  if (n === 0) return []

  if (pool < floor * n) {
    throw new Error(`Pool of ${pool} cannot cover a floor of ${floor} for ${n} players`)
  }

  const remaining = pool - floor * n
  const totalScore = players.reduce((sum, p) => sum + Math.max(p.score, 0), 0)
  const useScores = ranked && totalScore > 0

  const payouts = players.map((p) => {
    const share = useScores ? (remaining * Math.max(p.score, 0)) / totalScore : remaining / n
    return { id: p.id, amount: floor + Math.floor(share / step) * step }
  })

  const leftover = pool - payouts.reduce((sum, p) => sum + p.amount, 0)
  if (leftover > 0) {
    const top = players.reduce((best, p) => (p.score > best.score ? p : best), players[0])
    const target = payouts.find((p) => p.id === top.id)
    if (target) target.amount += leftover
  }

  return payouts
}
