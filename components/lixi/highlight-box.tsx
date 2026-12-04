import { Gift } from "lucide-react"
import { formatVnd } from "@/lib/format"

export function HighlightBox({ floor }: { floor: number }) {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl border border-brand-gold/40 p-4"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.78 0.16 75 / 14%), oklch(0.44 0.19 25 / 12%))",
      }}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-gold-soft">
        <Gift className="size-5" />
      </span>
      <div className="flex-1">
        <p className="text-xs font-medium uppercase tracking-wide text-brand-gold-soft/80">
          Lộc Sàn Tối Thiểu
        </p>
        <p className="text-[15px] font-extrabold text-foreground">
          {formatVnd(floor)} VND<span className="text-sm font-semibold text-muted-foreground">/người</span>
        </p>
      </div>
    </div>
  )
}
