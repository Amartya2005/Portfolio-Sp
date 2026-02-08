'use client'

import { useState } from 'react'
import { ImageModal } from './image-modal'

const fashionImages = [
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2016.jpeg',
    alt: 'Saree style - Red and teal ensemble',
  },
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2016.jpeg',
    alt: 'Saree styling - Side profile',
  },
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2016.jpeg',
    alt: 'Beach saree styling - Elegant blue ensemble',
  },
]

export function FashionSection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [backgroundImage] = useState(
    '/images/whatsapp-20image-202026-02-08-20at-2016.jpeg'
  )

  return (
    <section
      className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl w-full">
        <div className="text-center mb-16 fade-in">
          <h2 className="font-heading text-5xl md:text-6xl text-white mb-4 text-balance">
            Fashion & Style
          </h2>
          <p className="text-xl text-white/90 text-balance">
            Expressing myself through traditional elegance and bold choices
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {fashionImages.map((image, index) => (
            <div key={index} className="fade-in-delay-1">
              <button
                onClick={() => setSelectedImage(index)}
                className="w-full group relative overflow-hidden rounded-xl shadow-2xl hover-zoom cursor-pointer"
              >
                <img
                  src={image.src || "/images/fashion-1.jpg", "/images/fashion-2.jpg"}
                  alt={image.alt}
                  className="w-full h-auto object-cover transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-slate-900 font-semibold">View Full Size</p>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <ImageModal
          images={fashionImages}
          initialIndex={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </section>
  )
}
