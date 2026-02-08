'use client'

import { useEffect, useState } from 'react'
import { IntroductionSection } from '@/components/introduction-section'
import { FashionSection } from '@/components/fashion-section'
import { CookingSection } from '@/components/cooking-section'
import { TravelSection } from '@/components/travel-section'
import { LawSection } from '@/components/law-section'

const sections = [
  { id: 'intro', label: 'Home', component: IntroductionSection },
  { id: 'fashion', label: 'Fashion', component: FashionSection },
  { id: 'cooking', label: 'Cooking', component: CookingSection },
  { id: 'travel', label: 'Travel', component: TravelSection },
  { id: 'law', label: 'Law', component: LawSection },
]

const sectionIds = sections.map((s) => s.id)

export default function Home() {
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight

      sectionIds.forEach((id, index) => {
        const sectionElement = document.getElementById(id)
        if (sectionElement) {
          const { offsetTop, offsetHeight } = sectionElement
          if (
            scrollPosition >= offsetTop - windowHeight / 2 &&
            scrollPosition < offsetTop + offsetHeight - windowHeight / 2
          ) {
            setActiveSection(index)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-secondary">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-heading text-2xl text-primary">Spandita</h1>
          <div className="flex gap-6">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`text-sm font-medium transition-colors ${
                  activeSection === index
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-foreground/60 hover:text-primary'
                }`}
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Sections */}
      <div className="pt-16">
        {sections.map((section) => {
          const Component = section.component
          return (
            <section key={section.id} id={section.id}>
              <Component />
            </section>
          )
        })}
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-white/80 mb-4">
            © 2026 Spandita Hota. All rights reserved.
          </p>
          <p className="text-white/70 text-sm">
            Crafted with passion, creativity, and authenticity.
          </p>
        </div>
      </footer>
    </main>
  )
}
