"use client"

import { Check, Sparkles, TrendingUp } from "lucide-react"
import { CountdownRing } from "./countdown-ring"
import { PLAYERS as ALL_PLAYERS, QUESTION } from "@/lib/mock-data"
import { initials } from "@/lib/format"

const PLAYERS = ALL_PLAYERS.slice(1, 5)

export function QuizScreen() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-svh w-full max-w-md flex-col px-5 pb-8 pt-5">
        <div className="flex items-center justify-between gap-3">
          <CountdownRing />

          <span className="flex items-center gap-1.5 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-3 py-1.5 text-[11px] font-bold text-brand-gold-soft">
            <Sparkles className="size-3.5" />
            Quiz Trend Tết
          </span>

          <div className="flex items-center">
            {PLAYERS.map((p, i) => (
              <div
                key={p.id}
                className="relative -ml-2 first:ml-0"
                style={{ zIndex: PLAYERS.length - i }}
                title={`${p.name} · ${p.score} điểm`}
              >
                <span
                  className="flex size-8 items-center justify-center rounded-full border-2 border-background text-[10px] font-bold text-white"
                  style={{ background: p.color }}
                >
                  {initials(p.name)}
                </span>
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-background bg-brand-gold px-1 text-[8px] font-black leading-tight text-[#2a1400]">
                  {p.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-1.5" aria-label={`Câu ${QUESTION.index} trên ${QUESTION.total}`}>
          {Array.from({ length: QUESTION.total }, (_, i) => (
            <div
              key={i}
              className="h-1.5 flex-1 rounded-full"
              style={{
                background:
                  i < QUESTION.index - 1
                    ? "var(--brand-gold)"
                    : i === QUESTION.index - 1
                      ? "linear-gradient(90deg, var(--brand-gold-soft), var(--brand-accent))"
                      : "oklch(0.85 0.05 265 / 12%)",
                boxShadow: i <= QUESTION.index - 1 ? "0 0 8px oklch(0.78 0.16 75 / 50%)" : "none",
              }}
            />
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-border glass p-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-soft">Câu {String(QUESTION.index).padStart(2, "0")}/{String(QUESTION.total).padStart(2, "0")}</span>
          <h2 className="mt-2 text-pretty text-[19px] font-extrabold leading-snug text-foreground">
            {QUESTION.text}
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {QUESTION.options.map((o) => {
            const selected = o.correct
            return (
              <button
                key={o.key}
                type="button"
                aria-pressed={selected}
                className={`relative flex min-h-24 flex-col justify-between rounded-2xl border p-3.5 text-left transition-transform active:scale-[0.97] ${
                  selected
                    ? "border-emerald-400/70 text-foreground"
                    : "border-border glass text-foreground/90 hover:border-brand-accent/50"
                }`}
                style={
                  selected
                    ? {
                        background: "linear-gradient(145deg, oklch(0.55 0.16 155 / 35%), oklch(0.4 0.14 155 / 20%))",
                        boxShadow: "0 0 24px -6px oklch(0.72 0.18 155 / 65%)",
                      }
                    : undefined
                }
              >
                <span
                  className={`flex size-6 items-center justify-center rounded-lg text-[11px] font-black ${
                    selected ? "bg-emerald-400 text-[#04220f]" : "bg-brand-primary/40 text-brand-gold-soft"
                  }`}
                >
                  {selected ? <Check className="size-3.5" strokeWidth={3} /> : o.key}
                </span>
                <span className="text-[13px] font-semibold leading-snug">{o.label}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <span
            className="animate-breathe flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-black text-white"
            style={{
              background: "linear-gradient(120deg, oklch(0.6 0.18 155), oklch(0.5 0.16 165))",
              boxShadow: "0 0 30px -4px oklch(0.72 0.18 155 / 70%)",
            }}
          >
            <TrendingUp className="size-4" />
            +150 điểm
            <span className="text-brand-gold-soft">(thưởng tốc độ)</span>
          </span>
        </div>
      </div>
    </div>
  )
}
