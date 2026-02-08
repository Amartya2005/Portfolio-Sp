'use client'

import { useState } from 'react'
import { ImageModal } from './image-modal'

const cookingImages = [
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2016.jpeg',
    alt: 'Spiced chicken curry - Home cooked comfort',
  },
]

export function CookingSection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-background">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-16 fade-in">
          <h2 className="font-heading text-5xl md:text-6xl text-primary mb-4 text-balance">
            Culinary Creations
          </h2>
          <p className="text-xl text-foreground/70 text-balance">
            Cooking with love, warmth, and creative passion
          </p>
        </div>

        {/* Hero Image */}
        <div className="fade-in-scale">
          <button
            onClick={() => setSelectedImage(0)}
            className="w-full group relative overflow-hidden rounded-2xl shadow-2xl hover-zoom cursor-pointer"
          >
            <img
              src={cookingImages[0].src || "/placeholder.svg"}
              alt={cookingImages[0].alt}
              className="w-full h-auto object-cover max-h-[600px]"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/95 backdrop-blur px-8 py-4 rounded-full">
                <p className="text-slate-900 font-semibold">View Full Size</p>
              </div>
            </div>
          </button>
        </div>

        {/* Description */}
        <div className="mt-12 max-w-2xl mx-auto fade-in-delay-1">
          <h3 className="font-heading text-2xl text-primary mb-4">Spiced Chicken Curry</h3>
          <p className="text-foreground/70 leading-relaxed">
            There's something magical about taking simple ingredients and transforming them into
            something extraordinary. Cooking is my way of expressing creativity, sharing warmth,
            and bringing people together around the table.
          </p>
        </div>
      </div>

      {selectedImage !== null && (
        <ImageModal
          images={cookingImages}
          initialIndex={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </section>
  )
}
