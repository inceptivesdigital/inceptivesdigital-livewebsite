import { Link } from 'react-router-dom'

export default function EducationHero() {
  return (
    <section className="hero-auto-height relative flex flex-col items-center justify-start overflow-hidden bg-[#000000] text-white pt-28 sm:pt-32 lg:pt-36 pb-0">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-[1600px] relative z-20 text-center">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          {/* Centered Green Eyebrow H1 */}
          <h1 className="text-base sm:text-lg lg:text-[20px] font-bold text-[#00CE44] tracking-normal mb-3">
            Education App Development Company
          </h1>

          {/* Centered Bold White Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.14] mb-4 max-w-4xl">
            Shaping the Learning Experience with Custom EdTech App Development
          </h2>

          {/* Centered Subtitle */}
          <p className="text-white/90 text-sm sm:text-base lg:text-[16px] leading-relaxed font-normal mb-7 max-w-4xl">
            Inceptives Digital provides education app development services for schools, EdTech businesses, and educational institutions across the US. Our developers engineer custom mobile learning platforms with connected academic workflows, supporting institutions launching new digital products or modernizing existing systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#00CE44] text-black font-medium text-sm sm:text-base rounded-none hover:bg-[#00e04b] transition-all duration-200 cursor-pointer shadow-none"
            >
              Consult Our EdTech Development Team
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-transparent hover:bg-white/10 border border-white text-white font-medium text-sm sm:text-base transition-colors"
            >
              Schedule A Call
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Showcase Image below text so it never overlaps */}
      <div className="relative z-0 w-full -mt-8 sm:-mt-14 lg:-mt-24 pointer-events-none select-none">
        <img
          src="/assets/education/education-banner.png"
          alt="Education App Development Showcase"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-auto object-cover object-bottom block"
        />
      </div>
    </section>
  )
}
