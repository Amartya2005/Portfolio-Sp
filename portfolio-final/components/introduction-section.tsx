'use client'

export function IntroductionSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-background">
      <div className="max-w-4xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image with overlay text */}
          <div className="relative fade-in-scale">
            <div className="relative overflow-hidden rounded-xl shadow-2xl">
              <img
                src="/images/whatsapp-20image-202026-02-08-20at-2016.jpeg"
                alt="Spandita Hota - Self-acceptance portrait"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-sm leading-relaxed text-pretty max-w-xs">
                  I may not fit beauty standards, but I'm beautiful inside & out. Which gives me
                  confidence to choose myself every single day.
                </p>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="fade-in-delay-1">
            <h1 className="font-heading text-5xl md:text-6xl leading-tight text-primary mb-6">
              Spandita Hota
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed mb-8">
              I'm a keen girl with ADHD and occasional mood swings, on the road to becoming a
              content creator.
            </p>
            <p className="text-base text-foreground/60 leading-relaxed mb-8">
              Expressive. Confident. Authentic. I believe in celebrating individuality and
              challenging conventional standards. This space is where I share my passions, my
              journey, and my truth.
            </p>
            <div className="space-y-3">
              <div className="slide-up-delay">
                <h3 className="font-semibold text-primary text-sm uppercase tracking-wide">
                  Interests
                </h3>
                <p className="text-foreground/70 mt-1">Fashion • Cooking • Travel • Law & Justice</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
