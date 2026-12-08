export default function FoundersRoadmapCTA() {
  const scrollToForm = () => {
    const el = document.getElementById('consultation-form')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#121317] bg-[image:url('/assets/homecta.png')] bg-cover bg-no-repeat bg-right lg:bg-center py-20 sm:py-24 lg:py-28">
      {/* Subtle overlay on small screens to guarantee text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#121317] via-[#121317]/95 to-transparent pointer-events-none md:hidden" />

      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px] relative z-10">
        <div className="max-w-2xl text-left">
          <h2 className="text-2xl sm:text-[30px] font-bold text-white tracking-tight leading-tight mb-5">
            Serious products need clear decisions before development starts
          </h2>

          <p className="text-[16px] sm:text-[18px] text-slate-300 leading-relaxed font-normal mb-8 max-w-xl">
            Tell us what the business needs to solve. We will help determine the right product path.
          </p>

          <div>
            <button
              type="button"
              onClick={scrollToForm}
              style={{ fontWeight: 500 }}
              className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-none bg-[#00CE44] hover:bg-[#00e04b] text-black font-medium text-[18px] tracking-tight transition-all duration-150 active:scale-95 shadow-none cursor-pointer border-0"
            >
              Start My Product Roadmap
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
