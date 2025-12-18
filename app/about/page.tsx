import { Navigation } from "@/components/navigation"
import { AboutContent } from "@/components/about-content"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export const metadata = {
  title: "About | Mercedes-Benz Restaurant",
  description:
    "Discover the story behind Mercedes-Benz Restaurant, where automotive excellence meets culinary innovation.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-primary">
      <Navigation />
      <AboutContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
