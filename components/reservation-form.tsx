"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Users, Mail, Phone, User } from "lucide-react"

export function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    experience: "",
    dietary: "",
    specialRequests: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // Form submission logic would go here
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-6 bg-primary">
        <Card className="max-w-2xl w-full bg-secondary/40 border-accent shadow-2xl">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">Reservation Confirmed</h2>
            <p className="text-primary-foreground/70 text-lg mb-6 leading-relaxed">
              Thank you for choosing Mercedes-Benz Restaurant. We have received your reservation request and will send
              you a confirmation email within 24 hours.
            </p>
            <p className="text-primary-foreground font-semibold mb-8">
              We look forward to welcoming you for an unforgettable dining experience.
            </p>
            <Button
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <a href="/">Return to Home</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-16 px-6 bg-secondary text-primary-foreground">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4 text-balance">Reserve Your Table</h1>
          <p className="text-lg lg:text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty">
            Begin your journey into culinary excellence. Complete the form below and our team will confirm your
            reservation.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 px-6 bg-primary">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-secondary/40 border-accent/20 shadow-2xl">
            <CardHeader className="border-b border-accent/20 p-8">
              <CardTitle className="text-2xl font-bold text-primary-foreground">Reservation Details</CardTitle>
              <p className="text-primary-foreground/70 mt-2">All fields are required unless marked optional</p>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-primary-foreground border-b border-accent/20 pb-2">
                    Personal Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-primary-foreground font-medium flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="John Doe"
                        required
                        className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-primary-foreground font-medium flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="john@example.com"
                        required
                        className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-primary-foreground font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="+49 123 456 7890"
                      required
                      className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground"
                    />
                  </div>
                </div>

                {/* Reservation Details */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-primary-foreground border-b border-accent/20 pb-2">
                    Reservation Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-primary-foreground font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Preferred Date
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        required
                        className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time" className="text-primary-foreground font-medium flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Preferred Time
                      </Label>
                      <Select value={formData.time} onValueChange={(value) => handleChange("time", value)}>
                        <SelectTrigger className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent className="bg-primary text-primary-foreground">
                          <SelectItem value="18:00">6:00 PM</SelectItem>
                          <SelectItem value="18:30">6:30 PM</SelectItem>
                          <SelectItem value="19:00">7:00 PM</SelectItem>
                          <SelectItem value="19:30">7:30 PM</SelectItem>
                          <SelectItem value="20:00">8:00 PM</SelectItem>
                          <SelectItem value="20:30">8:30 PM</SelectItem>
                          <SelectItem value="21:00">9:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="guests" className="text-primary-foreground font-medium flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Number of Guests
                      </Label>
                      <Select value={formData.guests} onValueChange={(value) => handleChange("guests", value)}>
                        <SelectTrigger className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground">
                          <SelectValue placeholder="Select guests" />
                        </SelectTrigger>
                        <SelectContent className="bg-primary text-primary-foreground">
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </SelectItem>
                          ))}
                          <SelectItem value="9+">9+ Guests (Private Dining)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-primary-foreground font-medium">
                      Dining Experience
                    </Label>
                    <Select value={formData.experience} onValueChange={(value) => handleChange("experience", value)}>
                      <SelectTrigger className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground">
                        <SelectValue placeholder="Select experience" />
                      </SelectTrigger>
                      <SelectContent className="bg-primary text-primary-foreground">
                        <SelectItem value="a-la-carte">À La Carte</SelectItem>
                        <SelectItem value="tasting-menu">Grand Tasting Menu</SelectItem>
                        <SelectItem value="chefs-table">Chef's Table Experience</SelectItem>
                        <SelectItem value="wine-dine">Wine & Dine Experience</SelectItem>
                        <SelectItem value="private-dining">Private Dining Room</SelectItem>
                        <SelectItem value="masterclass">Culinary Masterclass</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-primary-foreground border-b border-accent/20 pb-2">
                    Additional Information
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="dietary" className="text-primary-foreground font-medium">
                      Dietary Preferences <span className="text-primary-foreground/70 font-normal">(Optional)</span>
                    </Label>
                    <Input
                      id="dietary"
                      value={formData.dietary}
                      onChange={(e) => handleChange("dietary", e.target.value)}
                      placeholder="Vegetarian, gluten-free, allergies, etc."
                      className="bg-primary border-accent/30 focus:border-accent focus:ring-accent text-primary-foreground"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialRequests" className="text-primary-foreground font-medium">
                      Special Requests <span className="text-primary-foreground/70 font-normal">(Optional)</span>
                    </Label>
                    <Textarea
                      id="specialRequests"
                      value={formData.specialRequests}
                      onChange={(e) => handleChange("specialRequests", e.target.value)}
                      placeholder="Birthday celebration, anniversary, accessibility needs, seating preferences..."
                      rows={4}
                      className="bg-primary border-accent/30 focus:border-accent focus:ring-accent resize-none text-primary-foreground"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl text-base py-6"
                >
                  Submit Reservation Request
                </Button>

                <p className="text-sm text-primary-foreground/60 text-center">
                  By submitting this form, you agree to our cancellation policy. Reservations can be modified or
                  cancelled up to 48 hours in advance.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">Need Assistance?</h2>
            <p className="text-lg text-primary-foreground/70">Our team is here to help with your reservation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-border hover:border-accent transition-all duration-300 hover:shadow-xl text-center bg-primary">
              <CardContent className="p-8">
                <Phone className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary-foreground mb-2">Phone</h3>
                <p className="text-primary-foreground/70 mb-3">Monday - Sunday</p>
                <a
                  href="tel:+4989123456789"
                  className="text-accent font-semibold hover:text-accent/80 transition-colors"
                >
                  +49 89 123 456 789
                </a>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-all duration-300 hover:shadow-xl text-center bg-primary">
              <CardContent className="p-8">
                <Mail className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary-foreground mb-2">Email</h3>
                <p className="text-primary-foreground/70 mb-3">We respond within 24 hours</p>
                <a
                  href="mailto:reservations@mercedes-benz-restaurant.de"
                  className="text-accent font-semibold hover:text-accent/80 transition-colors break-all"
                >
                  reservations@mb-restaurant.de
                </a>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-accent transition-all duration-300 hover:shadow-xl text-center bg-primary">
              <CardContent className="p-8">
                <Calendar className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary-foreground mb-2">Hours</h3>
                <p className="text-primary-foreground/70 mb-3">
                  Dinner: Tuesday - Saturday
                  <br />
                  6:00 PM - 11:00 PM
                </p>
                <p className="text-accent font-semibold">Closed Sunday & Monday</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
