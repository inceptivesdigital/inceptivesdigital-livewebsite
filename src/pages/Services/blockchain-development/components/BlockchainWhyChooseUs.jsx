import React from 'react'
import { Link } from 'react-router-dom'
import { Building2 } from 'lucide-react'

const counters = [
  {
    img: '/assets/blockchain-v2/stat1.webp',
    value: '8+',
    label: 'Years Experience',
  },
  {
    img: '/assets/blockchain-v2/stat2.webp',
    value: '150+',
    label: 'Developers',
  },
  {
    img: '/assets/blockchain-v2/stat3.webp',
    value: '70+',
    label: 'Digital Products Delivered',
  },
  {
    Icon: Building2,
    value: '20+',
    label: 'Industries Served',
  },
]

const pillars = [
  {
    title: 'Product-First Blockchain Approach',
    description:
      'We focus on business models, user experiences, and adoption challenges before selecting technologies or development paths.',
  },
  {
    title: 'Blockchain Expertise Across Multiple Use Cases',
    description: (
      <>
        From DApps and DeFi platforms to NFT ecosystems, smart contracts, and enterprise blockchain solutions, we build products across diverse blockchain applications and evolving{' '}
        <Link
          to="/blog/blockchain-technology-trends"
          className="text-[#00CE44] underline hover:opacity-80 transition-opacity"
        >
          blockchain technology trends
        </Link>
        .
      </>
    ),
  },
  {
    title: 'Scalable & Secure Engineering',
    description:
      'Our development approach prioritizes reliable architecture, smart contract security, and infrastructure designed for future growth.',
  },
  {
    title: 'Full-Cycle Product Development',
    description:
      'From strategy and architecture to development, deployment, and ongoing optimization, we support blockchain products throughout their lifecycle.',
  },
  {
    title: 'Experience Across Industries',
    description:
      'With experience building digital solutions across 20+ industries, we understand how blockchain applications need to adapt to different business environments.',
  },
  {
    title: 'Focus on Adoption & User Experience',
    description:
      'We design blockchain applications with usability in mind, reducing complexity for users while creating seamless experiences around decentralized technologies.',
  },
]

export default function BlockchainWhyChooseUs() {
  return (
    <>
      {/* Why Consider Section */}
      <section className="w-full bg-black text-white py-16 md:py-24">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
          <div className="max-w-[980px] mx-auto text-center mb-12 md:mb-14">
            <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.18] text-white mb-6">
              Why Businesses Choose Our Blockchain App Development Services
            </h2>
            <p className="text-white/85 text-[15px] sm:text-[17px] leading-[1.75] font-normal">
              Building a blockchain product requires more than technical expertise. We combine{' '}
              <Link
                to="/custom-software-development"
                className="text-[#00CE44] underline hover:opacity-80 transition-colors"
              >
                custom software development
              </Link>
              , product strategy, blockchain engineering, and user-focused design to help businesses create applications that solve real problems and deliver long-term value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#141414] border border-white/10 hover:border-[#00CE44]/60 rounded-[20px] p-7 text-left transition-colors duration-200"
              >
                <h3 className="text-[#00CE44] text-[18px] sm:text-[20px] font-bold leading-snug mb-3">
                  {pillar.title}
                </h3>
                <p className="text-white/80 text-[14px] sm:text-[15px] leading-[1.7]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Stats Bar */}
      <section className="w-full bg-[#202020] py-12 md:py-14 border-y border-white/10">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-10">
            {counters.map((item) => {
              const IconComponent = item.Icon
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center text-center"
                >
                  {IconComponent ? (
                    <IconComponent className="w-11 h-11 text-[#00CE44] mb-3 select-none" strokeWidth={1.8} />
                  ) : (
                    <img
                      src={item.img}
                      alt={item.label}
                      className="w-11 h-11 object-contain mb-3 select-none"
                      loading="lazy"
                    />
                  )}
                  <h3 className="text-[#00CE44] text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-none mb-2">
                    {item.value}
                  </h3>
                  <p className="text-white text-[14px] sm:text-[15px] md:text-[16px] font-medium">
                    {item.label}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
