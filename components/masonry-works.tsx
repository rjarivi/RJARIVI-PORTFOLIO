"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ExternalLink } from "lucide-react"

interface Work {
  id: number
  title: string
  category: string
  image: string
  description: string
  year: string
  behanceUrl: string
}

// Dynamic work data based on your Works folder structure
const works: Work[] = [
  // E-commerce Works
  {
    id: 1,
    title: "E-commerce Product Thumbnails",
    category: "E-commerce",
    image: "/Works/Ecomm/A+ BannersArtboard 1 copy.jpg",
    description: "Professional product thumbnails and A+ content banners for e-commerce platforms including Amazon, Flipkart, and other marketplaces.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 2,
    title: "Headphone Branding Design",
    category: "E-commerce",
    image: "/Works/Ecomm/Branding-Shubman-New-Headphones.jpg",
    description: "Brand identity and product photography for premium headphone collection featuring celebrity collaboration.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 3,
    title: "Product Collage Design",
    category: "E-commerce",
    image: "/Works/Ecomm/Collage-7-Collage-WHT.jpg",
    description: "Creative product collage showcasing multiple items in an engaging visual format for e-commerce listings.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 4,
    title: "Dual Mic Headphones",
    category: "E-commerce",
    image: "/Works/Ecomm/Flobuds-335-2-Dual-Mics-BLK.jpg",
    description: "Product photography and design for dual microphone headphone series with premium black finish.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 5,
    title: "Hypebuds Product Thumbnails",
    category: "E-commerce",
    image: "/Works/Ecomm/Hypebuds-Offline-PDF-ThumbnailsThumbnail Grey 5.jpg",
    description: "Professional product thumbnails for Hypebuds offline collection with clean, minimalist design approach.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 6,
    title: "Phantom Series Thumbnails",
    category: "E-commerce",
    image: "/Works/Ecomm/Phantom Thumbnails (revamp) BLKPlaytime.jpg",
    description: "Revamped product thumbnails for Phantom headphone series highlighting playtime and gaming features.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 7,
    title: "Game Mode Headphones",
    category: "E-commerce",
    image: "/Works/Ecomm/Phantom Thumbnails (revamp) WHTGame Mode.jpg",
    description: "White variant product design showcasing gaming mode features with clean, modern aesthetic.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 8,
    title: "Wings Hypebuds Collection",
    category: "E-commerce",
    image: "/Works/Ecomm/Wings-Hypebuds225-Thumbnails6.jpg",
    description: "Complete product line thumbnails for Wings Hypebuds series with consistent branding and visual identity.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },

  // Ad Creatives
  {
    id: 9,
    title: "Freedom Sale Campaign",
    category: "Advertising",
    image: "/Works/Ad Creatives/Freedom-Sale-V1-(1200X1200).jpg",
    description: "High-impact advertising campaign for Freedom Sale featuring bold typography and compelling visuals.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 10,
    title: "Flobuds Instagram Ads",
    category: "Advertising",
    image: "/Works/Ad Creatives/Flobuds-200IG-POST[1080x1080]-V1_2.jpg",
    description: "Instagram advertising creatives for Flobuds product line with engaging social media optimized design.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 11,
    title: "F300 Gaming Ads",
    category: "Advertising",
    image: "/Works/Ad Creatives/F300-G-ADS-V2-(800X1000).jpg",
    description: "Gaming-focused advertising creatives for F300 series targeting gaming community and enthusiasts.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },

  // Social Media
  {
    id: 12,
    title: "Social Media Graphics",
    category: "Social Media",
    image: "/Works/Social/340-Social-Media-S3IG-Post[1080x1080].jpg",
    description: "Creative social media posts and stories designed for various platforms with engaging visual content.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 13,
    title: "Instagram Story Design",
    category: "Social Media",
    image: "/Works/Social/340-Social-Media-S3IG-Story[1080x1920].jpg",
    description: "Vertical format Instagram stories with dynamic layouts and mobile-optimized design elements.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 14,
    title: "Creative Social Posts",
    category: "Social Media",
    image: "/Works/Social/Caught Red Handed Laptop-V2-Titlecase.jpg",
    description: "Innovative social media graphics with creative typography and engaging visual storytelling.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 15,
    title: "Green With Envy Design",
    category: "Social Media",
    image: "/Works/Social/Green With Envy-V1.jpg",
    description: "Bold and vibrant social media design with striking color combinations and modern aesthetics.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 16,
    title: "Shape of You Design",
    category: "Social Media",
    image: "/Works/Social/Shape of You[1080x1350].jpg",
    description: "Creative social media design inspired by music with elegant typography and visual elements.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },

  // Random Artworks
  {
    id: 17,
    title: "Abstract Digital Art",
    category: "Digital Art",
    image: "/Works/Random Artworks/abstarct.jpg",
    description: "Experimental abstract digital artwork exploring color, form, and digital medium possibilities.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 18,
    title: "Calm Digital Painting",
    category: "Digital Art",
    image: "/Works/Random Artworks/Calm.png",
    description: "Serene digital painting capturing peaceful moments with soft colors and gentle composition.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 19,
    title: "Comic Style Portrait",
    category: "Digital Art",
    image: "/Works/Random Artworks/Comic rajini.png",
    description: "Dynamic comic-style portrait with bold lines and vibrant colors showcasing artistic versatility.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 20,
    title: "Dark Love Artwork",
    category: "Digital Art",
    image: "/Works/Random Artworks/Dark love.png",
    description: "Emotional digital artwork exploring themes of love and darkness with dramatic visual storytelling.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 21,
    title: "Pepe Married Design",
    category: "Digital Art",
    image: "/Works/Random Artworks/FinalPepeMarried.png",
    description: "Creative character design featuring Pepe in a wedding theme with playful and humorous elements.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 22,
    title: "Halloween Gift Art",
    category: "Digital Art",
    image: "/Works/Random Artworks/Halloween Gift.png",
    description: "Spooky Halloween-themed digital artwork with festive elements and seasonal color palette.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 23,
    title: "Neon Guardian Art",
    category: "Digital Art",
    image: "/Works/Random Artworks/random guardian neon.jpg",
    description: "Futuristic neon-themed digital art with glowing effects and cyberpunk aesthetic elements.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 24,
    title: "Rise Digital Art",
    category: "Digital Art",
    image: "/Works/Random Artworks/rise.png",
    description: "Inspirational digital artwork with uplifting themes and motivational visual elements.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 25,
    title: "Romance Digital Art",
    category: "Digital Art",
    image: "/Works/Random Artworks/Shringaara_Romance.png",
    description: "Romantic digital artwork with traditional Indian art influences and contemporary design elements.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 26,
    title: "Sithi Chapter Art",
    category: "Digital Art",
    image: "/Works/Random Artworks/Sithi - chap 1.png",
    description: "Narrative digital artwork for Sithi chapter series with storytelling and character development focus.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 27,
    title: "Striking Beams Art",
    category: "Digital Art",
    image: "/Works/Random Artworks/Striking beams.png",
    description: "Dynamic digital artwork featuring striking light beams and dramatic lighting effects.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 28,
    title: "Surprise Artwork",
    category: "Digital Art",
    image: "/Works/Random Artworks/Surprise.png",
    description: "Playful digital artwork with surprise elements and whimsical design approach.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 29,
    title: "Thalapathy Vijay Portrait",
    category: "Digital Art",
    image: "/Works/Random Artworks/Thalapathy vijay i.jpg",
    description: "Digital portrait of Thalapathy Vijay with realistic rendering and artistic interpretation.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
  {
    id: 30,
    title: "Venky Digital Painting",
    category: "Digital Art",
    image: "/Works/Random Artworks/Venky Digital painting.jpg",
    description: "Detailed digital painting showcasing advanced digital art techniques and realistic rendering.",
    year: "2023",
    behanceUrl: "https://www.behance.net/rjarivi",
  },

  // Collaboration
  {
    id: 31,
    title: "Wings x Godlike Collaboration",
    category: "Collaboration",
    image: "/Works/WIngsxGodlike-Collab.png",
    description: "Special collaboration project between Wings and Godlike featuring unique design elements and brand integration.",
    year: "2024",
    behanceUrl: "https://www.behance.net/rjarivi",
  },
]

export function MasonryWorks() {
  const [selectedWork, setSelectedWork] = useState<Work | null>(null)

  return (
    <div className="relative w-full px-4 sm:px-6 lg:px-8">
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-6 space-y-6">
        {works.map((work, index) => (
          <div
            key={work.id}
            className={cn(
              "break-inside-avoid group cursor-pointer",
              "bg-card/30 backdrop-blur-sm border border-border rounded-xl overflow-hidden",
              "hover:bg-card/60 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/20",
              "transition-all duration-500 ease-out",
              "hover:scale-105",
            )}
            onClick={() => setSelectedWork(work)}
            style={{
              animationDelay: `${index * 50}ms`,
            }}
          >
            <div className="relative overflow-hidden">
              <img
                src={work.image || "/placeholder.svg"}
                alt={work.title}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-semibold bg-accent text-white px-2 py-1 rounded-full">
                  {work.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>


      {selectedWork && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="bg-card rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedWork.image || "/placeholder.svg"}
                alt={selectedWork.title}
                className="w-full h-auto object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-white bg-accent px-3 py-1 rounded-full">
                  {selectedWork.category}
                </span>
                <span className="text-sm text-muted-foreground">{selectedWork.year}</span>
              </div>
              <h3 className="font-bold text-3xl text-foreground mb-4">{selectedWork.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">{selectedWork.description}</p>

              <a
                href={selectedWork.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-full font-medium transition-colors duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                View on Behance
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
