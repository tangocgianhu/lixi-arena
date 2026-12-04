// Sample data for the clickable prototype. Names are fictional.

export const ROOM = {
  code: "8888",
  hostName: "Thần Tài",
  pool: 200000,
  floorPerPlayer: 10000,
  newUserBonus: 30000,
}

export type Player = {
  id: string
  name: string
  score: number
  color: string
}

export const PLAYERS: Player[] = [
  { id: "p1", name: "Bảo Ngọc", score: 760, color: "var(--brand-gold)" },
  { id: "p2", name: "An Nhiên", score: 620, color: "oklch(0.72 0.02 265)" },
  { id: "p3", name: "Minh Quân", score: 580, color: "oklch(0.58 0.12 50)" },
  { id: "p4", name: "Thu Lan", score: 450, color: "oklch(0.55 0.18 340)" },
  { id: "p5", name: "Hải Đăng", score: 300, color: "oklch(0.55 0.16 210)" },
  { id: "p6", name: "Khánh Vy", score: 180, color: "oklch(0.55 0.14 150)" },
]

export const QUESTION = {
  index: 3,
  total: 5,
  text: "Trend mạng xã hội nào đang được giới trẻ chơi nhiều nhất dịp Tết này?",
  options: [
    { key: "A", label: "Điệu nhảy “Xúc Xắc Xúc Xẻ” remix", correct: false },
    { key: "B", label: "Chúc Tết bằng filter AI", correct: true },
    { key: "C", label: "Thử thách gói bánh chưng 60 giây", correct: false },
    { key: "D", label: "Hát vọng cổ Tết cover", correct: false },
  ],
}
