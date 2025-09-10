"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface FeaturedWork {
  id: number
  title: string
  category: string
  image: string
  description: string
}

const featuredWorks: FeaturedWork[] = [
  {
    id: 1,
    title: "Brand Identity Design",
    category: "Branding",
    image: "/modern-brand-identity.png",
    description: "Complete brand identity package with logo, colors, and guidelines",
  },
  {
    id: 2,
    title: "Digital Campaign",
    category: "Digital",
    image: "/digital-marketing-campaign-design.jpg",
    description: "Multi-platform digital marketing campaign with engaging visuals",
  },
  {
    id: 3,
    title: "Web Interface",
    category: "UI/UX",
    image: "/modern-web-interface-design.jpg",
    description: "Clean and intuitive web interface with smooth interactions",
  },
]

export function FeaturedWorks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div className="w-full max-w-6xl mx-auto px-6 mt-16">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-2">Featured Works</h3>
        <p className="text-muted-foreground">Some of my recent creative projects</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredWorks.map((work, index) => (
          <div
            key={work.id}
            className={cn(
              "group relative cursor-pointer",
              "bg-card/30 backdrop-blur-sm border border-border rounded-2xl overflow-hidden",
              "hover:bg-card/60 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/20",
              "transition-all duration-700 ease-out",
              "hover:scale-105 hover:-translate-y-4",
            )}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{
              animationDelay: `${index * 200}ms`,
            }}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={work.image || "/placeholder.svg"}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-white bg-accent px-2 py-1 rounded-full">
                  {work.category}
                </span>
              </div>
              <h4 className="font-bold text-lg text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                {work.title}
              </h4>
              <p className="text-sm text-muted-foreground line-clamp-2">{work.description}</p>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-accent/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        ))}
      </div>
    </div>
  )
}
