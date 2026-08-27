"use client"

import React from "react"
import { cn } from "@/lib/utils"

export function extractYouTubeVideoId(url: string): string | null {
  if (!url) return null
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

interface YouTubeVideoProps {
  videoId: string
  title?: string
  className?: string
  autoPlay?: boolean
}

export function YouTubeVideo({
  videoId,
  title = "YouTube video player",
  className,
  autoPlay = true,
}: YouTubeVideoProps) {
  if (!videoId) return null

  return (
    <div className={cn("relative w-full aspect-video rounded-lg overflow-hidden bg-black", className)}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}${autoPlay ? "?autoplay=1" : ""}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute top-0 left-0 w-full h-full border-0"
      />
    </div>
  )
}
