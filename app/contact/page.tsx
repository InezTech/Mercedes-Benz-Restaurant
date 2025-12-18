import { Navigation } from "@/components/navigation"
import { ContactContent } from "@/components/contact-content"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export const metadata = {
  title: "Contact | Mercedes-Benz Restaurant",
  description: "Get in touch with Mercedes-Benz Restaurant for inquiries, reservations, and more.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-primary">
      <Navigation />
      <ContactContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
