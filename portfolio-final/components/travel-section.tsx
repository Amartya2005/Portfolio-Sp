'use client'

import { useState } from 'react'
import { ImageModal } from './image-modal'

const travelImages = [
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2017.jpeg',
    alt: 'Misty mountain town at sunrise',
  },
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2017.jpeg',
    alt: 'Tropical beach with palm trees',
  },
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2017.jpeg',
    alt: 'Gateway of India - Mumbai landmark',
  },
  {
    src: '/images/whatsapp-20image-202026-02-08-20at-2017.jpeg',
    alt: 'Serene beach sunset with palm trees',
  },
]

export function TravelSection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-background">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-16 fade-in">
          <h2 className="font-heading text-5xl md:text-6xl text-primary mb-4 text-balance">
            Wanderlust
          </h2>
          <p className="text-xl text-foreground/70 text-balance">
            Exploring the world, one destination at a time
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {travelImages.map((image, index) => (
            <div key={index} className="fade-in-delay-1">
              <button
                onClick={() => setSelectedImage(index)}
                className="w-full group relative overflow-hidden rounded-xl shadow-lg hover-zoom cursor-pointer aspect-square"
              >
                <img
                  src={image.src || "/images/travel-1.jpg", "/images/travel-2.jpg", "/images/travel-3.jpg", "/images/travel-4.jpg"}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4">
                  <p className="text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-balance">
                    {image.alt}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mt-16 max-w-2xl mx-auto fade-in-delay-2 text-center">
          <p className="text-foreground/70 leading-relaxed text-lg">
            Travel fuels my curiosity and expands my perspective. From serene mountain towns to
            vibrant coastal destinations and iconic landmarks, each journey leaves an imprint on
            my heart and inspires my creative spirit.
          </p>
        </div>
      </div>

      {selectedImage !== null && (
        <ImageModal
          images={travelImages}
          initialIndex={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </section>
  )
}
