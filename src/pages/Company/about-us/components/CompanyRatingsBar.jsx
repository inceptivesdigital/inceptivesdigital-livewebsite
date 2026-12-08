const GOOGLE_BADGE_IMG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 64" width="180" height="64">
    <g transform="translate(32,12) scale(0.95)">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"/>
      <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
    </g>
    <text x="64" y="31" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#FFFFFF">Google</text>
    <text x="90" y="52" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="13" fill="#FF9900">★★★★★ <tspan fill="#FFFFFF">5.0 Rating</tspan></text>
  </svg>`
)}`

export default function CompanyRatingsBar() {
  const reviews = [
    {
      platform: 'Clutch',
      badge: (
        <img
          src="/assets/clutch.png"
          alt="Clutch Rating Badge"
          className="max-h-11 sm:max-h-12 w-auto object-contain select-none opacity-90 group-hover:opacity-100 transition-opacity"
          loading="lazy"
        />
      ),
      url: 'https://clutch.co/profile/inceptives-digital',
    },
    {
      platform: 'Bark',
      badge: (
        <img
          src="/assets/bark.png"
          alt="Bark Rating Badge"
          className="max-h-11 sm:max-h-12 w-auto object-contain select-none opacity-90 group-hover:opacity-100 transition-opacity"
          loading="lazy"
        />
      ),
      url: 'https://www.bark.com/en/us/company/inceptives-digital/Pww4ae/',
    },
    {
      platform: 'Trustpilot',
      badge: (
        <img
          src="/assets/trustpilot.png"
          alt="Trustpilot Rating Badge"
          className="max-h-11 sm:max-h-12 w-auto object-contain select-none opacity-90 group-hover:opacity-100 transition-opacity"
          loading="lazy"
        />
      ),
      url: 'https://www.trustpilot.com/review/inceptivesdigital.com',
    },
    {
      platform: 'Google Reviews',
      badge: (
        <img
          src={GOOGLE_BADGE_IMG}
          alt="Google Rating Badge"
          className="max-h-11 sm:max-h-12 w-auto object-contain select-none opacity-90 group-hover:opacity-100 transition-opacity"
          loading="lazy"
        />
      ),
      url: 'https://www.google.com/search?q=inceptives+digital',
    },
  ]

  return (
    <section className="py-12 sm:py-16 bg-[#202020] border-t border-b border-white/10 relative overflow-hidden">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        {/* Top 4 Original Review Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-center justify-items-center text-center">
          {reviews.map((rev, i) => (
            <div key={i} className="flex flex-col items-center justify-center w-full max-w-[220px]">
              <a
                href={rev.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="group flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 hover:scale-105"
                title={`${rev.platform} Reviews`}
              >
                {/* Original Brand Image Badge */}
                <div className="h-12 sm:h-14 flex items-center justify-center">
                  {rev.badge}
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
