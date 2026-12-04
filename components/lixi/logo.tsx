export function Logo() {
  return (
    <div className="flex items-center gap-1.5">
      <span
        aria-hidden="true"
        className="flex size-6 items-center justify-center rounded-lg text-[11px] font-black text-white"
        style={{ background: "linear-gradient(135deg, var(--brand-accent), var(--brand-primary))" }}
      >
        LX
      </span>
      <span className="text-sm font-extrabold tracking-tight text-foreground">
        Lì Xì <span className="text-brand-gold-soft">Arena</span>
      </span>
    </div>
  )
}
