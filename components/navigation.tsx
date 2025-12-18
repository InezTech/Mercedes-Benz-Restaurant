"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/menu", label: "MENU" },
    { href: "/about", label: "ABOUT" },
    { href: "/experiences", label: "EXPERIENCES" },
    { href: "/reservations", label: "RESERVATIONS" },
    { href: "/contact", label: "CONTACT" },
  ]

  const isHomePage = pathname === "/"
  const navBg =
    isHomePage && !scrolled
      ? "bg-primary/60 backdrop-blur-md border-b border-transparent"
      : "bg-primary backdrop-blur-md border-b border-accent/20"

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          <Link href="/" className="flex flex-col items-start group py-4">
            <div className="flex items-center gap-2">
              <span className="text-primary-foreground font-bold text-base tracking-wide">MERCEDES-BENZ</span>
              <div className="w-px h-4 bg-accent/60" />
              <span className="text-primary-foreground/90 text-[11px] uppercase tracking-[0.25em] font-medium">
                RESTAURANT
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-6 text-primary-foreground text-[11px] font-medium tracking-[0.15em] uppercase group transition-colors hover:text-accent"
                >
                  {link.label}
                  <span
                    className={`absolute bottom-4 left-0 h-[2px] bg-accent transition-all duration-300 origin-left ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-4">
            <Button
              asChild
              className="hidden sm:inline-flex bg-accent text-accent-foreground hover:bg-primary-foreground hover:text-primary border-2 border-accent transition-all duration-300 font-semibold text-[11px] uppercase tracking-[0.15em] px-6 py-5 luxury-button"
            >
              <Link href="/reservations">Reserve Now</Link>
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-accent p-2 hover:bg-accent/10 rounded-md transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="lg:hidden py-6 animate-slide-in-right relative z-50">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-primary-foreground text-sm font-medium tracking-wider py-3 px-4 rounded-md transition-all ${
                        isActive ? "bg-accent/20 text-accent border-l-2 border-accent" : "hover:bg-primary-foreground/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )
                })}
                <Button
                  asChild
                  className="bg-accent text-accent-foreground hover:bg-accent/90 mt-4 uppercase tracking-wider"
                >
                  <Link href="/reservations" onClick={() => setMobileMenuOpen(false)}>
                    Reserve Now
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  )
}
