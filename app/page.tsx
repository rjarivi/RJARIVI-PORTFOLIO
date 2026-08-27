"use client"

import { useState, useEffect } from "react"
import { PillNav } from "@/components/pill-nav"
import { MagicBento } from "@/components/magic-bento"
import { MasonryWorks } from "@/components/masonry-works-comprehensive"
import { DomeGallery } from "@/components/dome-gallery"
import { ProfileCard } from "@/components/profile-card"
import { ThemeToggle } from "@/components/theme-toggle"
import { GridBackground } from "@/components/ui/grid-background"
import ThreeDMarqueeDemo from "@/components/ui/3d-marquee-demo"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "works", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <GridBackground className="min-h-screen">
      <main className="relative min-h-screen">

        <PillNav
          items={[
            { label: "Works", href: "#works" },
            { label: "Contact", href: "#contact" },
          ]}
          activeHref={`#${activeSection}`}
        />
        
        {/* Theme Toggle - Bottom Right */}
        <div className="fixed bottom-6 right-6 z-50">
          <ThemeToggle />
        </div>

        {/* Home Section */}
        <section id="home" className="min-h-screen flex flex-col items-center justify-center relative pt-20">
          <div className="w-full max-w-7xl mx-auto px-6">
            {/* Hero Text Content */}
            <div className="text-center space-y-8 lg:space-y-10 mb-16">
              <div className="space-y-4 lg:space-y-6">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground tracking-tight leading-tight">
                  RJ ARIVI
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground/80 font-light leading-relaxed">
                  Creative Graphic Designer & Visual Storyteller
                </p>
              </div>

              <div className="space-y-6 lg:space-y-8">
                <p className="text-base sm:text-lg text-muted-foreground/70 max-w-3xl leading-relaxed mx-auto">
                  I bring brands to life through impactful design. Crafting innovative visual experiences that captivate audiences and create lasting connections.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <button
                    onClick={() => scrollToSection("works")}
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-accent/90 text-accent-foreground rounded-full font-semibold text-base sm:text-lg hover:bg-accent hover:scale-105 hover:shadow-lg hover:shadow-accent/25 transform transition-all duration-300 border border-accent/20 uppercase tracking-wide touch-manipulation"
                  >
                    Explore My Work
                  </button>
                  <a
                    href="#contact"
                    onClick={() => scrollToSection("contact")}
                    className="px-6 sm:px-8 py-3 sm:py-4 border border-accent/30 text-accent rounded-full font-semibold text-base sm:text-lg hover:bg-accent/10 hover:border-accent/50 hover:scale-105 transform transition-all duration-300 uppercase tracking-wide touch-manipulation"
                  >
                    Contact Me
                  </a>
                </div>
              </div>
            </div>

            {/* 3D Marquee Showcase */}
            <div className="w-full">
              <ThreeDMarqueeDemo />
            </div>

            {/* Experience Bento Grid */}
            <div className="mt-20 w-full">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-foreground mb-4">Experience Journey</h2>
                <p className="text-muted-foreground text-lg">My professional growth through the years</p>
              </div>
              <MagicBento />
            </div>
          </div>
        </section>

        <section id="works" className="min-h-screen py-20">
          <MasonryWorks />
        </section>

        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
          <div className="w-full max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left Side - Profile Card */}
              <div className="flex justify-center lg:justify-start order-2 lg:order-1">
                <div className="w-full max-w-sm">
                  <div className="relative group cursor-pointer bg-card/30 backdrop-blur-md border border-border/50 rounded-3xl p-8 lg:p-10 hover:bg-card/50 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-700 ease-out hover:scale-105 hover:-translate-y-2 animate-subtle-float">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    
                    <div className="relative z-10 text-center">
                      <div className="relative mb-8">
                        <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-accent/20 group-hover:border-accent/40 transition-colors duration-500 shadow-lg">
                          <img
                            src="/images/rj-portrait.png"
                            alt="RJ ARIVI"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                          />
                        </div>
                        {/* Enhanced animated dot with glow effect */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent/90 rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-500 animate-pulse">
                          <div className="absolute inset-0 bg-accent/60 rounded-full animate-ping"></div>
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                        RJ ARIVI
                      </h2>

                      <p className="text-lg text-muted-foreground/80 mb-8">Creative Graphic Designer</p>

                      <div className="space-y-6">
                        <p className="text-sm text-muted-foreground/70 leading-relaxed">
                          Passionate about creating innovative visual experiences that tell compelling stories and connect with
                          audiences.
                        </p>

                        <a
                          href="https://www.linkedin.com/in/rjarivi"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-accent/30 text-accent font-semibold hover:bg-accent/10 hover:border-accent/50 hover:scale-105 hover:shadow-lg hover:shadow-accent/10 transform transition-all duration-300 uppercase tracking-wide"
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
              </div>

              {/* Right Side - Contact Content */}
              <div className="text-center lg:text-left space-y-8 order-1 lg:order-2">
                <div className="space-y-6">
                  <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6">Let&apos;s Work Together</h2>
                  <p className="text-xl text-muted-foreground/80 leading-relaxed">
                    Ready to bring your creative vision to life? Let&apos;s discuss your next project and create something amazing
                    together.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href="mailto:rjarivi.aravindhraj@gmail.com"
                    className="px-8 py-4 bg-accent/90 text-accent-foreground rounded-full font-semibold text-lg hover:bg-accent hover:scale-105 hover:shadow-lg hover:shadow-accent/25 transform transition-all duration-300 border border-accent/20 uppercase tracking-wide"
                  >
                    Get In Touch
                  </a>
                  <a
                    href="/works"
                    className="px-8 py-4 border border-accent/30 text-accent rounded-full font-semibold text-lg hover:bg-accent/10 hover:border-accent/50 hover:scale-105 transform transition-all duration-300 uppercase tracking-wide"
                  >
                    View Portfolio
                  </a>
                </div>

                <div className="pt-6 border-t border-border/30">
                  <p className="text-sm text-muted-foreground/60">
                    Seeking a full-time position; also open to freelance opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </GridBackground>
  )
}
