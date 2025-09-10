"use client";

import { useState, useEffect } from "react";
import { PillNav } from "@/components/pill-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { GridBackground } from "@/components/ui/grid-background";
import { MasonryWorks } from "@/components/masonry-works-comprehensive";

export default function WorksPage() {
  const [activeSection, setActiveSection] = useState("works");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["works"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <GridBackground className="min-h-screen">
      <main className="relative min-h-screen">
        {/* Navigation */}
        <PillNav
          items={[
            { label: "Works", href: "/#works" },
            { label: "Contact", href: "/#contact" },
          ]}
          activeHref={`#${activeSection}`}
        />
        
        {/* Theme Toggle - Bottom Right */}
        <div className="fixed bottom-6 right-6 z-50">
          <ThemeToggle />
        </div>

        {/* Works Section */}
        <section id="works" className="min-h-screen pt-20 pb-20">
          <div className="text-center mb-16 px-6">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">
              All Works
            </h1>
            <p className="text-xl text-muted-foreground/80 max-w-3xl mx-auto mb-8">
              A comprehensive showcase of my creative projects across different categories and platforms
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <button
                onClick={() => setSelectedCategory("All")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "All"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                All Works
              </button>
              <button
                onClick={() => setSelectedCategory("E-commerce")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "E-commerce"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                E-commerce Design
              </button>
              <button
                onClick={() => setSelectedCategory("Advertising")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "Advertising"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                Advertising Campaigns
              </button>
              <button
                onClick={() => setSelectedCategory("Social Media")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "Social Media"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                Social Media Graphics
              </button>
              <button
                onClick={() => setSelectedCategory("Digital Art")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "Digital Art"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                Digital Artwork
              </button>
              <button
                onClick={() => setSelectedCategory("Video Editing")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "Video Editing"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                🎥 Video Editing
              </button>
              <button
                onClick={() => setSelectedCategory("3D Art")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "3D Art"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                🎬 3D Explorations
              </button>
              <button
                onClick={() => setSelectedCategory("Collaboration")}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === "Collaboration"
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "bg-accent/10 text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                }`}
              >
                Collaborations
              </button>
            </div>
          </div>

          <MasonryWorks selectedCategory={selectedCategory} />
        </section>
      </main>
    </GridBackground>
  );
}
