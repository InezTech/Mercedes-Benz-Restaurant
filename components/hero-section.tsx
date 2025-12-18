"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToContent = () => {
    const element = document.getElementById("featured-experiences")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative h-screen w-full overflow-hidden bg-primary">
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${scrollY * 0.35}px)`,
          willChange: "transform",
        }}
      >
        <img
          src="/luxury-fine-dining-restaurant-elegant-table-settin.jpg"
          alt="Mercedes-Benz Restaurant Fine Dining"
          className="w-full h-full object-cover scale-110"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-radial from-primary/25 via-primary/50 to-primary/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center_top,rgba(10,10,10,0.25)_0%,rgba(10,10,10,0.65)_100%)]" />
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6" style={{ paddingTop: "5%" }}>
        {/* Minimal translucent panel directly behind the hero copy (no feathered blur) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="w-[92%] md:w-3/4 lg:w-2/3 xl:w-1/2 px-6 py-8 rounded-xl bg-black/32 border border-white/6 shadow-sm" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="font-serif text-[42px] sm:text-6xl lg:text-7xl xl:text-[90px] font-bold text-primary-foreground/100 mb-8 animate-fade-in text-balance leading-[1.1] tracking-tight drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]">
            Mercedes-Benz Restaurant
          </h1>
          <div className="w-20 h-[2px] bg-accent mx-auto mb-8 animate-scale-in" />
          <p className="text-xl sm:text-2xl lg:text-[28px] text-primary-foreground/95 mb-4 animate-slide-up font-light tracking-wide text-balance leading-relaxed drop-shadow-[0_4px_10px_rgba(0,0,0,0.38)]">
            Where Automotive Precision Meets Culinary Excellence
          </p>
          <p className="text-sm sm:text-base lg:text-lg text-primary-foreground/80 mb-16 max-w-2xl mx-auto animate-slide-up italic tracking-widest drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)]">
            Handwerk trifft Innovation
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center animate-slide-up">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-primary-foreground hover:text-primary border-2 border-accent transition-all duration-300 font-semibold text-xs uppercase tracking-[0.15em] px-12 py-7 luxury-button shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.5)]"
            >
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground/90 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground text-xs uppercase tracking-[0.15em] px-12 py-7 transition-all duration-300 bg-transparent backdrop-blur-sm font-semibold"
            >
              <Link href="/menu">Explore Menu</Link>
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToContent}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-primary-foreground/60 hover:text-accent transition-colors group cursor-pointer"
        aria-label="Scroll to content"
      >
        <span className="text-[11px] uppercase tracking-[0.2em] font-medium">Scroll</span>
        <ChevronDown className="w-6 h-6 animate-pulse-slow stroke-[2px]" />
      </button>
    </section>
  )
}
