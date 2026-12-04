import { ArrowLeft } from "lucide-react"
import { Logo } from "./logo"

export function TopBar({ title }: { title: string }) {
  return (
    <header className="relative flex items-center gap-3 px-5 pt-6 pb-2">
      <button
        type="button"
        aria-label="Quay lại"
        className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border glass text-foreground/90 transition-colors hover:text-foreground active:scale-95"
      >
        <ArrowLeft className="size-5" />
      </button>

      <div className="flex flex-1 flex-col items-center">
        <Logo />
        <h1 className="mt-0.5 text-balance text-center text-[15px] font-bold leading-tight text-foreground">
          {title}
        </h1>
      </div>

      <div className="size-10 shrink-0" aria-hidden="true" />
    </header>
  )
}
