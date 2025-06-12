"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export default function TopBar() {
  const [lang, setLang] = useState("he")

  useEffect(() => {
    const storedLang = localStorage.getItem("lang") || "he"
    setLang(storedLang)
    document.documentElement.lang = storedLang
  }, [])

  const toggleLang = () => {
    const newLang = lang === "he" ? "en" : "he"
    setLang(newLang)
    localStorage.setItem("lang", newLang)
    document.documentElement.lang = newLang
    location.reload()
  }

  return (
    <header className="border-b shadow-sm py-4 px-6 md:px-20 lg:px-32 bg-white">
      <div className="flex items-center justify-between text-blue-800 font-bold text-xl">
        <span>סמיח מזגנים</span>
        <div className="flex items-center gap-4 text-sm font-normal">
          <a
            href="https://wa.me/972525332401"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            📞 052-533-2401
          </a>
          <Button
            onClick={toggleLang}
            className="text-sm px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded"
          >
            🌐 {lang === "he" ? "English" : "עברית"}
          </Button>
        </div>
      </div>
    </header>
  )
}
