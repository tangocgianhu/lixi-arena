"use client"

import { Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

export function DistributionToggle({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-border glass p-3.5">
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors",
          checked ? "bg-brand-gold/20 text-brand-gold-soft" : "bg-secondary text-muted-foreground",
        )}
      >
        <Trophy className="size-5" />
      </span>

      <div className="flex-1">
        <p className="text-[15px] font-bold text-foreground">Cơ chế chia tiền</p>
        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
          Chia theo điểm số (xếp hạng)
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label="Bật cơ chế thi đấu xếp hạng"
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full border transition-colors",
          checked
            ? "border-brand-gold/50 bg-primary shadow-[0_0_18px_-6px_var(--brand-gold)]"
            : "border-border bg-secondary",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-5 rounded-full bg-white transition-all duration-200",
            checked ? "left-[26px]" : "left-0.5"
          )}
        />
      </button>
    </div>
  )
}
