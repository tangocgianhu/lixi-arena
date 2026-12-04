import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-plus-jakarta",
})

export const metadata: Metadata = {
  title: "Lì Xì Arena",
  description: "Prototype phòng quiz lì xì: người chơi đấu trí, quỹ lì xì được chia theo điểm số.",
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0f1424",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`dark ${plusJakarta.variable}`}>
      <body className="font-sans antialiased bg-background">{children}</body>
    </html>
  )
}
