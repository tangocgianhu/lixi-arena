"use client"

import { Sparkles, PenLine, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Source = "ai" | "host"

const OPTIONS: {
  id: Source
  title: string
  subtext: string
  icon: typeof Sparkles
}[] = [
  {
    id: "ai",
    title: "Tự động tạo câu hỏi",
    subtext: "Hệ thống sinh 5 câu hỏi theo trend Tết",
    icon: Sparkles,
  },
  {
    id: "host",
    title: "Host tự soạn câu hỏi",
    subtext: "Nhập bộ câu đố riêng cho nhóm",
    icon: PenLine,
  },
]

export function QuizSource({
  value,
  onChange,
}: {
  value: Source
  onChange: (s: Source) => void
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1 text-sm font-semibold text-foreground/90">
        Nguồn câu hỏi Quiz
      </legend>

      <div className="flex flex-col gap-2.5">
        {OPTIONS.map((opt) => {
          const active = value === opt.id
          const Icon = opt.icon
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              aria-pressed={active}
              className={cn(
                "relative flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all active:scale-[0.99]",
                active
                  ? "border-brand-gold/60 bg-primary/20 shadow-[0_0_26px_-10px_var(--brand-accent)]"
                  : "border-border glass hover:border-brand-accent/50",
              )}
            >
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                  active
                    ? "bg-brand-gold/20 text-brand-gold-soft"
                    : "bg-secondary text-muted-foreground",
                )}
              >
                <Icon className="size-5" />
              </span>

              <span className="flex-1">
                <span className="block text-[15px] font-bold text-foreground">
                  {opt.title}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {opt.subtext}
                </span>
              </span>

              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  active
                    ? "border-brand-gold bg-brand-gold text-black"
                    : "border-border",
                )}
              >
                {active && <Check className="size-3" strokeWidth={3.5} />}
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
