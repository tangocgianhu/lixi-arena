// Fixed positions (not Math.random) so server and client markup match.
const CONFETTI = [
  { left: 8, top: 12, size: 8, rot: 20, delay: 0, gold: true },
  { left: 22, top: 30, size: 6, rot: 60, delay: 0.6, gold: false },
  { left: 40, top: 8, size: 10, rot: 12, delay: 1.2, gold: true },
  { left: 58, top: 22, size: 7, rot: 45, delay: 0.3, gold: true },
  { left: 74, top: 10, size: 9, rot: 75, delay: 0.9, gold: false },
  { left: 88, top: 26, size: 6, rot: 30, delay: 1.5, gold: true },
  { left: 14, top: 52, size: 7, rot: 50, delay: 0.4, gold: true },
  { left: 33, top: 66, size: 9, rot: 15, delay: 1.1, gold: false },
  { left: 52, top: 58, size: 6, rot: 80, delay: 0.8, gold: true },
  { left: 68, top: 72, size: 8, rot: 25, delay: 0.2, gold: true },
  { left: 84, top: 60, size: 7, rot: 55, delay: 1.4, gold: false },
  { left: 6, top: 82, size: 9, rot: 40, delay: 0.7, gold: true },
  { left: 46, top: 88, size: 6, rot: 65, delay: 1.3, gold: true },
  { left: 78, top: 90, size: 8, rot: 18, delay: 0.5, gold: false },
  { left: 94, top: 46, size: 7, rot: 70, delay: 1.0, gold: true },
]

export function ConfettiBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-24 -top-24 size-72 rounded-full bg-brand-accent/40 blur-[90px]" />
      <div className="absolute -right-20 top-1/3 size-64 rounded-full bg-brand-gold/25 blur-[90px]" />
      <div className="absolute bottom-0 left-1/2 size-80 -translate-x-1/2 translate-y-1/3 rounded-full bg-brand-primary/50 blur-[100px]" />

      {CONFETTI.map((c, i) => (
        <span
          key={i}
          className="absolute block animate-confetti rounded-[2px]"
          style={{
            left: `${c.left}%`,
            top: `${c.top}%`,
            width: `${c.size}px`,
            height: `${c.size * 1.6}px`,
            transform: `rotate(${c.rot}deg)`,
            animationDelay: `${c.delay}s`,
            background: c.gold
              ? "linear-gradient(135deg, var(--brand-gold-soft), var(--brand-gold))"
              : "linear-gradient(135deg, #fff6, #fff1)",
            boxShadow: c.gold ? "0 0 8px oklch(0.78 0.16 75 / 60%)" : "none",
          }}
        />
      ))}
    </div>
  )
}
