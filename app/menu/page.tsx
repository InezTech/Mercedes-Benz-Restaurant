import { Navigation } from "@/components/navigation"
import { MenuContent } from "@/components/menu-content"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export const metadata = {
  title: "Menu | Mercedes-Benz Restaurant",
  description: "Explore our exquisite menu featuring Michelin-starred cuisine with precision and artistry.",
}

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-primary">
      <Navigation />
      <MenuContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
