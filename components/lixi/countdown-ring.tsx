"use client"

import { useEffect, useState } from "react"

const TOTAL = 60

export function CountdownRing() {
  const [seconds, setSeconds] = useState(42)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => (s <= 1 ? TOTAL : s - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const size = 60
  const stroke = 5
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const progress = seconds / TOTAL
  const dashoffset = circumference * (1 - progress)
  const label = `00:${String(seconds).padStart(2, "0")}`
  const low = seconds <= 10

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="oklch(0.85 0.05 265 / 12%)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={low ? "var(--brand-gold)" : "url(#ringGrad)"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          style={{
            transition: "stroke-dashoffset 1s linear",
            filter: "drop-shadow(0 0 6px oklch(0.78 0.16 75 / 60%))",
          }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-gold-soft)" />
            <stop offset="100%" stopColor="var(--brand-accent)" />
          </linearGradient>
        </defs>
      </svg>
      <span
        className={`absolute text-[15px] font-black tabular-nums ${low ? "text-brand-gold-soft" : "text-foreground"}`}
        aria-label={`Còn lại ${seconds} giây`}
      >
        {label}
      </span>
    </div>
  )
}
