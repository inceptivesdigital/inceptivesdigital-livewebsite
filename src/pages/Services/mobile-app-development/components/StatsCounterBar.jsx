function EngineersFilledIcon({ className = 'w-11 h-11' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-6.5 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm13 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 14c-3.31 0-6 2.02-6 4.5V20h12v-1.5c0-2.48-2.69-4.5-6-4.5zm-7.5 1C2.57 15 1 16.34 1 18v2h4v-1.5c0-1.3.52-2.48 1.38-3.38-.57-.08-1.2-.12-1.88-.12zm15 0c-.68 0-1.31.04-1.88.12.86.9 1.38 2.08 1.38 3.38V20h4v-2c0-1.66-1.57-3-3.5-3z" />
    </svg>
  )
}

function IndustriesFilledIcon({ className = 'w-11 h-11' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M3 21h18v-2h-1V9a1 1 0 0 0-1-1h-5V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v15H3v2zm4-14h2v2H7V7zm4 0h2v2h-2V7zm-4 4h2v2H7v-2zm4 0h2v2h-2v-2zm-4 4h2v2H7v-2zm4 0h2v2h-2v-2zm5-4h2v2h-2v-2zm0 4h2v2h-2v-2z" />
    </svg>
  )
}

function ProductsDeliveredFilledIcon({ className = 'w-11 h-11' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M21 8.5l-9-5.2-9 5.2v7l9 5.2 9-5.2v-7zm-9-2.88l6.18 3.57L12 12.76 5.82 9.19 12 5.62zM5 11.02l6 3.46v4.9L5 15.92v-4.9zm14 4.9l-6 3.46v-4.9l6-3.46v4.9z" />
    </svg>
  )
}

function YearsExperienceFilledIcon({ className = 'w-11 h-11' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zm-7-8a4 4 0 1 0 4 4 4 4 0 0 0-4-4zm1 4.5h-2V14h1v1.5h1V16.5z" />
    </svg>
  )
}

export default function StatsCounterBar() {
  const stats = [
    {
      value: '150+',
      label: 'Software Engineers & Specialists',
      Icon: EngineersFilledIcon,
    },
    {
      value: '20+',
      label: 'Industries Served',
      Icon: IndustriesFilledIcon,
    },
    {
      value: '70+',
      label: 'Digital Products Delivered',
      Icon: ProductsDeliveredFilledIcon,
    },
    {
      value: '8+',
      label: 'Years in Product Engineering',
      Icon: YearsExperienceFilledIcon,
    },
  ]

  return (
    <section className="py-14 sm:py-16 bg-[#1d1d1d]">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
          {stats.map((s) => {
            const Icon = s.Icon
            return (
              <div key={s.label} className="flex flex-col items-center justify-center">
                <div className="w-11 h-11 mb-3 flex items-center justify-center">
                  <Icon className="w-11 h-11 select-none" />
                </div>
                <div className="text-[19px] font-bold text-[#00CE44] leading-[1.32] mb-2">
                  {s.value}
                </div>
                <div className="text-white text-[14px] sm:text-[15px] font-medium">
                  {s.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
