import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactContent() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">Contact Us</h1>
          <p className="text-xl lg:text-2xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
            We're here to assist you with reservations, inquiries, or any special requests.
          </p>
        </div>
      </section>

      {/* Contact Information Grid */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]">
              <CardContent className="p-8">
                <MapPin className="w-12 h-12 text-accent mb-6" />
                <h3 className="text-2xl font-semibold text-primary-foreground mb-4">Location</h3>
                <p className="text-primary-foreground/70 leading-relaxed text-lg">
                  Mercedes-Benz Restaurant
                  <br />
                  Unter den Linden 77
                  <br />
                  10117 Berlin, Germany
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Unter+den+Linden+77+10117+Berlin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-accent font-semibold hover:text-accent/80 transition-colors"
                >
                  Get Directions →
                </a>
              </CardContent>
            </Card>

            <Card className="bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]">
              <CardContent className="p-8">
                <Phone className="w-12 h-12 text-accent mb-6" />
                <h3 className="text-2xl font-semibold text-primary-foreground mb-4">Phone</h3>
                <p className="text-primary-foreground/70 mb-4">Available every day from 10 AM - 10 PM</p>
                <p className="text-lg">
                  <span className="text-primary-foreground font-semibold">Reservations:</span>
                  <br />
                  <a
                    href="tel:+4989123456789"
                    className="text-accent hover:text-accent/80 transition-colors font-semibold"
                  >
                    +49 89 123 456 789
                  </a>
                </p>
                <p className="text-lg mt-4">
                  <span className="text-primary-foreground font-semibold">Private Events:</span>
                  <br />
                  <a
                    href="tel:+4989123456790"
                    className="text-accent hover:text-accent/80 transition-colors font-semibold"
                  >
                    +49 89 123 456 790
                  </a>
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]">
              <CardContent className="p-8">
                <Mail className="w-12 h-12 text-accent mb-6" />
                <h3 className="text-2xl font-semibold text-primary-foreground mb-4">Email</h3>
                <p className="text-primary-foreground/70 mb-4">We respond within 24 hours</p>
                <p className="text-lg space-y-2">
                  <span className="block">
                    <span className="text-primary-foreground font-semibold">General:</span>
                    <br />
                    <a
                      href="mailto:info@mercedes-benz-restaurant.de"
                      className="text-accent hover:text-accent/80 transition-colors"
                    >
                      info@mb-restaurant.de
                    </a>
                  </span>
                  <span className="block">
                    <span className="text-primary-foreground font-semibold">Reservations:</span>
                    <br />
                    <a
                      href="mailto:reservations@mercedes-benz-restaurant.de"
                      className="text-accent hover:text-accent/80 transition-colors"
                    >
                      reservations@mb-restaurant.de
                    </a>
                  </span>
                  <span className="block">
                    <span className="text-primary-foreground font-semibold">Private Events:</span>
                    <br />
                    <a
                      href="mailto:events@mercedes-benz-restaurant.de"
                      className="text-accent hover:text-accent/80 transition-colors"
                    >
                      events@mb-restaurant.de
                    </a>
                  </span>
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary/40 border-accent/20 hover:border-accent transition-all duration-300 hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]">
              <CardContent className="p-8">
                <Clock className="w-12 h-12 text-accent mb-6" />
                <h3 className="text-2xl font-semibold text-primary-foreground mb-4">Opening Hours</h3>
                <div className="space-y-3 text-lg">
                  <p className="flex justify-between">
                    <span className="text-primary-foreground/70">Tuesday - Thursday:</span>
                    <span className="text-primary-foreground font-semibold">6:00 PM - 11:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-primary-foreground/70">Friday - Saturday:</span>
                    <span className="text-primary-foreground font-semibold">6:00 PM - 12:00 AM</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-primary-foreground/70">Sunday - Monday:</span>
                    <span className="text-accent font-semibold">Closed</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map - Embedded Google Maps centered on address */}
          <Card className="bg-secondary/40 border-accent/20 overflow-hidden shadow-2xl">
            <div className="relative h-96">
              <iframe
                src="https://www.google.com/maps?q=Unter+den+Linden+77+10117+Berlin&hl=de&z=15&output=embed"
                title="Mercedes-Benz Restaurant location in Berlin"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              {/* Overlay button — keep visible but allow interaction with iframe */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end justify-center p-8 pointer-events-none">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Unter+den+Linden+77+10117+Berlin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground rounded-md font-semibold text-lg hover:bg-accent/90 transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
