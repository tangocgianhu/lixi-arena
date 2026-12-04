"use client"

import { useState } from "react"
import { CreateRoomScreen } from "./create-room-screen"
import { GuestLandingScreen } from "./guest-landing-screen"
import { QuizScreen } from "./quiz-screen"
import { ResultsScreen } from "./results-screen"

const SCREENS = [
  { id: "create", label: "1 · Tạo Phòng" },
  { id: "guest", label: "2 · Khách" },
  { id: "quiz", label: "3 · Quiz 60s" },
  { id: "results", label: "4 · Kết Quả" },
] as const

type ScreenId = (typeof SCREENS)[number]["id"]

export function DemoSwitcher() {
  const [screen, setScreen] = useState<ScreenId>("create")

  return (
    <div className="min-h-svh bg-background">
      <div className="sticky top-0 z-50 flex justify-center border-b border-border glass px-4 py-2.5">
        <div
          role="tablist"
          aria-label="Chuyển màn hình demo"
          className="flex items-center gap-1 rounded-full border border-border bg-background/40 p-1"
        >
          {SCREENS.map((s) => {
            const active = screen === s.id
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setScreen(s.id)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "text-white shadow-[0_4px_16px_-4px_oklch(0.44_0.19_25/70%)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={
                  active
                    ? { background: "linear-gradient(120deg, var(--brand-accent), var(--brand-primary))" }
                    : undefined
                }
              >
                {s.label}
              </button>
            )
          })}
        </div>
      </div>

      {screen === "create" && <CreateRoomScreen />}
      {screen === "guest" && <GuestLandingScreen />}
      {screen === "quiz" && <QuizScreen />}
      {screen === "results" && <ResultsScreen />}
    </div>
  )
}
