import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BlockchainSolidIcon } from './BlockchainSolidIcons'

const services = [
  {
    id: 'blockchain-app',
    title: 'Blockchain App Development Services',
    icon: '/assets/blockchain-v2/sec4-icon1.webp',
    description:
      'Our blockchain app development services cover everything from smart contracts and decentralized applications to NFT platforms, DeFi products, and enterprise blockchain systems.',
    bullets: [
      'End-to-end blockchain application development.',
      'DApps, enterprise apps, and blockchain ecosystem solutions.',
      'Secure, scalable architectures built around business needs.',
      <span key="sys-int">
        Integration with existing systems and platforms through{' '}
        <Link
          to="/system-integration-api-automation"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          system integration API automation
        </Link>
        .
      </span>,
    ],
  },
  {
    id: 'nft-dev',
    title: 'NFT Development',
    icon: '/assets/blockchain-v2/sec4-icon2.webp',
    description:
      'Our NFT development services help businesses create digital ownership experiences through secure and scalable NFT solutions. As an NFT development company, we build platforms for industries including art, gaming, real estate, and collectibles using ERC-721, ERC-1155, and IPFS-based storage to support interoperability and long-term asset management.',
    bullets: [
      'Custom NFT Design & Tokenization (ERC-721/1155)',
      'Smart Contracts & Decentralized Storage',
      'Cross-Chain & Multi-Chain NFT Solutions',
      'Wallet & Marketplace Integrations',
      'Royalty, Rewards, and Fractional Ownership Features',
    ],
  },
  {
    id: 'nft-marketplace',
    title: 'NFT Marketplace Development',
    icon: '/assets/blockchain-v2/sec4-icon3.webp',
    description:
      'Our NFT marketplace development company builds custom marketplaces using proven token standards, decentralized storage, and smart contracts. We create scalable platforms with the infrastructure needed for secure transactions, better discoverability, and seamless digital asset experiences.',
    bullets: [
      'Lazy Minting, Storefronts, and NFT Listings',
      'Cross-Chain and Multi-Chain Compatibility',
      'Advanced Search and Filtering Options',
      'Built-In Wallets, KYC/AML, and Payment Integration',
      'Royalty Mechanisms, Airdrops, Rewards, and Ratings',
    ],
  },
  {
    id: 'metaverse',
    title: 'Metaverse App Development',
    icon: '/assets/blockchain-v2/sec4-icon4.webp',
    description: (
      <>
        Our metaverse app development services help businesses create interactive digital environments powered by blockchain, AR/VR, AI, and 3D technologies. Where intelligent functionality is required,{' '}
        <Link
          to="/machine-learning-development-services"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          machine learning development services
        </Link>{' '}
        support personalized and data-driven experiences.
      </>
    ),
    bullets: [
      'Immersive 3D Environments & Custom Avatars',
      'Blockchain-Based Assets & NFT Integration',
      'Multi-Platform & Multi-Device Accessibility',
      'Digital Economies with Wallets & Payments',
      'Social, Interactive, and Event-Driven Features',
    ],
  },
  {
    id: 'crypto-wallet',
    title: 'Crypto Wallet Development Services',
    icon: '/assets/blockchain-v2/sec4-icon5.webp',
    description:
      'We build crypto wallet solutions that give users secure and convenient ways to manage digital assets. Our crypto wallet development services include non-custodial, multi-chain, and scalable wallets integrated with blockchain protocols, encryption standards, and modern security features.',
    bullets: [
      'Multi-Currency & Multi-Chain Wallets',
      'Non-Custodial Security with Private Key Management',
      'Biometric Authentication & Two-Factor Security',
      'DApp & Exchange Integrations',
      'QR-Based Transactions & Real-Time Notifications',
    ],
  },
  {
    id: 'dapp',
    title: 'DApp Development Services',
    icon: '/assets/blockchain-v2/sec4-icon6.webp',
    description: (
      <>
        Our DApp development services focus on creating decentralized applications that deliver transparency, user ownership, and seamless experiences. From DeFi platforms and marketplaces to social applications, we combine smart contracts, blockchain protocols, and intuitive{' '}
        <Link
          to="/ui-ux-design"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          UI/UX design
        </Link>{' '}
        to build practical decentralized products.
      </>
    ),
    bullets: [
      'Smart Contract Development & Auditing',
      'Cross-Chain Compatible DApps',
      'User-Friendly Frontend & Intuitive UI/UX',
      'Secure Wallet Integration & Payment Gateway',
      'Real-Time Analytics, Notifications & Rewards',
    ],
  },
  {
    id: 'defi',
    title: 'DeFi Development Services',
    icon: '/assets/blockchain-v2/sec4-icon7.webp',
    description:
      'Our DeFi development services help businesses build decentralized financial products with secure smart contracts, automated mechanisms, and scalable blockchain infrastructure. We create solutions that support staking, token-based systems, and transparent financial interactions.',
    bullets: [
      'Smart Contract-Based Staking Mechanisms',
      'Multi-Token & Cross-Chain Staking Support',
      'Automated Rewards Distribution & Yield Calculations',
      'Secure Wallet Integration & KYC/AML Support',
      'Real-Time Analytics, Leaderboards & Incentive Programs',
    ],
  },
  {
    id: 'other',
    title: 'Other Blockchain Services',
    icon: '/assets/blockchain-v2/sec4-icon8.webp',
    description:
      'Uplift your blockchain journey with our customized blockchain development services. From strategic consulting, rigorous auditing, to developing custom protocols, and more, we provide end-to-end services for diverse business needs. We are here to help you take full advantage of blockchain development to ensure efficiency, security, and interesting innovation across industries.',
    bullets: [
      'Blockchain Consulting & Strategy Planning',
      'Smart Contract Development & Auditing',
      'Private & Consortium Blockchain Solutions',
      'Tokenization & ICO/IDO/STO Development',
      'Integration with Existing Systems & APIs',
    ],
  },
]

export default function BlockchainServicesTabs() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = services[activeIndex]

  return (
    <section className="w-full bg-[#121212] text-white py-16 md:py-24">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        {/* Top Banner Card matching sec4-bg.webp (Clean solid card on mobile/tablet, exact angled sec4-bg.webp on lg+) */}
        <div className="relative w-full rounded-[24px] overflow-hidden mb-10 sm:mb-12 bg-[#1c1c1c] lg:bg-transparent lg:min-h-[380px] xl:min-h-[430px] flex items-center">
          {/* Desktop Background Shape + 3D Visual */}
          <div
            className="hidden lg:block absolute inset-0 bg-no-repeat pointer-events-none"
            style={{
              backgroundImage: "url('/assets/blockchain-v2/sec4-bg.webp')",
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
            }}
          />

          <div className="relative z-10 w-full lg:w-[44%] xl:w-[43%] p-7 sm:p-10 lg:py-12 lg:pl-12 lg:pr-10 xl:pl-14 xl:pr-12 text-left">
            <h2 className="text-[24px] sm:text-[28px] lg:text-[28px] xl:text-[34px] 2xl:text-[38px] font-bold leading-[1.16] text-white mb-4 max-w-[480px]">
              Blockchain App Development Services for Products, Platforms, and Digital Ecosystems
            </h2>
            <p className="text-white/85 text-[14px] sm:text-[15px] leading-[1.65] font-normal max-w-[440px]">
              Our blockchain app development services cover everything from smart contracts and decentralized applications to NFT platforms, DeFi products, and enterprise blockchain systems. Every solution is designed through{' '}
              <Link
                to="/product-strategy-consulting"
                className="text-[#00CE44] underline hover:opacity-80 transition-colors"
              >
                product strategy consulting
              </Link>{' '}
              around business objectives, user adoption, and long-term scalability rather than technology alone.
            </p>
          </div>
        </div>

        {/* 2-Column Split: Left Light-Gray Vertical 8-Tab Sidebar + Right Dark Detail Card */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch">
          {/* Left Vertical Tab Menu (Horizontal Scroll on Small Devices) */}
          <div
            role="tablist"
            data-no-contact-popup
            className="w-full lg:w-[30%] xl:w-[27%] bg-[#E6E6E6] rounded-[18px] lg:rounded-[24px] p-2.5 sm:p-3 lg:p-4 flex flex-row lg:flex-col justify-start items-center lg:items-stretch gap-2 lg:gap-1.5 overflow-x-auto lg:overflow-x-visible no-scrollbar"
          >
            {services.map((srv, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-auto shrink-0 lg:w-full lg:shrink flex items-center justify-start gap-2.5 lg:gap-3.5 px-4 py-2.5 lg:py-3.5 rounded-[12px] lg:rounded-[14px] text-left whitespace-nowrap lg:whitespace-normal transition-all duration-200 cursor-pointer border-0 focus:outline-none ${
                    isActive
                      ? 'bg-[#00CE44] hover:bg-[#00CE44] text-black font-bold shadow-sm'
                      : 'bg-transparent text-[#1a1a1a] hover:bg-black/5 font-medium'
                  }`}
                >
                  <BlockchainSolidIcon
                    name={srv.id}
                    className={`w-6 h-6 shrink-0 ${
                      isActive ? 'text-black' : 'text-[#1a1a1a]'
                    }`}
                  />
                  <span className="text-[14px] sm:text-[15px] leading-snug lg:min-w-0 lg:flex-1">
                    {srv.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="flex-1 bg-[#1E1E1E] rounded-[24px] p-8 sm:p-10 lg:p-14 flex flex-col justify-center text-left border border-white/5">
            <h3 className="text-[#00CE44] text-[24px] sm:text-[30px] lg:text-[34px] font-bold leading-tight mb-5">
              {current.title}
            </h3>

            <p className="text-white/90 text-[15px] sm:text-[17px] leading-[1.75] font-normal mb-8 max-w-4xl">
              {current.description}
            </p>

            <ul className="space-y-3.5">
              {current.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-white text-[15px] sm:text-[16px] leading-relaxed"
                >
                  <span className="w-2 h-2 rounded-full bg-[#00CE44] mt-2 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
