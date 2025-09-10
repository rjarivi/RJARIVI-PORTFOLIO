"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

export function ProfileCard() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="flex justify-center items-center min-h-screen p-8">
      <div
        className={cn(
          "relative group cursor-pointer",
          "bg-card/40 backdrop-blur-md border border-border rounded-3xl p-8",
          "hover:bg-card/60 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/20",
          "transition-all duration-700 ease-out",
          "hover:scale-105 hover:-translate-y-4",
          "max-w-sm w-full",
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <div className="relative z-10 text-center">
          <div className="relative mb-6">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-accent/20 group-hover:border-accent/50 transition-colors duration-500">
              <img
                src="/images/rj-portrait.png"
                alt="RJ ARIVI"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
            RJ ARIVI
          </h1>

          <p className="text-lg text-muted-foreground mb-6">Creative Graphic Designer</p>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Passionate about creating innovative visual experiences that tell compelling stories and connect with
              audiences.
            </p>

            <a
              href="https://www.linkedin.com/in/rjarivi"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 px-6 py-3 rounded-full",
                "bg-accent text-accent-foreground font-semibold",
                "hover:bg-accent/90 hover:scale-105 transform",
                "transition-all duration-300",
                isHovered && "animate-pulse",
              )}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
