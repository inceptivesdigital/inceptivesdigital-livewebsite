import React from 'react'
import { Link } from 'react-router-dom'

export default function BlockchainMidCTA() {
  return (
    <section className="relative w-full bg-[#202020] text-white overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
          {/* Left Copy (Padded Vertically) */}
          <div className="w-full lg:w-[52%] py-14 sm:py-16 lg:py-20 flex flex-col items-start text-left">
            <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.15] text-white mb-4">
              Have a Blockchain Opportunity Worth Exploring?
            </h2>
            <p className="text-white/85 text-[15px] sm:text-[17px] leading-[1.65] font-normal max-w-[560px] mb-8">
              We help businesses evaluate, design, and build blockchain products around real use cases, including{' '}
              <Link
                to="/blog/blockchain-for-startups"
                className="text-[#00CE44] underline hover:opacity-80 transition-colors"
              >
                blockchain for startups
              </Link>{' '}
              exploring decentralized models for the first time.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[#00CE44] hover:bg-[#00e04b] text-black font-semibold text-[15px] sm:text-[16px] px-8 py-4 rounded-none transition-colors duration-200"
            >
              Explore Your Use Case
            </a>
          </div>

          {/* Right Image: Full Top-to-Bottom Bleed (Zero Top/Bottom Padding) */}
          <div className="w-full lg:w-[48%] self-stretch flex items-stretch justify-center lg:justify-end">
            <img
              src="/assets/blockchain-v2/cta1.webp"
              alt="Let's Build the Future Together"
              className="w-full max-w-[520px] lg:max-w-[580px] h-full max-h-[420px] object-contain object-right select-none"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
