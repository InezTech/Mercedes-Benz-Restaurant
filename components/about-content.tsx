"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Quote, Award, Trophy, Wine, Leaf } from "lucide-react"

export function AboutContent() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">Our Story</h1>
          <p className="text-xl lg:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
            A legendary automotive brand's first venture into the world of fine dining, where engineering precision
            meets culinary excellence.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance">
                The Mercedes-Benz Legacy
              </h2>
              <div className="space-y-4 text-primary-foreground/80 leading-relaxed text-lg">
                <p>
                  For over a century, Mercedes-Benz has been synonymous with engineering excellence, precision
                  craftsmanship, and uncompromising quality. These same principles now drive our culinary vision.
                </p>
                <p>
                  Mercedes-Benz Restaurant represents our commitment to perfection in every domain. Just as our vehicles
                  are meticulously engineered, every dish is crafted with the same attention to detail, innovation, and
                  pursuit of excellence.
                </p>
                <p>
                  We believe that the art of fine dining shares a profound connection with automotive design: both
                  require precision, creativity, and an unwavering dedication to quality. Our restaurant embodies this
                  philosophy, creating an experience where every element is thoughtfully designed.
                </p>
                <p className="text-primary-foreground font-semibold italic">
                  "Das Beste oder nichts" — The Best or Nothing. This is not just our motto; it is our promise.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="/luxury-fine-dining-restaurant-elegant-table-settin.jpg"
                alt="Mercedes-Benz Restaurant Interior"
                className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">Our Philosophy</h2>
            <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
              Handwerk trifft Innovation — Where Craftsmanship Meets Innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl font-bold text-accent">1</span>
                </div>
                <h3 className="text-2xl font-semibold text-primary-foreground mb-4">Precision Engineering</h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  Every dish is engineered with the same precision as our legendary automobiles. From ingredient
                  selection to plating, perfection is our standard.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl font-bold text-accent">2</span>
                </div>
                <h3 className="text-2xl font-semibold text-primary-foreground mb-4">Innovation & Tradition</h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  We honor culinary traditions while embracing innovation, creating dishes that are both timeless and
                  contemporary, classic yet revolutionary.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl font-bold text-accent">3</span>
                </div>
                <h3 className="text-2xl font-semibold text-primary-foreground mb-4">Uncompromising Quality</h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  Only the finest ingredients, sourced from the world's premier suppliers. Excellence is not negotiable;
                  it is our foundation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/chef.png"
                alt="Executive Chef"
                className="w-full h-[600px] object-cover rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance">
                Meet Chef Sebastian Müller
              </h2>
              <p className="text-xl text-accent mb-6 font-semibold">Executive Chef & Culinary Director</p>

              <div className="space-y-4 text-primary-foreground/80 leading-relaxed text-lg mb-8">
                <p>
                  Chef Sebastian Müller brings over two decades of Michelin-starred experience to Mercedes-Benz
                  Restaurant. Trained in the finest kitchens of France and Germany, he has earned three Michelin stars
                  for his innovative approach to European cuisine.
                </p>
                <p>
                  His culinary philosophy mirrors the Mercedes-Benz ethos: precision, excellence, and innovation. Every
                  dish tells a story, combining traditional techniques with modern gastronomy to create unforgettable
                  experiences.
                </p>
                <p>
                  Chef Müller's commitment to sustainability and local sourcing ensures that each ingredient is not only
                  of the highest quality but also honors the environment and the artisans who produce it.
                </p>
              </div>

              {/* Quote Block */}
              <div className="bg-muted/50 border-l-4 border-accent p-6 rounded-r-lg">
                <Quote className="w-8 h-8 text-accent mb-4" />
                <p className="text-primary-foreground text-lg italic mb-4 leading-relaxed">
                  "Cooking is like engineering a perfect machine. Every component must work in harmony, every detail
                  matters, and the result must be nothing short of exceptional."
                </p>
                <p className="text-primary-foreground/80 font-semibold">— Chef Sebastian Müller</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Awards & Recognition</h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Excellence recognized by the world's most prestigious culinary institutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Three Michelin Stars</h3>
              <p className="text-primary-foreground/80">Exceptional cuisine worth a special journey</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-2">World's 50 Best</h3>
              <p className="text-primary-foreground/80">Ranked #12 globally in 2024</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wine className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Wine Spectator Grand Award</h3>
              <p className="text-primary-foreground/80">One of the world's finest wine programs</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Green Star</h3>
              <p className="text-primary-foreground/80">Commitment to sustainable gastronomy</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6 text-balance">
            Experience the Mercedes-Benz Difference
          </h2>
          <p className="text-lg text-primary-foreground/70 mb-8 text-pretty">
            Join us for an unforgettable culinary journey where every detail reflects our commitment to excellence.
          </p>
          <a
            href="/reservations"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground rounded-md font-semibold text-lg hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Reserve Your Experience
          </a>
        </div>
      </section>
    </div>
  )
}
