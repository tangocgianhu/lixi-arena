"use client"

import { useState } from "react"
import { QrCode } from "lucide-react"
import { TopBar } from "./top-bar"
import { FundInput } from "./fund-input"
import { PlayerSlider } from "./player-slider"
import { QuizSource } from "./quiz-source"
import { DistributionToggle } from "./distribution-toggle"
import { HighlightBox } from "./highlight-box"
import { ROOM } from "@/lib/mock-data"

export function CreateRoomScreen() {
  const [fund, setFund] = useState(ROOM.pool)
  const [players, setPlayers] = useState(6)
  const [quizSource, setQuizSource] = useState<"ai" | "host">("ai")
  const [ranked, setRanked] = useState(true)

  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 size-72 rounded-full bg-brand-accent/30 blur-[90px]" />
        <div className="absolute -right-20 top-40 size-64 rounded-full bg-brand-gold/20 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 size-80 -translate-x-1/2 translate-y-1/3 rounded-full bg-brand-primary/40 blur-[100px]" />
      </div>

      <div className="relative mx-auto flex min-h-svh w-full max-w-md flex-col">
        <TopBar title="Tạo Phòng Lì Xì Đấu Trí" />

        <main className="flex-1 px-5 pb-40 pt-4">
          <section className="flex flex-col gap-6 rounded-3xl border border-border glass p-5 shadow-[0_20px_60px_-30px_oklch(0.44_0.19_25)]">
            <FundInput value={fund} onChange={setFund} />
            <div className="h-px bg-border" />
            <PlayerSlider value={players} onChange={setPlayers} />
            <div className="h-px bg-border" />
            <QuizSource value={quizSource} onChange={setQuizSource} />
            <div className="h-px bg-border" />
            <DistributionToggle checked={ranked} onChange={setRanked} />
          </section>

          <div className="mt-5">
            <HighlightBox floor={ROOM.floorPerPlayer} />
          </div>
        </main>

        <div className="pointer-events-none fixed inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-md px-5 pb-6 pt-8">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/90 to-transparent"
            />
            <button
              type="button"
              className="cta-glow animate-breathe pointer-events-auto relative flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-[16px] font-extrabold text-white transition-transform active:scale-[0.98]"
            >
              <QrCode className="size-5" />
              Tạo Mã QR Phòng Game
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
