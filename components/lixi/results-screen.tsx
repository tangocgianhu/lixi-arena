"use client"

import { Check, Copy, Crown, MessageCircle, Send, Share2, Trophy } from "lucide-react"
import { ConfettiBackground } from "./confetti-background"
import { PLAYERS, ROOM } from "@/lib/mock-data"
import { splitPrizePool } from "@/lib/prize-split"
import { formatVnd, initials } from "@/lib/format"

const payouts = splitPrizePool(ROOM.pool, PLAYERS, { floor: ROOM.floorPerPlayer, ranked: true })
const amountOf = (id: string) => payouts.find((p) => p.id === id)?.amount ?? 0

const ranked = [...PLAYERS].sort((a, b) => b.score - a.score).map((p, i) => ({ ...p, rank: i + 1 }))
const me = ranked[0]

// Podium order on screen: 2nd, 1st, 3rd
const PODIUM = [ranked[1], ranked[0], ranked[2]]

const RANK_META: Record<number, { medal: string; ring: string; glow: string }> = {
  1: { medal: "#F59E0B", ring: "oklch(0.78 0.16 75)", glow: "oklch(0.78 0.16 75 / 60%)" },
  2: { medal: "#C0C7D1", ring: "oklch(0.82 0.02 265)", glow: "oklch(0.82 0.02 265 / 45%)" },
  3: { medal: "#B87333", ring: "oklch(0.6 0.12 50)", glow: "oklch(0.6 0.12 50 / 45%)" },
}

export function ResultsScreen() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <ConfettiBackground />

      <div className="relative z-10 px-5 pt-4">
        <div className="mx-auto flex max-w-md items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 backdrop-blur-md">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#04220f]">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <p className="text-[12px] font-semibold leading-tight text-emerald-100">
            +{formatVnd(amountOf(me.id))}đ lì xì vừa vào tài khoản của bạn.
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-56px)] w-full max-w-md flex-col px-5 pb-8 pt-6">
        <div className="flex flex-col items-center text-center">
          <span
            className="flex size-14 items-center justify-center rounded-2xl text-brand-gold-soft"
            style={{
              background: "linear-gradient(145deg, oklch(0.3 0.08 265 / 70%), oklch(0.22 0.05 265 / 40%))",
              boxShadow: "0 0 30px -6px oklch(0.78 0.16 75 / 60%)",
            }}
          >
            <Trophy className="size-7" />
          </span>
          <h1 className="mt-3 text-balance text-xl font-black tracking-tight text-foreground">
            KẾT QUẢ ĐẤU TRÍ LÌ XÌ
          </h1>
          <p className="mt-1 text-[13px] font-medium text-muted-foreground">Bảng vàng vinh danh</p>
        </div>

        <div className="mt-8 grid grid-cols-3 items-end gap-2.5">
          {PODIUM.map((w) => {
            const prize = formatVnd(amountOf(w.id)) + "đ"
            const meta = RANK_META[w.rank]
            const isFirst = w.rank === 1
            return (
              <div key={w.rank} className="flex flex-col items-center">
                <div className="relative">
                  {isFirst && (
                    <Crown
                      className="absolute -top-6 left-1/2 size-7 -translate-x-1/2 text-brand-gold"
                      style={{ filter: "drop-shadow(0 0 8px oklch(0.78 0.16 75 / 80%))" }}
                    />
                  )}
                  <span
                    className={`flex items-center justify-center rounded-full border-2 font-black text-white ${
                      isFirst ? "size-20 text-lg" : "size-14 text-sm"
                    }`}
                    style={{
                      background: w.color,
                      borderColor: meta.ring,
                      boxShadow: `0 0 24px -4px ${meta.glow}`,
                    }}
                  >
                    {initials(w.name)}
                  </span>
                  <span
                    className="absolute -bottom-2 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-background text-[11px] font-black text-[#0f1424]"
                    style={{ background: meta.medal }}
                  >
                    {w.rank}
                  </span>
                </div>

                <p className={`mt-4 truncate text-center font-bold text-foreground ${isFirst ? "text-sm" : "text-xs"}`}>
                  {w.name}
                </p>

                <div
                  className={`mt-2 flex w-full flex-col items-center justify-center rounded-t-xl border border-border glass ${
                    isFirst ? "h-24" : w.rank === 2 ? "h-16" : "h-12"
                  }`}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {isFirst ? "Quán quân" : `Hạng ${w.rank}`}
                  </span>
                  <span
                    className="text-sm font-black"
                    style={{ color: isFirst ? "var(--brand-gold-soft)" : "var(--foreground)" }}
                  >
                    {prize}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-7 rounded-2xl border border-emerald-400/30 p-4 backdrop-blur-md" style={{ background: "oklch(0.4 0.12 155 / 14%)" }}>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#04220f]">
              <Check className="size-5" strokeWidth={3} />
            </span>
            <div className="min-w-0">
              <p className="text-pretty text-[13px] font-bold leading-snug text-emerald-50">
                Tiền lì xì đã tự động chuyển vào tài khoản của bạn!
              </p>
              <button
                type="button"
                className="mt-2 flex items-center gap-1.5 rounded-lg border border-border bg-background/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="font-mono">Mã GD: LX{ROOM.code}-0042</span>
                <Copy className="size-3" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1" />

        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            className="cta-glow animate-breathe relative h-14 overflow-hidden rounded-2xl text-base font-black text-white active:scale-[0.98]"
          >
            Tạo phòng mới (làm host)
          </button>

          <button
            type="button"
            className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-border glass text-sm font-bold text-foreground transition-colors hover:border-brand-gold/50 active:scale-[0.98]"
          >
            <Share2 className="size-4 text-brand-gold-soft" />
            Chia sẻ bảng thành tích
            <span className="ml-1 flex items-center gap-1.5">
              <MessageCircle className="size-4 text-muted-foreground" />
              <Send className="size-4 text-muted-foreground" />
            </span>
          </button>
        </div>

        <p className="mt-5 text-center text-[10px] font-medium text-muted-foreground">
          Chia thưởng theo điểm · Mỗi người tối thiểu {formatVnd(ROOM.floorPerPlayer)}đ
        </p>
      </div>
    </div>
  )
}
