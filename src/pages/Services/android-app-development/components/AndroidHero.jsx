import { Link } from 'react-router-dom'

export default function AndroidHero() {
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
    <section className="relative min-h-[100dvh] flex flex-col justify-end pt-28 sm:pt-36 lg:pt-40 pb-0 bg-[#000000] overflow-hidden">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start text-left pb-12 sm:pb-16 lg:pb-24">
            <h1 className="text-[#00CE44] text-sm sm:text-base lg:text-[17px] font-bold block mb-3">
              Android App Development Company in USA
            </h1>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white tracking-tight leading-[1.18] mb-5 max-w-2xl">
              Custom Android Apps Engineered Around Your Business Goals
            </h2>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl font-normal">
              Build an Android application that keeps pace with your business demands. Inceptives Digital delivers custom Android app development services for startups and enterprises across the USA, with native Kotlin engineering for performance-intensive projects. Whether you&apos;re entering a new market or replacing an outdated application, get an Android product that performs reliably across smartphones, tablets, foldables, wearables, Android TV, and automotive displays.
            </p>

            {/* Rectangular Buttons (Sharp Corners, Zero Shadow) */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-[#00CE44] hover:bg-[#00b83d] text-black font-medium text-sm sm:text-base transition-colors border-0"
              >
                Consult Our Android Expert
              </a>

              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-transparent hover:bg-white/5 border border-white text-white font-medium text-sm sm:text-base transition-colors"
              >
                Explore Our Work
              </Link>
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
                    className="h-9 sm:h-11 w-auto object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Android App Preview anchored flush to bottom */}
          <div className="lg:col-span-6 xl:col-span-5 flex justify-center lg:justify-end items-end self-end leading-none">
            <div className="w-full max-w-[520px] lg:max-w-[580px] flex items-end lg:-mb-px">
              <img
                src="/assets/android-app/banner-android.webp"
                alt="Custom Android App Development Preview"
                width={740}
                height={880}
                fetchPriority="high"
                decoding="sync"
                className="w-full h-auto object-contain object-bottom block select-none"
                loading="eager"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
