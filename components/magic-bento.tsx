"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface WorkExperience {
  title: string
  company: string
  duration: string
  location: string
  type: string
  months: number
  description: string
}

const workExperiences: WorkExperience[] = [
  {
    title: "Graphic Designer & Video Editor",
    company: "Wings",
    duration: "May 2022 - Apr 2024",
    location: "Bengaluru, Karnataka, India",
    type: "Full-time · Remote",
    months: 24,
    description:
      "Designed and produced a wide range of visual content, including graphics for e-commerce platforms (Amazon, Flipkart, Myntra) and social media channels. Created and edited video content for YouTube, enhancing brand presence and audience engagement. Contributed to the visual identity for gaming-related projects and collaborated with cross-functional teams to align visual content with marketing and business goals.",
  },
  {
    title: "Graphic Designer",
    company: "GoodGame1 (GG1)",
    duration: "Jun 2021 - Jan 2022",
    location: "Chennai, Tamil Nadu, India",
    type: "Full-time · Hybrid",
    months: 8,
    description:
      "Designed key visuals for esports events, including posters and promotional materials. Created professional presentations and graphics for investor decks. Produced engaging visual content for social media platforms.",
  },
  {
    title: "Graphic Designer",
    company: "Ultimate E",
    duration: "Oct 2020 - Mar 2021",
    location: "Chennai, Tamil Nadu, India",
    type: "Full-time · Remote",
    months: 6,
    description:
      "Developed branding elements for esports events, including event logos. Designed and created custom stream overlays to enhance live broadcasts. Produced announcement posters for events and partnerships.",
  },
  {
    title: "GD & Comm Coordinator",
    company: "SkyEsports",
    duration: "Sep 2019 - Apr 2020",
    location: "Chennai, Tamil Nadu, India",
    type: "Full-time · On-site",
    months: 8,
    description:
      "Created and edited various visual assets, including event stream overlays and promotional graphics. Supported on-site partner events and live streams (e.g., Rivals Mobile Game Stall at IIT/SRM, Delhi Dreamhack '19). Assisted with community management by coordinating with teams and managing communications for events. Actively participated in competitive gaming, leveraging a deep understanding of the gaming community.",
  },
  {
    title: "Graphic Designer Intern",
    company: "Surprise Machi",
    duration: "Mar 2019 - Aug 2019",
    location: "Chennai, Tamil Nadu, India",
    type: "Internship · On-site",
    months: 6,
    description:
      "Worked as a graphic design intern, applying creative and technical skills to support the team's visual content needs. Assisted with the creation of various graphic design projects.",
  },
]

export function MagicBento() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [selectedExperience, setSelectedExperience] = useState<WorkExperience | null>(null)

  const getGridSize = (months: number) => {
    if (months >= 20) return "col-span-2"
    if (months >= 12) return "col-span-2"
    if (months >= 8) return "col-span-1"
    return "col-span-1"
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto p-6">
        {workExperiences.map((experience, index) => (
          <div
            key={index}
            className={cn(
              "relative group cursor-pointer h-48",
              "bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6",
              "hover:bg-card/80 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/20",
              "transition-all duration-500 ease-out",
              "hover:scale-105 hover:-translate-y-2",
              "flex flex-col justify-between",
              getGridSize(experience.months),
            )}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => setSelectedExperience(experience)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col h-full">
            <div className="flex-1">
              <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                {experience.title}
              </h3>
              <p className="text-accent font-semibold mb-1">{experience.company}</p>
              <p className="text-sm text-muted-foreground mb-2">{experience.duration}</p>
              <p className="text-xs text-muted-foreground mb-3">{experience.location}</p>
              <p className="text-xs text-muted-foreground">{experience.type}</p>
            </div>
            </div>

            <div className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedExperience && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card/95 backdrop-blur-md border border-border rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl shadow-accent/10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {selectedExperience.title}
                </h2>
                <p className="text-accent text-xl font-semibold mb-1">
                  {selectedExperience.company}
                </p>
              </div>
              <button
                onClick={() => setSelectedExperience(null)}
                className="p-2 hover:bg-muted/50 rounded-full transition-colors duration-200"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-1">Duration</h3>
                  <p className="text-foreground">{selectedExperience.duration}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-1">Location</h3>
                  <p className="text-foreground">{selectedExperience.location}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-1">Employment Type</h3>
                  <p className="text-foreground">{selectedExperience.type}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-1">Duration (Months)</h3>
                  <p className="text-foreground">{selectedExperience.months} months</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-3">Description</h3>
                <p className="text-foreground leading-relaxed text-base">
                  {selectedExperience.description}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/30">
              <button
                onClick={() => setSelectedExperience(null)}
                className="w-full px-6 py-3 bg-accent/90 text-accent-foreground rounded-full font-semibold hover:bg-accent hover:scale-105 hover:shadow-lg hover:shadow-accent/25 transform transition-all duration-300 border border-accent/20 uppercase tracking-wide"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
