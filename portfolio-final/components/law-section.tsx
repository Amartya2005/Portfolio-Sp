'use client'

export function LawSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-primary">
      <div className="max-w-3xl w-full text-center fade-in">
        <h2 className="font-heading text-5xl md:text-6xl text-white mb-8 text-balance">
          Law & Justice
        </h2>

        <div className="space-y-8 text-white/95">
          <p className="text-xl leading-relaxed text-balance">
            Beyond the camera and the kitchen, I carry a deep passion for law and justice.
          </p>

          <p className="text-lg leading-relaxed text-balance">
            I aspire to be a force for change, to understand the systems that govern us, and to
            advocate for those who need a voice. The law represents structure, fairness, and the
            power to create meaningful impact in society.
          </p>

          <div className="pt-8 border-t border-white/20">
            <p className="text-lg leading-relaxed text-balance">
              My journey toward law is driven by a conviction that every voice matters, and that
              justice should be accessible, fair, and equitable for all.
            </p>
          </div>
        </div>

        <div className="mt-16 slide-up-delay">
          <div className="inline-block bg-white/10 backdrop-blur px-8 py-6 rounded-xl border border-white/20">
            <p className="text-sm uppercase tracking-widest text-white/70 mb-2">Aspiration</p>
            <p className="text-2xl font-semibold text-white">Law Student & Future Advocate</p>
          </div>
        </div>
      </div>
    </section>
  )
}
