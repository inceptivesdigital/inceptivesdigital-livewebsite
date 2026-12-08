export default function DubaiAwards() {
  const awards = [
    {
      title: 'Top Artificial Intelligence, 2026',
      org: 'RightFirms',
      logoSrc: '/assets/awards-images/award-rightfirms.png',
    },
    {
      title: 'Top Mobile App Development Companies',
      org: 'DesignRush',
      logoSrc: '/assets/awards-images/award-designrush.webp',
    },
    {
      title: 'Top Mobile App Development Company, 2025',
      org: 'SoftwareSuggest',
      logoSrc: '/assets/ios-app/top-mobile-app-development-company-2025.png',
    },
    {
      title: 'Top Trending, 2026',
      org: 'SoftwareWorld',
      logoSrc: '/assets/ai-development/top-rated-logo.png',
    },
    {
      title: 'Top Mobile App Developers, 2025',
      org: 'TopDevelopers',
      logoSrc: '/assets/awards-images/award-top-developers.png',
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#181818] text-white relative overflow-hidden border-t border-white/[0.06]">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
          <span className="text-[#00CE44] text-xs sm:text-sm font-semibold uppercase tracking-widest block mb-3">
            Awards &amp; Recognition
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.18] mb-5">
            Industry Recognition Behind the{' '}
            <span className="text-[#00CE44]">Products We Build</span>
          </h2>
          <p className="text-white/85 text-base sm:text-lg leading-relaxed font-normal">
            Inceptives Digital has earned recognition from Clutch, RightFirms, SoftwareWorld, and SoftwareSuggest for mobile app development, artificial intelligence, and digital services. These industry distinctions give businesses additional references when evaluating the expertise behind their next mobile application.
          </p>
        </div>

        {/* Static Row: All 5 Awards at Equal Uniform Size (Matching Homepage AwardsSection) */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-14 lg:gap-18 xl:gap-20">
          {awards.map((item) => (
            <div
              key={item.title + item.org}
              className="h-24 sm:h-28 lg:h-32 w-auto max-w-[130px] sm:max-w-[150px] lg:max-w-[170px] flex items-center justify-center transition-transform duration-200 hover:scale-105"
              title={`${item.org} - ${item.title}`}
            >
              <img
                src={item.logoSrc}
                alt={`${item.org} - ${item.title}`}
                className="max-h-full max-w-full w-auto h-auto object-contain select-none brightness-100"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
