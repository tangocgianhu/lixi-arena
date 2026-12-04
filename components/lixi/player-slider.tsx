"use client"

import { Users } from "lucide-react"

const MIN = 2
const MAX = 10

export function PlayerSlider({
  value,
  onChange,
}: {
  value: number
  onChange: (n: number) => void
}) {
  const pct = ((value - MIN) / (MAX - MIN)) * 100

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm font-semibold text-foreground/90">
          <Users className="size-4 text-brand-gold" />
          Số người chơi tối đa
        </label>
        <span className="flex items-center gap-1 rounded-lg bg-primary/25 px-2.5 py-1 text-sm font-bold tabular-nums text-foreground">
          {value}
          <span className="text-xs font-medium text-muted-foreground">người</span>
        </span>
      </div>

      <div className="relative flex h-6 items-center">
        <div className="absolute inset-x-0 h-2 rounded-full bg-secondary" />
        <div
          className="absolute h-2 rounded-full"
          style={{
            width: `${pct}%`,
            background:
              "linear-gradient(90deg, var(--brand-accent), var(--brand-gold))",
          }}
        />
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={1}
          value={value}
          onChange={(e) => onChange(Number.parseInt(e.target.value, 10))}
          aria-label="Số lượng người chơi tối đa"
          className="absolute inset-x-0 h-6 w-full cursor-pointer appearance-none bg-transparent
            [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand-gold [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_16px_-2px_var(--brand-gold)]
            [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand-gold [&::-moz-range-thumb]:bg-white"
        />
      </div>

      <div className="flex justify-between text-xs font-medium text-muted-foreground">
        <span>{MIN}</span>
        <span>{MAX}</span>
      </div>
    </div>
  )
}
