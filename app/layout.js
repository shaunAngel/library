'use client'

import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ThemeProvider } from "@/components/ThemeProvider"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-brown dark:text-white dark:bg-slate-950">
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
