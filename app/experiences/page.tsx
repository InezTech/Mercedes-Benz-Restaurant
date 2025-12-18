import { Navigation } from "@/components/navigation"
import { ExperiencesContent } from "@/components/experiences-content"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export const metadata = {
  title: "Experiences | Mercedes-Benz Restaurant",
  description: "Discover our exclusive dining experiences, from chef's table to wine pairings and private events.",
}

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen bg-primary">
      <Navigation />
      <ExperiencesContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
