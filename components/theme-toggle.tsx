"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={theme === "dark"}
        onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
      />
      <div className="relative w-11 h-6 bg-accent/20 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/30 dark:peer-focus:ring-accent/30 rounded-full peer dark:bg-accent/30 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-accent/50 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-accent/60 peer-checked:bg-accent shadow-lg shadow-accent/20"></div>
      <span className="ml-3 text-lg font-medium text-foreground drop-shadow-sm">{theme === "dark" ? "🌙" : "☀️"}</span>
    </label>
  )
}
