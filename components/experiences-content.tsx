"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Users, Wine, ChefHat, Star, Calendar } from "lucide-react"

const experiences = [
  {
    title: "Chef's Table Experience",
    subtitle: "An Intimate Journey with Chef Sebastian Müller",
    description:
      "Enjoy front-row seats to culinary artistry at our exclusive Chef's Table. Watch as Chef Müller and his team craft your personalized tasting menu while explaining the inspiration and techniques behind each dish. Limited to 6 guests per evening.",
    image: "/crew.png",
    features: [
      { icon: Users, text: "Maximum 6 guests" },
      { icon: Clock, text: "3.5 hour experience" },
      { icon: ChefHat, text: "Personal interaction with Chef" },
      { icon: Wine, text: "Premium wine pairing included" },
    ],
    price: "€450 per person",
    cta: "Reserve Chef's Table",
  },
  {
    title: "Grand Tasting Menu",
    subtitle: "12 Courses of Culinary Excellence",
    description:
      "Our signature tasting menu is a carefully orchestrated journey through the seasons, featuring the finest ingredients and most innovative techniques. Each course represents a chapter in our culinary story, from delicate amuse-bouches to stunning desserts.",
    image: "/michelin-star-fine-dining-tasting-menu-plated-dish.jpg",
    features: [
      { icon: Star, text: "12 exquisite courses" },
      { icon: Clock, text: "2.5-3 hour dining experience" },
      { icon: Wine, text: "Optional wine pairing" },
      { icon: ChefHat, text: "Michelin-starred creations" },
    ],
    price: "€295 per person",
    cta: "Book Tasting Menu",
  },
  {
    title: "Wine & Dine Experience",
    subtitle: "Sommelier-Curated Wine Journey",
    description:
      "Embark on a vinous voyage with our Master Sommelier. Experience rare vintages from legendary estates, each carefully selected to complement our seasonal menu. Learn about terroir, winemaking, and the art of pairing while enjoying an unforgettable meal.",
    image: "/luxury-wine-pairing-fine-dining-sommelier-selectio.jpg",
    features: [
      { icon: Wine, text: "7 premium wine pairings" },
      { icon: Clock, text: "3 hour experience" },
      { icon: Users, text: "Sommelier presentation" },
      { icon: Star, text: "Rare and vintage selections" },
    ],
    price: "€380 per person",
    cta: "Reserve Wine Experience",
  },
  {
    title: "Private Dining Room",
    subtitle: "Exclusive Events in Elegant Surroundings",
    description:
      "Host your most important gatherings in our luxurious private dining room. Perfect for business dinners, celebrations, or intimate gatherings, our dedicated team will create a bespoke experience tailored to your preferences. Accommodates 8-16 guests.",
    image: "/luxury-fine-dining-restaurant-elegant-table-settin.jpg",
    features: [
      { icon: Users, text: "8-16 guests capacity" },
      { icon: ChefHat, text: "Customized menu" },
      { icon: Wine, text: "Dedicated sommelier" },
      { icon: Star, text: "Private service team" },
    ],
    price: "From €5,000",
    cta: "Inquire About Private Dining",
  },
  {
    title: "Culinary Masterclass",
    subtitle: "Learn from Michelin-Starred Excellence",
    description:
      "Join Chef Müller for an exclusive hands-on masterclass. Learn professional techniques, from knife skills to plating artistry. After the class, enjoy the fruits of your labor with a seated dinner featuring your creations alongside chef-prepared courses.",
    image: "/chef-signature-dish-luxury-fine-dining-presentatio.jpg",
    features: [
      { icon: ChefHat, text: "Hands-on instruction" },
      { icon: Users, text: "Limited to 8 participants" },
      { icon: Clock, text: "4 hour experience" },
      { icon: Star, text: "Dinner with wine pairing" },
    ],
    price: "€495 per person",
    cta: "Join Masterclass",
  },
  {
    title: "Seasonal Celebration Menu",
    subtitle: "Limited-Time Culinary Adventures",
    description:
      "Throughout the year, we create special menus celebrating seasonal ingredients, cultural traditions, and culinary innovation. From truffle season to summer harvest, each celebration showcases the finest produce at its peak.",
    image: "/elegant-seasonal-cuisine-gourmet-plated-food.jpg",
    features: [
      { icon: Calendar, text: "Rotating seasonal themes" },
      { icon: Star, text: "Limited availability" },
      { icon: Clock, text: "2.5 hour experience" },
      { icon: Wine, text: "Paired beverage flight"}
    ],
    price: "€245 per person",
    cta: "View Current Season",
  },
]

export function ExperiencesContent() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">Signature Experiences</h1>
          <p className="text-xl lg:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
            From intimate chef's tables to grand celebrations, each experience is crafted with the same precision and
            excellence that defines Mercedes-Benz.
          </p>
        </div>
      </section>

      {/* Main Experiences Grid */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-24">
            {experiences.map((experience, index) => (
              <div
                key={experience.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="relative group overflow-hidden rounded-lg shadow-2xl">
                    <img
                      src={experience.image || "/placeholder.svg"}
                      alt={experience.title}
                      className="w-full h-[500px] object-cover transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent group-hover:from-primary/70 transition-all duration-500" />

                    {/* Price Badge */}
                    <div className="absolute bottom-6 right-6">
                      <div className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-bold text-lg shadow-xl">
                        {experience.price}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3 text-balance">
                    {experience.title}
                  </h2>
                  <p className="text-xl text-accent mb-6 font-semibold">{experience.subtitle}</p>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-8">{experience.description}</p>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {experience.features.map((feature) => (
                      <div key={feature.text} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <feature.icon className="w-5 h-5 text-accent" />
                        </div>
                        <span className="text-sm text-white font-medium">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    asChild
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <a href="/reservations">{experience.cta}</a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Cards Section */}
      <section className="py-20 px-6 bg-primary">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-secondary/40 border-accent overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                <img
                  src="/champagne-selection-luxury-fine-dining-drinks.jpg"
                  alt="Gift Cards"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
                  Gift the Ultimate Experience
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                  Share the gift of culinary excellence. Our gift cards are perfect for any occasion and can be applied
                  to any experience or dining reservation.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl w-fit"
                >
                  <a href="/reservations">Purchase Gift Card</a>
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-secondary text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-balance">Ready to Create Memories?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 text-pretty">
            Every experience is designed to exceed expectations. Reserve your journey today.
          </p>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 transition-all duration-300 shadow-lg hover:shadow-xl bg-transparent"
          >
            <a href="/reservations">Make a Reservation</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
