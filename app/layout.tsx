import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import TopBar from "@/components/top-bar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "סמיח מזגנים – תיקון והתקנת מזגני רכב",
  description: "שירות מהיר, אמין ומקצועי בכל הארץ לרכב פרטי, אוטובוסים וציוד כבד.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${inter.className} bg-white text-gray-900 min-h-screen`}>
        <TopBar />
        <main className="min-h-[calc(100vh-140px)] px-4 md:px-20 py-6">
          {children}
        </main>
        <footer className="border-t py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} סמיח מזגנים | כל הזכויות שמורות
        </footer>
      </body>
    </html>
  )
}
