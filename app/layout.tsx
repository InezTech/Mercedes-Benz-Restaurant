import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Mercedes-Benz Restaurant | Where Precision Meets Culinary Excellence",
  description:
    "Experience the world's first culinary venture by Mercedes-Benz. Where automotive precision meets gastronomic artistry in every dish. Located in Berlin, Germany.",
  keywords: [
    "Mercedes-Benz Restaurant",
    "Fine Dining Berlin",
    "Michelin Star Restaurant",
    "Luxury Restaurant Germany",
    "Gourmet Dining",
  ],
  authors: [{ name: "Mercedes-Benz Restaurant" }],
  creator: "Mercedes-Benz Restaurant",
  publisher: "Mercedes-Benz",
  generator: "v0.app",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mercedes-benz-restaurant.de",
    siteName: "Mercedes-Benz Restaurant",
    title: "Mercedes-Benz Restaurant | Where Precision Meets Culinary Excellence",
    description:
      "Experience the world's first culinary venture by Mercedes-Benz. Where automotive precision meets gastronomic artistry.",
    images: [
      {
        url: "/luxury-fine-dining-restaurant-elegant-table-settin.jpg",
        width: 1200,
        height: 630,
        alt: "Mercedes-Benz Restaurant Fine Dining",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mercedes-Benz Restaurant | Where Precision Meets Culinary Excellence",
    description: "Experience the world's first culinary venture by Mercedes-Benz.",
    images: ["/luxury-fine-dining-restaurant-elegant-table-settin.jpg"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: "#0a0a0a",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
