import React from 'react'
import { Link } from 'react-router-dom'

const marketChartData = [
  { year: '2020', value: 3.0 },
  { year: '2021', value: 5.6 },
  { year: '2022', value: 10.0 },
  { year: '2023', value: 12.7 },
  { year: '2024', value: 20.5 },
  { year: '2025', value: 33.0 },
  { year: '2026', value: 53.0 },
  { year: '2027', value: 85.0 },
]

const maxMarketValue = 85.0

export default function BlockchainMarketStats() {
  return (
    <section className="w-full bg-black text-white py-16 md:py-24">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Heading + 5 Bullets */}
          <div className="lg:col-span-6 text-left">
            <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.18] text-white mb-7">
              Why Businesses Are Investing in Blockchain Application Development
            </h2>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/90 text-[15px] sm:text-[16px] leading-[1.7] font-normal">
                <span className="w-2 h-2 rounded-full bg-[#00CE44] mt-2.5 shrink-0" />
                <span>
                  The global blockchain market is projected to grow from $32.99 billion in 2025 to $393.45 billion by 2030, driven by enterprise adoption across finance, healthcare, retail, and other industries. The{' '}
                  <Link
                    to="/blog/main-benefits-of-blockchain-technology"
                    className="text-[#00CE44] underline hover:opacity-80 transition-opacity"
                  >
                    main benefits of blockchain technology
                  </Link>{' '}
                  are pushing businesses toward tokenization, transparency, automation, and secure digital transactions.
                </span>
              </li>

              <li className="flex items-start gap-3 text-white/90 text-[15px] sm:text-[16px] leading-[1.7] font-normal">
                <span className="w-2 h-2 rounded-full bg-[#00CE44] mt-2.5 shrink-0" />
                <span>
                  Businesses are increasingly exploring{' '}
                  <Link
                    to="/blog/blockchain-app-development-in-business"
                    className="text-[#00CE44] underline hover:opacity-80 transition-opacity"
                  >
                    blockchain app development in business
                  </Link>{' '}
                  for tokenization, secure digital transactions, smart contracts, and decentralized applications that improve transparency and automation.
                </span>
              </li>

              <li className="flex items-start gap-3 text-white/90 text-[15px] sm:text-[16px] leading-[1.7] font-normal">
                <span className="w-2 h-2 rounded-full bg-[#00CE44] mt-2.5 shrink-0" />
                <span>
                  Financial institutions are moving beyond blockchain experiments, with growing interest in tokenized assets and blockchain-based settlement systems.
                </span>
              </li>

              <li className="flex items-start gap-3 text-white/90 text-[15px] sm:text-[16px] leading-[1.7] font-normal">
                <span className="w-2 h-2 rounded-full bg-[#00CE44] mt-2.5 shrink-0" />
                <span>
                  Blockchain-powered payment infrastructure is helping organizations create faster, more efficient transaction processes across global markets.
                </span>
              </li>

              <li className="flex items-start gap-3 text-white/90 text-[15px] sm:text-[16px] leading-[1.7] font-normal">
                <span className="w-2 h-2 rounded-full bg-[#00CE44] mt-2.5 shrink-0" />
                <span>
                  Industries such as logistics, finance, and healthcare are adopting{' '}
                  <Link
                    to="/blog/blockchain-in-software-development"
                    className="text-[#00CE44] underline hover:opacity-80 transition-opacity"
                  >
                    blockchain in software development
                  </Link>{' '}
                  to improve traceability, data security, and connected business operations.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: Market Size Bar Chart (2020–2027) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[680px] bg-[#141414] border border-white/10 rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-white text-lg sm:text-xl font-bold">
                    Global Blockchain Market Size
                  </h3>
                  <p className="text-white/60 text-xs sm:text-sm mt-1">
                    Market Size (Billion USD) • 2020 – 2027
                  </p>
                </div>
                <span className="text-[#00CE44] text-xs sm:text-sm font-semibold px-3 py-1 rounded-full bg-[#00CE44]/10 border border-[#00CE44]/30">
                  USD Billions
                </span>
              </div>

              <div className="h-[260px] sm:h-[300px] flex items-end justify-between gap-2 sm:gap-4 pt-6 border-b border-white/15 pb-3">
                {marketChartData.map((item) => {
                  const heightPct = Math.max(8, Math.round((item.value / maxMarketValue) * 100))
                  return (
                    <div
                      key={item.year}
                      className="flex-1 h-full flex flex-col items-center justify-end gap-2 group"
                    >
                      <span className="text-[11px] sm:text-xs font-semibold text-[#00CE44] whitespace-nowrap">
                        ${item.value.toFixed(1)}B
                      </span>
                      <div className="w-full flex-1 flex items-end justify-center">
                        <div
                          style={{ height: `${heightPct}%` }}
                          className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-[#00CE44]/75 to-[#00CE44] transition-all duration-300 group-hover:brightness-110"
                          title={`${item.year}: $${item.value.toFixed(1)}B`}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="flex items-center justify-between gap-2 sm:gap-4 pt-3">
                {marketChartData.map((item) => (
                  <div
                    key={item.year}
                    className="flex-1 text-center text-[11px] sm:text-xs font-medium text-white/75"
                  >
                    {item.year}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
