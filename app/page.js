'use client'

import Link from "next/link"
import { useTheme } from "@/components/ThemeProvider"

export default function Home() {
  const { isDark, mounted } = useTheme()

  if (!mounted) return null

  return (
    <main className={`${isDark ? 'bg-slate-950' : 'bg-gradient-to-b from-cream via-white to-beige'}`}>
      {/* Hero Section with Background Image */}
      <section className={`relative w-full h-96 flex items-center justify-center overflow-hidden ${isDark ? 'bg-gradient-to-br from-slate-800 to-slate-900' : 'bg-gradient-to-br from-sage/20 via-mint to-peach/30'}`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-40 h-40 bg-sage rounded-full mix-blend-multiply animate-pulse"></div>
          <div className="absolute top-40 right-20 w-40 h-40 bg-mint rounded-full mix-blend-multiply animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/3 w-40 h-40 bg-peach rounded-full mix-blend-multiply animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="text-6xl mb-6 animate-bounce">📖✨</div>
          <h1 className={`text-6xl font-black mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Your Stories, Your Voice, Your Platform
          </h1>
          <p className={`text-xl mb-8 max-w-2xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Join a vibrant community of student writers. Share your ideas, discover new perspectives, and build a culture of creativity.
          </p>
          
          <div className="flex justify-center gap-6 flex-wrap">
            <Link href="/library">
              <button className={`${isDark ? 'bg-gold text-slate-900' : 'bg-sage text-white'} px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition transform`}>
                Explore Library →
              </button>
            </Link>
            <Link href="/write">
              <button className={`${isDark ? 'bg-slate-700 text-gold border-gold' : 'bg-white text-sage border-sage'} border-2 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition transform`}>
                Start Writing ✍️
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 px-6 ${isDark ? 'bg-slate-900' : 'bg-white'} border-y ${isDark ? 'border-slate-800' : 'border-beige'}`}>
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8 text-center">
          <div>
            <div className={`text-5xl font-bold ${isDark ? 'text-gold' : 'text-sage'} mb-2`}>2.5K+</div>
            <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>Stories Published</p>
          </div>
          <div>
            <div className={`text-5xl font-bold ${isDark ? 'text-gold' : 'text-sage'} mb-2`}>8.3K+</div>
            <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>Active Writers</p>
          </div>
          <div>
            <div className={`text-5xl font-bold ${isDark ? 'text-gold' : 'text-sage'} mb-2`}>50K+</div>
            <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>Monthly Readers</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-24 px-6 ${isDark ? 'bg-slate-950' : 'bg-cream'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-5xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Why Choose CozyPages?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`p-8 rounded-2xl shadow-lg ${isDark ? 'bg-slate-800' : 'bg-white'} hover:shadow-2xl hover:scale-105 transition transform`}>
              <div className="text-5xl mb-4">📖</div>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Discover Stories
              </h3>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                Browse thousands of student-written pieces across every genre and topic you can imagine.
              </p>
            </div>

            <div className={`p-8 rounded-2xl shadow-lg ${isDark ? 'bg-slate-800' : 'bg-white'} hover:shadow-2xl hover:scale-105 transition transform`}>
              <div className="text-5xl mb-4">✍️</div>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Share Your Voice
              </h3>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                Publish your writing with ease. No gatekeepers, just your authentic voice reaching real readers.
              </p>
            </div>

            <div className={`p-8 rounded-2xl shadow-lg ${isDark ? 'bg-slate-800' : 'bg-white'} hover:shadow-2xl hover:scale-105 transition transform`}>
              <div className="text-5xl mb-4">🌱</div>
              <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Build Community
              </h3>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                Connect with fellow writers, get feedback, and grow together. Your tribe is waiting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 px-6 ${isDark ? 'bg-gradient-to-r from-slate-800 to-slate-900' : 'bg-gradient-to-r from-sage/40 to-mint/40'}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className={`text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Ready to Share Your Story?
          </h2>
          <p className={`text-lg mb-8 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Join thousands of students already publishing, reading, and connecting on CozyPages.
          </p>
          <Link href="/write">
            <button className={`${isDark ? 'bg-gold text-slate-900' : 'bg-sage text-white'} px-10 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition transform hover:scale-105`}>
              Get Started Today
            </button>
          </Link>
        </div>
      </section>
    </main>
  )
}
