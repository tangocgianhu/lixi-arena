import { Coins } from "lucide-react"

export function RedEnvelope() {
  return (
    <div className="relative flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute size-52 rounded-full blur-2xl"
        style={{ background: "radial-gradient(circle, oklch(0.62 0.22 25 / 55%), transparent 65%)" }}
      />

      <div
        className="relative flex h-48 w-36 flex-col items-center justify-center rounded-3xl border border-brand-gold/50"
        style={{
          background: "linear-gradient(160deg, #c81e2c, #8f0f1c)",
          boxShadow:
            "0 20px 50px -12px oklch(0.62 0.22 25 / 70%), 0 0 40px -6px oklch(0.78 0.16 75 / 45%), inset 0 1px 0 oklch(1 0 0 / 25%)",
        }}
      >
        <div
          className="flex size-16 items-center justify-center rounded-full border-2 border-brand-gold-soft/70"
          style={{
            background: "radial-gradient(circle at 35% 30%, var(--brand-gold-soft), var(--brand-gold))",
            boxShadow: "0 0 24px oklch(0.78 0.16 75 / 70%)",
          }}
        >
          <Coins className="size-8 text-[#8f0f1c]" strokeWidth={2.5} />
        </div>

        <div className="absolute inset-x-5 top-6 h-px bg-brand-gold-soft/40" />
        <p className="absolute bottom-5 text-xs font-bold uppercase tracking-widest text-brand-gold-soft/90">
          Lì Xì
        </p>
      </div>
    </div>
  )
}
