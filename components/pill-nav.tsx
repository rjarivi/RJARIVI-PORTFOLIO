"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { ArrowUp } from "lucide-react"

interface NavItem {
  label: string
  href: string
}

interface PillNavProps {
  items: NavItem[]
  activeHref: string
  className?: string
}

export function PillNav({ items, activeHref, className }: PillNavProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (!mounted) return null

  return (
    <nav
      className={cn(
        "fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50",
        "bg-black/90 backdrop-blur-md border border-red-500/20 rounded-full px-2 py-2",
        "shadow-lg shadow-black/20",
        className,
      )}
    >
      <div className="flex items-center">
        <a 
          href="/"
          className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mr-4 overflow-hidden hover:bg-red-600 transition-colors duration-300"
        >
          <img src="/images/rj-logo.jpeg" alt="RJ ARIVI Logo" className="w-full h-full object-cover" />
        </a>

        <ul className="flex items-center space-x-8 px-4">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  "relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  "hover:text-white",
                  activeHref === item.href ? "text-white" : "text-gray-300 hover:text-white",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={scrollToTop}
          className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center ml-4 hover:bg-red-600 transition-colors duration-300"
        >
          <ArrowUp className="w-6 h-6 text-white" />
        </button>
      </div>
    </nav>
  )
}
