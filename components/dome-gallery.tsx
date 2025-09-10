"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface Project {
  id: number
  title: string
  category: string
  image: string
  description: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Design",
    category: "Digital",
    image: "/modern-ecommerce-design-graphics.jpg",
    description: "Creative graphics for Amazon and Flipkart product listings",
  },
  {
    id: 2,
    title: "Crypto Social Media",
    category: "Social",
    image: "/cryptocurrency-social-media-graphics.jpg",
    description: "Engaging social media designs for crypto and blockchain projects",
  },
  {
    id: 3,
    title: "Web3 Creatives",
    category: "Digital",
    image: "/web3-blockchain-creative-designs.jpg",
    description: "Innovative designs for Web3 and blockchain platforms",
  },
  {
    id: 4,
    title: "Video Production",
    category: "Video",
    image: "/video-editing-motion-graphics.jpg",
    description: "Motion graphics and video editing for various projects",
  },
  {
    id: 5,
    title: "Photography",
    category: "Photo",
    image: "/creative-photography-portfolio.jpg",
    description: "Creative photography showcasing unique perspectives",
  },
  {
    id: 6,
    title: "Movie Posters",
    category: "Print",
    image: "/movie-poster-fan-art-design.jpg",
    description: "Fan-made movie poster designs with cinematic appeal",
  },
]

export function DomeGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showAll, setShowAll] = useState(false)
  const displayedProjects = showAll ? projects : projects.slice(0, 4)

  return (
    <div className="relative w-full max-w-6xl mx-auto p-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-foreground mb-4">Featured Works</h2>
        <p className="text-muted-foreground text-lg">Explore my creative journey through design</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {displayedProjects.map((project, index) => (
          <div
            key={project.id}
            className={cn(
              "group relative cursor-pointer",
              "bg-card/30 backdrop-blur-sm border border-border rounded-2xl overflow-hidden",
              "hover:bg-card/60 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/20",
              "transition-all duration-700 ease-out",
              "hover:scale-105 hover:-translate-y-4",
            )}
            onClick={() => setSelectedProject(project)}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-white bg-accent px-2 py-1 rounded-full">
                  {project.category}
                </span>
              </div>
              <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-accent/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        ))}
      </div>

      {!showAll && (
        <div className="text-center">
          <button
            onClick={() => setShowAll(true)}
            className="px-8 py-3 bg-accent text-white rounded-full font-semibold hover:bg-accent/90 transition-colors duration-300 hover:scale-105 transform"
          >
            Show More Works
          </button>
        </div>
      )}

      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] overflow-hidden rounded-t-2xl">
              <img
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-white bg-accent px-3 py-1 rounded-full">
                  {selectedProject.category}
                </span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  ✕
                </button>
              </div>
              <h3 className="font-bold text-2xl text-foreground mb-4">{selectedProject.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
