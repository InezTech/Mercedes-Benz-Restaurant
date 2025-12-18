"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Utensils, Wine, Award, Sparkles } from "lucide-react"
import { useState } from "react"

const experiences = [
  {
    title: "Tasting Menu Excellence",
    description:
      "A carefully curated 12-course journey through innovation and tradition, crafted by our Michelin-starred chef.",
    image: "/michelin-star-fine-dining-tasting-menu-plated-dish.jpg",
    link: "/experiences",
    icon: Award,
  },
  {
    title: "Seasonal Selections",
    description: "Fresh, locally-sourced ingredients transformed into culinary masterpieces that celebrate the season.",
    image: "/elegant-seasonal-cuisine-gourmet-plated-food.jpg",
    link: "/menu",
    icon: Utensils,
  },
  {
    title: "Chef's Signature Collection",
    description:
      "Exclusive dishes that embody the perfect fusion of German precision and international sophistication.",
    image: "/chef-signature-dish-luxury-fine-dining-presentatio.jpg",
    link: "/experiences",
    icon: Sparkles,
  },
  {
    title: "Wine Pairing Experiences",
    description: "Expertly selected wines from renowned vineyards, perfectly complementing each course.",
    image: "/luxury-wine-pairing-fine-dining-sommelier-selectio.jpg",
    link: "/experiences",
    icon: Wine,
  },
]

export function FeaturedExperiences() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % experiences.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + experiences.length) % experiences.length)
  }

  const visibleExperiences = [
    experiences[currentIndex],
    experiences[(currentIndex + 1) % experiences.length],
    experiences[(currentIndex + 2) % experiences.length],
  ]

  return (
    <section id="featured-experiences" className="py-32 px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 relative">
          <div className="w-16 h-[2px] bg-accent mx-auto mb-8" />
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-primary-foreground mb-6 text-balance">
            Signature Experiences
          </h2>
          <p className="text-lg lg:text-xl text-primary-foreground/70 max-w-3xl mx-auto text-pretty leading-relaxed">
            Handwerk trifft Innovation — Where craftsmanship meets innovation in every extraordinary dish
          </p>
        </div>

        {/* Carousel with refined card styling */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleExperiences.map((experience, index) => {
              const Icon = experience.icon
              return (
                <Card
                  key={`${experience.title}-${index}`}
                  className="group overflow-hidden bg-secondary border border-accent/30 hover:border-accent transition-all duration-300 cursor-pointer luxury-card-hover"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={experience.image || "/placeholder.svg"}
                      alt={experience.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-accent/90 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-6 h-6 text-accent-foreground" />
                    </div>
                  </div>
                  <CardContent className="p-8 bg-secondary">
                    <h3 className="text-xl font-serif font-semibold text-primary-foreground mb-4 group-hover:text-accent transition-colors">
                      {experience.title}
                    </h3>
                    <p className="text-primary-foreground/70 mb-6 leading-relaxed text-sm">{experience.description}</p>
                    <Link
                      href={experience.link}
                      className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold text-sm uppercase tracking-wider transition-colors"
                    >
                      Discover More
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Navigation with refined styling */}
          <div className="flex justify-center gap-4 mt-12">
            <Button
              onClick={prevSlide}
              variant="outline"
              size="icon"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all bg-transparent backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              onClick={nextSlide}
              variant="outline"
              size="icon"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all bg-transparent backdrop-blur-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Dots with gold active state */}
          <div className="flex justify-center gap-3 mt-8">
            {experiences.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-10 bg-accent" : "w-2 bg-primary-foreground/30 hover:bg-accent/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
