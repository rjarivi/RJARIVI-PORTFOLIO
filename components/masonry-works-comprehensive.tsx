"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { X, ExternalLink } from "lucide-react";
import { YouTubeVideo, extractYouTubeVideoId } from "@/components/ui/youtube-video";

interface Work {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
  behanceUrl?: string;
  youtubeUrl?: string;
}

const works: Work[] = [
  // E-commerce Design (14 items)
  { id: 1, title: "Amazon A+ Content Banners", category: "E-commerce", image: "/Works/Ecomm/A+ BannersArtboard 1 copy.jpg", description: "Professional A+ content banners for Amazon product listings", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 2, title: "Headphone Branding Package", category: "E-commerce", image: "/Works/Ecomm/Branding-Shubman-New-Headphones.jpg", description: "Complete branding package for premium headphones", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 3, title: "Product Showcase Collage", category: "E-commerce", image: "/Works/Ecomm/Collage-7-Collage-WHT.jpg", description: "Creative product collage showcasing multiple items", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 4, title: "Dual Microphone Earbuds", category: "E-commerce", image: "/Works/Ecomm/Flobuds-335-2-Dual-Mics-BLK.jpg", description: "Product photography and design for dual microphone earbuds", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 5, title: "Product Thumbnail Design", category: "E-commerce", image: "/Works/Ecomm/Hypebuds-Offline-PDF-ThumbnailsThumbnail Grey 5.jpg", description: "Thumbnail designs for product line", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 6, title: "Product Header Design", category: "E-commerce", image: "/Works/Ecomm/Offline-Headerimage-RecoveredFirst Slide.jpg", description: "Header design for product presentation", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 7, title: "Wings Freedom Sale Social Media Design", category: "Social Media", image: "/Works/Ecomm/P380-AZ-Thumbnails-WHT-Digital battery Display.jpg", description: "Social media design for Wings Freedom Sale featuring product showcase, sale badge, and FREEDOM100 coupon code promotion", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 8, title: "Gaming Headphones - Playtime", category: "E-commerce", image: "/Works/Ecomm/Phantom Thumbnails (revamp) BLKPlaytime.jpg", description: "Gaming headphones thumbnail design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 9, title: "Gaming Headphones - Game Mode", category: "E-commerce", image: "/Works/Ecomm/Phantom Thumbnails (revamp) WHTGame Mode.jpg", description: "Game mode focused design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 10, title: "Audio Driver Specification", category: "E-commerce", image: "/Works/Ecomm/Phantom-115-Thumbnails(Revamp)13mm.jpg", description: "Audio driver specification design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 11, title: "Playtime Duration Design", category: "E-commerce", image: "/Works/Ecomm/Phantom-115-Thumbnails(Revamp)Playtime.jpg", description: "Playtime duration focused design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 12, title: "App Support Feature", category: "E-commerce", image: "/Works/Ecomm/Phantom-860-New-ThumbnailsApp Support.jpg", description: "App support feature design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 13, title: "Fast Charging Feature", category: "E-commerce", image: "/Works/Ecomm/Phantom-860-New-ThumbnailsBullet-Charge.jpg", description: "Fast charging feature design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 14, title: "Collaboration Product Design", category: "E-commerce", image: "/Works/Ecomm/Wings-Hypebuds225-Thumbnails6.jpg", description: "Special collaboration product design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },

  // Advertising Campaigns (9 items)
  { id: 15, title: "F100 G-ADS Campaign", category: "Advertising", image: "/Works/Ad Creatives/F100-G-ADS-V5-(1200X1200).jpg", description: "F100 gaming accessories advertising campaign", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 16, title: "F300 G-ADS Campaign", category: "Advertising", image: "/Works/Ad Creatives/F300-G-ADS-V2-(800X1000).jpg", description: "F300 series advertising materials", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 17, title: "Flobuds IG Post V1", category: "Advertising", image: "/Works/Ad Creatives/Flobuds-200IG-POST[1080x1080]-V1_2.jpg", description: "Instagram post design for Flobuds", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 18, title: "Flobuds IG Post V3", category: "Advertising", image: "/Works/Ad Creatives/Flobuds-200IG-POST[1080x1080]-V3.jpg", description: "Alternative Instagram post design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 19, title: "Freedom Sale V1 - Social Media", category: "Social Media", image: "/Works/Ad Creatives/Freedom-Sale-V1-(1200X628).jpg", description: "Social media design for Freedom Sale campaign featuring product showcase and FREEDOM100 coupon promotion", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 20, title: "Freedom Sale V1 - Square Format", category: "Social Media", image: "/Works/Ad Creatives/Freedom-Sale-V1-(1200X1200).jpg", description: "Square format social media design for Freedom Sale featuring Wings earbuds and promotional elements", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 21, title: "Freedom Sale V3 - Social Media Copy", category: "Social Media", image: "/Works/Ad Creatives/Freedom-Sale-V3-(1200X628) copy.jpg", description: "Updated social media design for Freedom Sale campaign with product showcase and coupon promotion", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 22, title: "Freedom Sale V3 - Social Media", category: "Social Media", image: "/Works/Ad Creatives/Freedom-Sale-V3-(1200X628).jpg", description: "Final social media design for Freedom Sale featuring Wings earbuds, sale badge, and FREEDOM100 coupon", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 23, title: "Freedom Sale V3 - Square Format", category: "Social Media", image: "/Works/Ad Creatives/Freedom-Sale-V3-(1200X1200).jpg", description: "Square format social media design for Freedom Sale V3 featuring product showcase and promotional elements", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },

  // Social Media Graphics (20 items)
  { id: 24, title: "S3IG Post Design", category: "Social Media", image: "/Works/Social/340-Social-Media-S3IG-Post[1080x1080].jpg", description: "Instagram post design for S3 series", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 25, title: "S3IG Story Design", category: "Social Media", image: "/Works/Social/340-Social-Media-S3IG-Story[1080x1920].jpg", description: "Instagram story design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 26, title: "Fortnite Community Cup Event Design", category: "Social Media", image: "/Works/Social/AltFortnite.png", description: "Complete event design for Fortnite Community Cup featuring custom logo, character design, prize pool announcements, and console-only tournament branding", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 27, title: "Announcement Poster", category: "Social Media", image: "/Works/Social/Announcement Poster.jpg", description: "Event announcement poster design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 28, title: "Abstract Live Features", category: "Social Media", image: "/Works/Social/Asbstract live features.png", description: "Abstract design for live streaming features", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 29, title: "BB Design", category: "Social Media", image: "/Works/Social/bb.png", description: "Minimalist BB brand design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 30, title: "Solana Gaming Social Media Design", category: "Social Media", image: "/Works/Social/Beamstreamsfaffa-vid.jpg", description: "Social media design for Solana Gaming featuring 4-week schedule grid with game logos and 'Ready to Level Up?' theme", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 31, title: "Beamstream Video 2", category: "Social Media", image: "/Works/Social/Beamstream-vid2smallercae.jpg", description: "Alternative video thumbnail design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 32, title: "Bubble Twitter Post", category: "Social Media", image: "/Works/Social/Bubble twitter post.jpg", description: "Twitter post with bubble design elements", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 33, title: "Caught Red Handed Laptop", category: "Social Media", image: "/Works/Social/Caught Red Handed Laptop-V2-Titlecase.jpg", description: "Gaming laptop promotional design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 35, title: "77Bit Airdrop Rewards Design", category: "Social Media", image: "/Works/Social/f7ashp0int 77bit2.png", description: "Social media design for 77Bit game explaining airdropped rewards system with categorized player benefits for NFT holders, new players, and battle pass holders", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 36, title: "Flashpoint 11 Days", category: "Social Media", image: "/Works/Social/f7ashp0int11days.png", description: "Countdown design for Flashpoint event", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 37, title: "Flashpoint Streamer Social Media Design", category: "Social Media", image: "/Works/Social/f7ashp0int-logdhhds.png", description: "Social media design featuring Flashpoint streamer logo at center surrounded by games they want access to play, including 77, EDF, BadMad Robots, and other gaming titles", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 38, title: "Flashpoint Icon Mark", category: "Social Media", image: "/Works/Social/f7ashp0int-logo-icon mark.png", description: "Icon mark design for Flashpoint", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 39, title: "Facebook Post Design", category: "Social Media", image: "/Works/Social/Facebook post - 1.png", description: "Facebook post design template", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 40, title: "Farlight 2 Streamer Thumbnail Design", category: "Social Media", image: "/Works/Social/Farlight2.png", description: "Professional streaming thumbnail design for Farlight 2 featuring 'LIVE NOW' banner, platform icons, and dynamic game characters in action", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 41, title: "Dating App Social Media Design", category: "Social Media", image: "/Works/Social/Final-image-secret.png", description: "Social media design for dating app featuring intimate messaging theme with chat bubbles and 'love at first chat' concept", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 42, title: "Green With Envy", category: "Social Media", image: "/Works/Social/Green With Envy-V1.jpg", description: "Green themed social media design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 43, title: "MrBeast Money Analysis", category: "Social Media", image: "/Works/Social/HowMuchMoneyMrBeastMakes-2.jpg", description: "MrBeast earnings analysis design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },

  // Digital Artwork (15 items)
  { id: 44, title: "Abstract Art", category: "Digital Art", image: "/Works/Random Artworks/abstarct.jpg", description: "Abstract digital artwork exploration", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 45, title: "Calm", category: "Digital Art", image: "/Works/Random Artworks/Calm.png", description: "Peaceful digital art piece", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 46, title: "Comic Rajini", category: "Digital Art", image: "/Works/Random Artworks/Comic rajini.png", description: "Comic style Rajinikanth artwork", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 47, title: "Dark Love", category: "Digital Art", image: "/Works/Random Artworks/Dark love.png", description: "Dark romantic digital art", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 48, title: "Final Pepe Married", category: "Digital Art", image: "/Works/Random Artworks/FinalPepeMarried.png", description: "Pepe meme wedding artwork", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 49, title: "2D Project Exploration", category: "Digital Art", image: "/Works/Random Artworks/Halloween Gift.png", description: "First 2D project exploration following multiple tutorials, featuring Halloween-themed jack-o'-lantern with treasure and kerosene barrels - work in progress", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 50, title: "HBD Vadivel", category: "Digital Art", image: "/Works/Random Artworks/HBDVADIVEL.jpg", description: "Birthday artwork for Vadivel", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 51, title: "Jessica Jones", category: "Digital Art", image: "/Works/Random Artworks/Jessica jones copy.jpg", description: "Jessica Jones character artwork", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 52, title: "Alone in the Dark", category: "Digital Art", image: "/Works/Random Artworks/kirukkals.jpg", description: "Random painting scribbles depicting the 'alone in the dark' theme with a solitary figure against an abstract, pixelated light background", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 53, title: "Abstract Human Face", category: "Digital Art", image: "/Works/Random Artworks/Loner2.jpg", description: "Abstract digital artwork resembling a human face with mosaic-like tessellated pattern and vibrant color palette", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 54, title: "Nanno Random", category: "Digital Art", image: "/Works/Random Artworks/Nanno-Random.gif", description: "Animated Nanno character design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 55, title: "Pepe Boned", category: "Digital Art", image: "/Works/Random Artworks/pepeboned.png", description: "Pepe meme variation", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 56, title: "The Guardian K-drama Inspired Art", category: "Digital Art", image: "/Works/Random Artworks/random guardian neon.jpg", description: "Digital artwork inspired by a frame from The Guardian K-drama, featuring surreal landscape with glowing orb and contemplative figure", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 57, title: "Rise", category: "Digital Art", image: "/Works/Random Artworks/rise.png", description: "Motivational rise artwork", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 58, title: "Sdad", category: "Digital Art", image: "/Works/Random Artworks/sdad.png", description: "Abstract digital art experiment", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },

  // Video Editing (4 items) - YouTube Videos
  { id: 59, title: "Xeenon Streaming Platform Video Editing", category: "Video Editing", image: "https://img.youtube.com/vi/AXgkRzZUd80/maxresdefault.jpg", description: "Professional video editing tutorial for Xeenon streaming platform", year: "2024", youtubeUrl: "https://youtu.be/AXgkRzZUd80?si=qufZYVhFsZ1jC-tl", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 60, title: "Beamstream FREE Multistream Video Editing", category: "Video Editing", image: "https://img.youtube.com/vi/NPIyIRsoawQ/maxresdefault.jpg", description: "Complete guide to Beamstream's free multistream video editing features", year: "2024", youtubeUrl: "https://youtu.be/NPIyIRsoawQ?si=ujHYbXyJDl52k22Y", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 61, title: "YouTube Features Quick Video Editing", category: "Video Editing", image: "https://img.youtube.com/vi/72t68D7JpbY/maxresdefault.jpg", description: "Quick video editing using YouTube's built-in features", year: "2024", youtubeUrl: "https://youtu.be/72t68D7JpbY?si=91Bl074v45-2OVtf", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 62, title: "MrBeast Revenue Video Editing", category: "Video Editing", image: "https://img.youtube.com/vi/PQcLMxq3_tw/maxresdefault.jpg", description: "Analysis and breakdown of MrBeast's revenue-generating video editing techniques", year: "2024", youtubeUrl: "https://youtu.be/PQcLMxq3_tw?si=AO3x8AABl5x4ceIz", behanceUrl: "https://www.behance.net/rjarivi" },

  // 3D Explorations (7 items) - YouTube Videos
  { id: 68, title: "3D Animation Exploration 1", category: "3D Art", image: "https://img.youtube.com/vi/192_JKK5PqM/maxresdefault.jpg", description: "Advanced 3D animation techniques and creative exploration", year: "2024", youtubeUrl: "https://youtu.be/192_JKK5PqM", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 69, title: "3D Animation Exploration 2", category: "3D Art", image: "https://img.youtube.com/vi/Hl9_--dvr6Q/maxresdefault.jpg", description: "Creative 3D modeling and animation workflow", year: "2024", youtubeUrl: "https://youtu.be/Hl9_--dvr6Q", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 70, title: "3D Animation Exploration 3", category: "3D Art", image: "https://img.youtube.com/vi/bKg9h-1DlZg/maxresdefault.jpg", description: "Experimental 3D design and rendering techniques", year: "2024", youtubeUrl: "https://youtu.be/bKg9h-1DlZg", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 71, title: "3D Animation Exploration 4", category: "3D Art", image: "https://img.youtube.com/vi/T3u1hnB6GUM/maxresdefault.jpg", description: "Advanced 3D animation sequence and visual effects", year: "2024", youtubeUrl: "https://youtu.be/T3u1hnB6GUM", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 72, title: "3D Animation Exploration 5", category: "3D Art", image: "https://img.youtube.com/vi/vGbCnmF3YGI/maxresdefault.jpg", description: "Creative 3D scene composition and lighting", year: "2024", youtubeUrl: "https://youtu.be/vGbCnmF3YGI", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 73, title: "3D Animation Exploration 6", category: "3D Art", image: "https://img.youtube.com/vi/UZ2FBj0NL9E/maxresdefault.jpg", description: "Innovative 3D modeling and texturing techniques", year: "2024", youtubeUrl: "https://youtu.be/UZ2FBj0NL9E", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 74, title: "3D Animation Exploration 7", category: "3D Art", image: "https://img.youtube.com/vi/CAOoqXyyZ-g/maxresdefault.jpg", description: "Final 3D exploration showcasing complete workflow", year: "2024", youtubeUrl: "https://youtu.be/CAOoqXyyZ-g", behanceUrl: "https://www.behance.net/rjarivi" },

  // Main folder works (15 items)
  { id: 83, title: "Wings x Godlike Collab", category: "Collaboration", image: "/Works/WIngsxGodlike-Collab.png", description: "Special collaboration project", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 84, title: "Flash Design", category: "Digital Art", image: "/Works/1Flash.png", description: "Flash themed design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 85, title: "2.0 Design", category: "Digital Art", image: "/Works/2.0nasdtrefrsj copy.png", description: "Version 2.0 design concept", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 86, title: "Abstract Design", category: "Digital Art", image: "/Works/3f236967914599.5b4ae745e8990.jpg", description: "Abstract design exploration", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 87, title: "Number 14", category: "Digital Art", image: "/Works/14.jpg", description: "Numerical design concept", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 88, title: "Studio Green Movie Poster", category: "Digital Art", image: "/Works/25273599647_8006063270_o.jpg", description: "Fan-made movie poster design featuring bold red and yellow color scheme with concentric circles and scientific notation background", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 89, title: "Abstract Greens", category: "Digital Art", image: "/Works/abs greesn.jpg", description: "Green abstract artwork", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 90, title: "Artboard Design", category: "Digital Art", image: "/Works/Artboard 1 copy.png", description: "Artboard design template", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 91, title: "Feastiv Branding Study", category: "Digital Art", image: "/Works/Banner_Mockup copy.jpg", description: "Comprehensive branding study for Feastiv featuring outdoor banner mockup with distinctive yellow logo design and urban installation context", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 92, title: "Feastiv Bus Stop Branding Study", category: "Digital Art", image: "/Works/Bus_Stop_Citylight_Mockup copy.jpg", description: "Feastiv branding study featuring bus stop citylight mockup with distinctive yellow logo design in urban environment", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 93, title: "CATSTANBUL 2025 Fan Site", category: "Digital Art", image: "/Works/CATSAN.png", description: "Interactive fan site for CATSTANBUL 2025 event where users can upload profile pictures and generate event-themed social media images with custom frames and branding", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 94, title: "Catstanbullogo", category: "Digital Art", image: "/Works/Catstanbullogo.png", description: "Catstanbullogo brand design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 95, title: "Free Pin Button", category: "Digital Art", image: "/Works/Free_Pin_Button_Mockup_1 copy.jpg", description: "Pin button mockup design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 96, title: "Immutable MQ", category: "Digital Art", image: "/Works/Immutable-MQ.png", description: "Immutable MQ design", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
  { id: 97, title: "Large City Banner", category: "Digital Art", image: "/Works/Large_City_Banner_Mockup.jpg", description: "Large city banner mockup", year: "2024", behanceUrl: "https://www.behance.net/rjarivi" },
];

interface MasonryWorksProps {
  selectedCategory?: string;
}

export function MasonryWorks({ selectedCategory = "All" }: MasonryWorksProps) {
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);

  // Filter works based on selected category
  const filteredWorks = selectedCategory === "All" 
    ? works 
    : works.filter(work => work.category === selectedCategory);

  const isVideo = (imagePath: string) => {
    return imagePath.endsWith('.mp4') || imagePath.endsWith('.avi') || imagePath.endsWith('.mov');
  };

  const isYouTubeVideo = (work: Work) => {
    return work.youtubeUrl && work.youtubeUrl.includes('youtu.be');
  };

  return (
    <div className="relative w-full px-4 sm:px-6 lg:px-8">
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-6 space-y-6">
        {filteredWorks.map((work, index) => (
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
          >
            <div className="relative">
              {isYouTubeVideo(work) ? (
                <div className="relative">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  {/* YouTube play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              ) : isVideo(work.image) ? (
                <video
                  src={work.image}
                  className="w-full h-auto object-cover"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              )}
              
              {/* Play button overlay for local videos */}
              {isVideo(work.image) && !isYouTubeVideo(work) && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* Show All Works Button */}
      <div className="text-center mt-12">
        <a
          href="/works"
          className="inline-flex items-center gap-2 px-8 py-4 bg-accent/90 text-accent-foreground rounded-full font-semibold text-lg hover:bg-accent hover:scale-105 hover:shadow-lg hover:shadow-accent/25 transform transition-all duration-300 border border-accent/20 uppercase tracking-wide"
        >
          Show All Works
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      {selectedWork && (
        <div
          className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="bg-card/95 backdrop-blur-md border border-border rounded-2xl p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto shadow-2xl shadow-accent/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">{selectedWork.title}</h2>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="bg-accent/10 text-accent px-3 py-1 rounded-full">
                    {selectedWork.category}
                  </span>
                  <span>{selectedWork.year}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedWork(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              {isYouTubeVideo(selectedWork) ? (
                <YouTubeVideo
                  videoId={extractYouTubeVideoId(selectedWork.youtubeUrl!)!}
                  title={selectedWork.title}
                  className="w-full"
                />
              ) : isVideo(selectedWork.image) ? (
                <video
                  src={selectedWork.image}
                  className="w-full h-auto rounded-lg"
                  controls
                  autoPlay
                />
              ) : (
                <img
                  src={selectedWork.image}
                  alt={selectedWork.title}
                  className="w-full h-auto rounded-lg"
                />
              )}
            </div>

            <p className="text-muted-foreground mb-6">{selectedWork.description}</p>

            <div className="flex justify-between items-center">
              {selectedWork.behanceUrl && (
                <a
                  href={selectedWork.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent/90 text-accent-foreground rounded-full font-semibold hover:bg-accent hover:scale-105 hover:shadow-lg hover:shadow-accent/25 transform transition-all duration-300 border border-accent/20 uppercase tracking-wide"
                >
                  View on Behance
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                onClick={() => setSelectedWork(null)}
                className="px-6 py-3 bg-muted/30 text-foreground rounded-full font-semibold hover:bg-muted/50 transition-all duration-300 border border-border"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
