import { Link } from 'react-router-dom'

export default function GameHero() {
  return (
    <section
      className="game-hero-1355 relative w-full flex flex-col items-center justify-start bg-[#1a1a1c] text-white pt-28 sm:pt-32 lg:pt-32 pb-[240px] sm:pb-[360px] lg:pb-0 overflow-hidden"
    >
      <img
        src="/assets/mobile-game/mobile-game-banner-bg.webp"
        alt="Mobile Game Development Warriors"
        fetchPriority="high"
        decoding="sync"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />

      <div className="relative z-10 w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-[1000px] text-center flex flex-col items-center">
        <h1 className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-extrabold text-white tracking-tight leading-[1.15] mb-5">
          Mobile Game Development Company
        </h1>

        <p className="text-white/95 text-sm sm:text-base lg:text-[16px] leading-[1.65] font-normal max-w-[880px] mx-auto mb-7">
          Inceptives Digital is a leading{' '}
          <Link
            to="/mobile-game-development"
            className="underline underline-offset-4 text-inherit hover:opacity-80 transition-opacity"
          >
            mobile game development company
          </Link>{' '}
          with 8+ years of experience in crafting rip-roaring games for enthusiasts around the world. Our tech team possesses hands-on expertise to execute your game idea with creativity, precision, and cutting-edge technology. No matter what you need or want, a concept design, 3D modeling, or AI-driven gameplay, we have got you covered.
        </p>

        <a
          href="#contact"
          className="getintouch inline-flex items-center justify-center px-10 sm:px-12 py-4 rounded-[6px] bg-[#00CE44] hover:bg-[#00b83d] text-black font-bold text-sm sm:text-base transition-colors border-0 shadow-none"
        >
          Get A Call Now!
        </a>
      </div>
    </section>
  )
}
