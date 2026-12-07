export default function ReactNativeHero() {
  const trustBadges = [
    {
      name: 'Clutch',
      url: 'https://clutch.co/profile/inceptives-digital',
      src: '/assets/clutch.png',
      alt: 'Clutch 5.0 Rating',
    },
    {
      name: 'Bark',
      url: 'https://www.bark.com/en/us/b/inceptives-digital/Pww4ae/',
      src: '/assets/bark.png',
      alt: 'Bark 5.0 Rating',
    },
    {
      name: 'Trustpilot',
      url: 'https://www.trustpilot.com/review/inceptivesdigital.com',
      src: '/assets/trustpilot.png',
      alt: 'Trustpilot 4.7 Rating',
    },
  ]

  return (
    <section
      className="relative min-h-[640px] lg:min-h-[92vh] flex items-center pt-28 sm:pt-36 lg:pt-36 pb-0 lg:pb-24 bg-[#000000] overflow-hidden"
    >
      <img
        src="/assets/react-native/reactnative.png"
        alt=""
        aria-hidden="true"
        width={1448}
        height={1031}
        fetchPriority="high"
        decoding="sync"
        loading="eager"
        className="hidden lg:block absolute right-0 top-0 h-full w-auto object-contain pointer-events-none select-none"
      />
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start text-left pb-8 lg:pb-0">
            <h1 className="text-[#00CE44] text-sm sm:text-base lg:text-[17px] font-bold block mb-3">
              React Native App Development Company
            </h1>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white tracking-tight leading-[1.18] mb-5 max-w-2xl">
              Custom React Native Application Development for Cross-Platform Business Growth
            </h2>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl font-normal">
              Inceptives Digital brings eight years of mobile engineering experience to React Native application development for iOS and Android. Backed by 150+ developers, the studio delivers custom React Native applications with native integrations and architecture that supports future product growth.
            </p>

            {/* Rectangular CTA Button */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-[#00CE44] hover:bg-[#00b83d] text-black font-semibold text-sm sm:text-base transition-colors border-0"
              >
                Consult Our React Native Experts
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-transparent hover:bg-white/10 border border-white text-white font-medium text-sm sm:text-base transition-colors"
              >
                Schedule A Call
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-9">
              {trustBadges.map((badge) => (
                <a
                  key={badge.name}
                  href={badge.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src={badge.src}
                    alt={badge.alt}
                    width={120}
                    height={44}
                    className="h-9 sm:h-11 w-auto object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Mobile/Tablet fallback image */}
          <div className="lg:hidden flex justify-center w-full">
            <img
              src="/assets/react-native/reactnative.png"
              alt="React Native App Development Company"
              width={1448}
              height={1031}
              fetchPriority="high"
              decoding="sync"
              className="w-full max-w-[520px] h-auto object-cover select-none"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
