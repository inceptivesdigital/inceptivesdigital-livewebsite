import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const techCategories = [
  {
    name: 'Blockchain Networks',
    items: [
      { name: 'Ethereum', img: '/assets/blockchain-v2/tech/ethereum.svg' },
      { name: 'Polygon', img: '/assets/blockchain-v2/tech/polygon.svg' },
      { name: 'Solana', img: '/assets/blockchain-v2/tech/solana.svg' },
      { name: 'Hyperledger', img: '/assets/blockchain-v2/tech/hyperledger.svg' },
      { name: 'Avalanche', img: '/assets/blockchain-v2/tech/avalanche.svg' },
      { name: 'BNB Chain', img: '/assets/blockchain-v2/tech/bnb-chain.svg' },
    ],
  },
  {
    name: 'Smart Contract Development',
    items: [
      { name: 'Solidity', img: '/assets/blockchain-v2/tech/solidity.svg' },
      { name: 'Rust', img: '/assets/blockchain-v2/tech/rust.svg' },
      { name: 'Vyper', img: '/assets/blockchain-v2/tech/vyper.svg' },
      { name: 'Hardhat', img: '/assets/blockchain-v2/tech/hardhat.svg' },
      { name: 'Truffle', img: '/assets/blockchain-v2/tech/truffle.svg' },
    ],
  },
  {
    name: 'Web3 Integration',
    items: [
      { name: 'Web3.js', img: '/assets/blockchain-v2/tech/web3js.svg' },
      { name: 'Ethers.js', img: '/assets/blockchain-v2/tech/ethersjs.svg' },
      { name: 'WalletConnect', img: '/assets/blockchain-v2/tech/walletconnect.svg' },
      { name: 'MetaMask', img: '/assets/blockchain-v2/tech/metamask.svg' },
    ],
  },
  {
    name: 'Storage & Infrastructure',
    items: [
      { name: 'IPFS', img: '/assets/blockchain-v2/tech/ipfs.svg' },
      { name: 'Filecoin', img: '/assets/blockchain-v2/tech/filecoin.svg' },
      { name: 'The Graph', img: '/assets/blockchain-v2/tech/the-graph.svg' },
      { name: 'Chainlink', img: '/assets/blockchain-v2/tech/chainlink.svg' },
    ],
  },
  {
    name: 'Backend & Cloud',
    items: [
      { name: 'Node.js', img: '/assets/mobile-app/node.jpg' },
      { name: 'Python', img: '/assets/mobile-app/python.jpg' },
      { name: 'Java', img: '/assets/blockchain-v2/tech/java.svg' },
      { name: 'AWS', img: '/assets/mobile-app/aws.jpg' },
      { name: 'Google Cloud', img: '/assets/mobile-app/goole-cloud-platform.jpg' },
      { name: 'Microsoft Azure', img: '/assets/blockchain-v2/tech/azure.svg' },
    ],
  },
  {
    name: 'Security & Testing',
    items: [
      { name: 'OpenZeppelin', img: '/assets/blockchain-v2/tech/openzeppelin.svg' },
      { name: 'Smart Contract Auditing Tools', img: '/assets/blockchain-v2/tech/auditing.svg' },
      { name: 'Penetration Testing Frameworks', img: '/assets/blockchain-v2/tech/pentesting.svg' },
    ],
  },
]

export default function BlockchainTechStack() {
  const [activeCategory, setActiveCategory] = useState(0)
  const tabsBarRef = useRef(null)
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false })
  const activeCat = techCategories[activeCategory] || techCategories[0]

  const handleTabsWheel = (e) => {
    const el = tabsBarRef.current
    if (!el || el.scrollWidth <= el.clientWidth) return
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault()
      el.scrollLeft += e.deltaY
    }
  }

  const handleMouseDown = (e) => {
    const el = tabsBarRef.current
    if (!el || el.scrollWidth <= el.clientWidth) return
    dragRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
  }

  const handleMouseMove = (e) => {
    const el = tabsBarRef.current
    if (!el || !dragRef.current.isDown) return
    const x = e.pageX - el.offsetLeft
    const walk = x - dragRef.current.startX
    if (Math.abs(walk) > 4) dragRef.current.moved = true
    el.scrollLeft = dragRef.current.scrollLeft - walk
  }

  const handleMouseUp = () => {
    dragRef.current.isDown = false
  }

  return (
    <section className="py-16 sm:py-24 bg-[#000000] text-white relative overflow-hidden">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        {/* Section Header: Centered */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white text-center tracking-tight leading-[1.2] mb-4">
            Blockchain App Development Technologies Selected for Real-World Products
          </h2>
          <p className="text-white/90 text-[16px] text-center leading-relaxed font-normal max-w-3xl mx-auto">
            Every blockchain product requires the right technical foundation. We select blockchain networks, development frameworks, and infrastructure based on your product goals, scalability requirements, security needs, and user experience expectations. The right{' '}
            <Link
              to="/blog/mobile-app-tech-stack"
              className="text-[#00CE44] underline hover:opacity-80 transition-colors"
            >
              mobile app tech stack
            </Link>{' '}
            becomes especially important when blockchain functionality must integrate with conventional application infrastructure.
          </p>
        </div>

        {/* Two Solid Green Panels (Matching StandardTechStack Layout) */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Green Panel: Category List */}
          <div
            ref={tabsBarRef}
            onWheel={handleTabsWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="lg:col-span-4 rounded-[16px] bg-[#00CE44] p-4 flex flex-col justify-start gap-1 border-0 shadow-none select-none"
          >
            {techCategories.map((cat, idx) => {
              const isActive = activeCategory === idx
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={(e) => {
                    if (dragRef.current.moved) return
                    setActiveCategory(idx)
                    e.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      inline: 'nearest',
                      block: 'nearest',
                    })
                  }}
                  className={`w-full text-left px-4 py-3 rounded-none transition-colors flex items-center justify-between text-xs sm:text-sm cursor-pointer border-0 shadow-none ${
                    isActive
                      ? 'bg-black text-white font-semibold'
                      : 'bg-transparent text-black font-medium hover:bg-black/10 border-b border-black/10'
                  }`}
                >
                  <span>{cat.name}</span>
                  {isActive && <ArrowRight className="w-4 h-4 text-white shrink-0" />}
                </button>
              )
            })}
          </div>

          {/* Right Green Panel: White Tech Logo Boxes */}
          <div className="lg:col-span-8 rounded-[16px] bg-[#00CE44] p-6 sm:p-10 flex flex-wrap items-start content-start gap-6 sm:gap-8 border-0 shadow-none">
            {activeCat.items.map((tech) => (
              <div key={tech.name} className="flex flex-col items-center w-24 sm:w-28 text-center">
                <div className="w-24 sm:w-28 h-20 sm:h-24 rounded-xl bg-white flex items-center justify-center p-2.5 mb-2.5 border-0 shadow-none">
                  <img
                    src={tech.img}
                    alt={tech.name}
                    className="w-16 h-14 sm:w-20 sm:h-16 object-contain select-none"
                    loading="lazy"
                  />
                </div>
                <span className="text-black text-xs sm:text-[14px] font-normal leading-tight">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
