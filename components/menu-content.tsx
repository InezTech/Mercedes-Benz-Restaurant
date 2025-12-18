"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Flame, Fish } from "lucide-react"
import { useState } from "react"

const menuCategories = [
  {
    category: "Appetizers",
    subtitle: "Exquisite Beginnings",
    items: [
      {
        name: "Foie Gras Terrine",
        description: "With fig compote, brioche toast, and aged balsamic reduction",
        price: "42",
        dietary: ["gluten-free-option"],
        image: "/foie-gras-terrine-luxury-appetizer-fine-dining.jpg",
      },
      {
        name: "Oysters & Caviar",
        description: "Fresh oysters with Oscietra caviar, champagne mignonette",
        price: "58",
        dietary: ["gluten-free"],
        image: "/oysters-caviar-luxury-seafood-appetizer.jpg",
      },
      {
        name: "Burrata & Heirloom Tomatoes",
        description: "Artisanal burrata, heritage tomatoes, basil oil, microgreens",
        price: "34",
        dietary: ["vegetarian", "gluten-free"],
        image: "/burrata-heirloom-tomatoes-fine-dining-vegetarian.jpg",
      },
      {
        name: "Beef Tartare",
        description: "Hand-cut prime beef, quail egg, truffle oil, crostini",
        price: "38",
        dietary: [],
        image: "/beef-tartare-luxury-appetizer-fine-dining.jpg",
      },
    ],
  },
  {
    category: "Main Courses",
    subtitle: "Culinary Masterpieces",
    items: [
      {
        name: "Wagyu Beef Tenderloin",
        description: "A5 Japanese Wagyu, potato purée, seasonal vegetables, red wine jus",
        price: "125",
        dietary: ["gluten-free"],
        image: "/wagyu-beef-tenderloin-luxury-main-course.jpg",
      },
      {
        name: "Dover Sole Meunière",
        description: "Whole Dover sole, brown butter, capers, lemon, herb potatoes",
        price: "78",
        dietary: ["gluten-free"],
        image: "/dover-sole-meuniere-luxury-seafood-fine-dining.jpg",
      },
      {
        name: "Rack of Lamb",
        description: "Herb-crusted New Zealand lamb, ratatouille, rosemary jus",
        price: "92",
        dietary: [],
        image: "/rack-of-lamb-herb-crusted-fine-dining.jpg",
      },
      {
        name: "Lobster Thermidor",
        description: "Maine lobster, cognac cream sauce, gruyère, pommes Anna",
        price: "98",
        dietary: [],
        image: "/lobster-thermidor-luxury-seafood-main-course.jpg",
      },
      {
        name: "Truffle Risotto",
        description: "Carnaroli rice, black truffle, parmigiano reggiano, truffle oil",
        price: "68",
        dietary: ["vegetarian", "gluten-free"],
        image: "/truffle-risotto-luxury-vegetarian-fine-dining.jpg",
      },
      {
        name: "Duck Breast à l'Orange",
        description: "Pan-seared duck breast, orange gastrique, wild rice, asparagus",
        price: "82",
        dietary: ["gluten-free"],
        image: "/duck-breast-orange-fine-dining-main-course.jpg",
      },
    ],
  },
  {
    category: "Desserts",
    subtitle: "Sweet Perfection",
    items: [
      {
        name: "Chocolate Soufflé",
        description: "Dark chocolate soufflé, vanilla bean ice cream, raspberry coulis",
        price: "28",
        dietary: ["vegetarian"],
        image: "/chocolate-souffle-luxury-dessert-fine-dining.jpg",
      },
      {
        name: "Crème Brûlée",
        description: "Madagascar vanilla custard, caramelized sugar, fresh berries",
        price: "24",
        dietary: ["vegetarian", "gluten-free"],
        image: "/creme-brulee-luxury-dessert-french-cuisine.jpg",
      },
      {
        name: "Tarte Tatin",
        description: "Caramelized apple tart, calvados ice cream, caramel sauce",
        price: "26",
        dietary: ["vegetarian"],
        image: "/tarte-tatin-luxury-dessert-french-pastry.jpg",
      },
      {
        name: "Seasonal Fruit Pavlova",
        description: "Crisp meringue, fresh seasonal fruits, Chantilly cream",
        price: "22",
        dietary: ["vegetarian", "gluten-free"],
        image: "/fruit-pavlova-luxury-dessert-fine-dining.jpg",
      },
    ],
  },
  {
    category: "Beverages",
    subtitle: "Curated Selections",
    items: [
      {
        name: "Champagne Selection",
        description: "Dom Pérignon, Krug, Cristal — by the glass or bottle",
        price: "35+",
        dietary: [],
        image: "/champagne-selection-luxury-fine-dining-drinks.jpg",
      },
      {
        name: "Sommelier's Wine Pairing",
        description: "Five carefully selected wines to complement your tasting menu",
        price: "120",
        dietary: [],
        image: "/somm.png",
      },
      {
        name: "Artisanal Cocktails",
        description: "Craft cocktails featuring premium spirits and house-made ingredients",
        price: "22",
        dietary: [],
        image: "/or.png",
      },
      {
        name: "Non-Alcoholic Pairings",
        description: "Sophisticated non-alcoholic beverages curated by our sommelier",
        price: "45",
        dietary: [],
        image: "/on.png",
      },
    ],
  },
]

const dietaryIcons = {
  vegetarian: <Leaf className="w-4 h-4" />,
  "gluten-free": <Flame className="w-4 h-4" />,
  "gluten-free-option": <Flame className="w-4 h-4" />,
  seafood: <Fish className="w-4 h-4" />,
}

const dietaryLabels = {
  vegetarian: "Vegetarian",
  "gluten-free": "Gluten-Free",
  "gluten-free-option": "GF Option",
  seafood: "Seafood",
}

export function MenuContent() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredCategories =
    selectedCategory === "all" ? menuCategories : menuCategories.filter((cat) => cat.category === selectedCategory)

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">Our Menu</h1>
          <p className="text-xl lg:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
            Every dish is a testament to precision engineering and culinary artistry, crafted with the finest
            ingredients.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-40 bg-primary backdrop-blur-sm border-b border-accent/20 py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all duration-300 ${
                selectedCategory === "all"
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "bg-secondary text-primary-foreground hover:bg-accent/20"
              }`}
            >
              All
            </button>
            {menuCategories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat.category
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-secondary text-primary-foreground hover:bg-accent/20"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          {filteredCategories.map((category) => (
            <div key={category.category} className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-2">{category.category}</h2>
                <p className="text-lg text-primary-foreground/70">{category.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item) => (
                  <Card
                    key={item.name}
                    className="group overflow-hidden bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-500 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent group-hover:from-primary/80 transition-all duration-300" />

                      {/* Dietary Badges on Image */}
                      {item.dietary.length > 0 && (
                        <div className="absolute top-4 right-4 flex gap-2">
                          {item.dietary.map((diet) => (
                            <Badge
                              key={diet}
                              variant="secondary"
                              className="bg-background/90 text-foreground backdrop-blur-sm"
                            >
                              {dietaryIcons[diet as keyof typeof dietaryIcons]}
                              <span className="ml-1 text-xs">{dietaryLabels[diet as keyof typeof dietaryLabels]}</span>
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Price Badge */}
                      <div className="absolute bottom-4 right-4">
                        <Badge className="bg-accent text-accent-foreground text-base font-semibold px-4 py-2 shadow-lg">
                          €{item.price}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-primary-foreground mb-3 group-hover:text-accent transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-primary-foreground/70 leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-secondary text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-balance">Ready to Experience Excellence?</h2>
          <p className="text-lg text-primary-foreground/70 mb-8 text-pretty">
            Reserve your table and embark on an unforgettable culinary journey.
          </p>
          <a
            href="/reservations"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground rounded-md font-semibold text-lg hover:bg-accent/90 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            Make a Reservation
          </a>
        </div>
      </section>
    </div>
  )
}
