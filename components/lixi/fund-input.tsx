"use client"

import { Coins } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatVnd } from "@/lib/format"

const PRESETS = [
  { label: "100k", value: 100000 },
  { label: "200k", value: 200000 },
  { label: "500k", value: 500000 },
]

export function FundInput({
  value,
  onChange,
}: {
  value: number
  onChange: (n: number) => void
}) {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-sm font-semibold text-foreground/90">
        <Coins className="size-4 text-brand-gold" />
        Tổng quỹ Lì Xì (VND)
      </label>

      <div className="relative">
        <input
          inputMode="numeric"
          value={value ? formatVnd(value) : ""}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "")
            onChange(digits ? Number.parseInt(digits, 10) : 0)
          }}
          placeholder="0"
          className="w-full rounded-2xl border border-border glass px-4 py-4 pr-14 text-2xl font-bold tabular-nums text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand-gold/60"
          aria-label="Tổng quỹ Lì Xì tính bằng VND"
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground">
          ₫
        </span>
      </div>

      <div className="flex gap-2.5">
        {PRESETS.map((p) => {
          const active = value === p.value
          return (
            <button
              key={p.value}
              type="button"
              onClick={() => onChange(p.value)}
              className={cn(
                "flex-1 rounded-xl border py-2.5 text-sm font-bold transition-all active:scale-95",
                active
                  ? "border-brand-gold/70 bg-brand-gold/15 text-brand-gold-soft shadow-[0_0_20px_-8px_var(--brand-gold)]"
                  : "border-border glass text-foreground/80 hover:border-brand-gold/40",
              )}
            >
              {p.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
