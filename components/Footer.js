'use client'

import Link from "next/link"
import { useTheme } from "./ThemeProvider"

export default function Footer() {
  const { isDark, mounted } = useTheme()

  if (!mounted) return null

  return (
    <footer className={`${isDark ? 'bg-slate-900 text-slate-400' : 'bg-slate-900 text-slate-300'} py-16 px-6 mt-20`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">📚 CozyPages</h3>
            <p>A platform built by students, for students. Share your stories and find your voice.</p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><Link href="/library" className="hover:text-white transition">Library</Link></li>
              <li><Link href="/write" className="hover:text-white transition">Write</Link></li>
              <li><a href="#" className="hover:text-white transition">Trending</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Community</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">Authors</a></li>
              <li><a href="#" className="hover:text-white transition">Readers</a></li>
              <li><a href="#" className="hover:text-white transition">Events</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">More</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-700 pt-8 text-center">
          <p className="text-sm">
            © 2026 CozyPages. Built with 🌱 by students, for students.
          </p>
        </div>
      </div>
    </footer>
  )
}
