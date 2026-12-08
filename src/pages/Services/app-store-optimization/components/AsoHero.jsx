import { Link } from 'react-router-dom'

export default function AsoHero() {
  const trustBadges = [
    {
      name: 'Clutch',
      url: 'https://clutch.co/profile/inceptives-digital',
      src: '/assets/clutch.png',
      alt: 'Clutch Review Badge',
    },
    {
      name: 'Bark',
      url: 'https://www.bark.com/en/us/b/inceptives-digital/Pww4ae/',
      src: '/assets/bark.png',
      alt: 'Bark Review Badge',
    },
    {
      name: 'Trustpilot',
      url: 'https://www.trustpilot.com/review/inceptivesdigital.com',
      src: '/assets/trustpilot.png',
      alt: 'Trustpilot Review Badge',
    },
  ]

  return (
    <section className="relative min-h-[640px] lg:min-h-[88vh] flex items-center pt-28 sm:pt-36 lg:pt-36 pb-0 lg:pb-20 bg-black overflow-hidden">
      <img
        src="/assets/app-store-optimization/aos-banner.png"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        loading="eager"
        decoding="sync"
        className="hidden lg:block pointer-events-none absolute right-0 bottom-0 h-[88%] xl:h-[96%] 2xl:h-full w-auto object-contain"
      />
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left pb-8 lg:pb-0">
            <h1 className="text-[#00CE44] text-sm sm:text-base lg:text-[17px] font-bold block mb-3">
              App Store Optimization Services
            </h1>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white tracking-tight leading-[1.18] mb-5 max-w-2xl">
              Your App Deserves Better Visibility in App Stores
            </h2>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl font-normal">
              The Apple App Store holds over 1.8 million apps. Google Play holds more than 3.5 million. Visibility inside those stores does not happen by accident; it gets built, measured, and refined. Inceptives Digital is a digital product studio that treats App Store Optimization services as a discipline within a wider{' '}
              <Link
                to="/mobile-app-development"
                className="underline font-normal text-[#00CE44] hover:opacity-80 transition-colors"
              >
                mobile app development company
              </Link>{' '}
              practice. The work is grounded in conversion data, search behavior, and the specific category dynamics your app competes in.
            </p>

            {/* Rectangular Button (Sharp Corners, Zero Shadow) */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-[#00CE44] hover:bg-[#00b83d] text-black font-semibold text-sm sm:text-base transition-colors border-0"
              >
                Get Your Free ASO Audit
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-transparent hover:bg-white/10 border border-white text-white font-medium text-sm sm:text-base transition-colors"
              >
                Schedule A Call
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              {trustBadges.map((badge) => (
                <a
                  key={badge.name}
                  href={badge.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="opacity-90 hover:opacity-100 transition-opacity"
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

          {/* Mobile / Tablet Right-Bottom Banner Image */}
          <div className="lg:hidden flex justify-end w-full -mr-4 sm:-mr-6">
            <img
              src="/assets/app-store-optimization/aos-banner.png"
              alt="App Store Optimization Services"
              width={1258}
              height={899}
              className="w-full max-w-[520px] h-auto object-cover object-right-bottom block select-none"
              fetchPriority="high"
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
