'use client'

import Link from "next/link"
import { useTheme } from "./ThemeProvider"

export default function Navbar() {
  const { isDark, toggleTheme, mounted } = useTheme()

  if (!mounted) return null

  return (
    <nav className={`${isDark ? 'bg-slate-900 text-white' : 'bg-gradient-to-r from-sage to-mint'} px-8 py-5 flex justify-between items-center shadow-lg backdrop-blur-md sticky top-0 z-50`}>
      <div className="flex items-center gap-2">
        <span className="text-2xl">📚</span>
        <h1 className="text-xl font-bold">CozyPages</h1>
      </div>
      
      <div className="flex gap-8 items-center">
        <Link href="/" className="hover:opacity-80 transition">Home</Link>
        <Link href="/library" className="hover:opacity-80 transition">Library</Link>
        <Link href="/write" className="hover:opacity-80 transition">Writing Hub</Link>
        
        <button 
          onClick={toggleTheme}
          className={`p-2 rounded-full transition ${isDark ? 'bg-yellow-400 text-slate-900' : 'bg-slate-700 text-white'}`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
        
        <button className={`${isDark ? 'bg-gold text-slate-900' : 'bg-sage text-white'} px-5 py-2 rounded-xl font-semibold hover:shadow-lg transition`}>
          Login
        </button>
      </div>
    </nav>
  )
}
