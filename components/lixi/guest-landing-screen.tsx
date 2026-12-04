import { ArrowRight, Download, Gift, ShieldCheck } from "lucide-react"
import { ConfettiBackground } from "./confetti-background"
import { RedEnvelope } from "./red-envelope"
import { ROOM } from "@/lib/mock-data"
import { formatVnd, initials } from "@/lib/format"

export function GuestLandingScreen() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <ConfettiBackground />

      <div className="relative mx-auto flex min-h-svh w-full max-w-md flex-col px-5 pb-8 pt-6">
        <div className="flex items-center gap-3 rounded-2xl border border-border glass p-3">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-black text-[#3a1a00] ring-2 ring-brand-gold/60"
            style={{ background: "linear-gradient(135deg, var(--brand-gold-soft), var(--brand-gold))" }}
          >
            {initials(ROOM.hostName)}
          </span>
          <p className="text-[13px] font-semibold leading-snug text-foreground/90">
            Bạn được <span className="font-extrabold text-brand-gold-soft">{ROOM.hostName}</span> mời tham gia{" "}
            <span className="font-extrabold text-foreground">Lì Xì Arena!</span>
          </p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8">
          <RedEnvelope />

          <div className="flex flex-col items-center gap-1">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Mã Phòng
            </span>
            <span
              className="text-6xl font-black tracking-tight text-transparent"
              style={{
                backgroundImage: "linear-gradient(120deg, var(--brand-gold-soft), var(--brand-gold))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                textShadow: "0 0 30px oklch(0.78 0.16 75 / 40%)",
              }}
            >
              {ROOM.code}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="cta-glow animate-breathe relative flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-[16px] font-extrabold text-white transition-transform active:scale-[0.98]"
          >
            Vào Phòng Chơi Ngay
            <ArrowRight className="size-5" />
          </button>

          <div
            className="flex items-start gap-3 rounded-2xl border border-brand-gold/40 p-4"
            style={{
              background: "linear-gradient(135deg, oklch(0.78 0.16 75 / 14%), oklch(0.44 0.19 25 / 14%))",
            }}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-gold-soft">
              <Gift className="size-5" />
            </span>
            <p className="text-[13px] font-medium leading-snug text-foreground/90">
              Lần đầu tham gia? Mở tài khoản eKYC để nhận thêm{" "}
              <span className="font-extrabold text-brand-gold-soft">{formatVnd(ROOM.newUserBonus)}đ lộc chào mừng</span>
            </p>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-border glass py-4 text-[15px] font-bold text-foreground transition-colors hover:border-brand-gold/50 active:scale-[0.98]"
          >
            <Download className="size-5 text-brand-gold-soft" />
            Mở tài khoản trong 3 phút
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] font-medium text-muted-foreground">
          <ShieldCheck className="size-3.5 text-brand-gold-soft/70" />
          Tiền thưởng được chuyển ngay sau khi kết thúc phòng
        </div>
      </div>
    </div>
  )
}
