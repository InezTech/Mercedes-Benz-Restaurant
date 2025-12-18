import { Navigation } from "@/components/navigation"
import { ReservationForm } from "@/components/reservation-form"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export const metadata = {
  title: "Reservations | Mercedes-Benz Restaurant",
  description: "Reserve your table at Mercedes-Benz Restaurant and experience culinary excellence.",
}

export default function ReservationsPage() {
  return (
    <main className="min-h-screen bg-primary">
      <Navigation />
      <ReservationForm />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
