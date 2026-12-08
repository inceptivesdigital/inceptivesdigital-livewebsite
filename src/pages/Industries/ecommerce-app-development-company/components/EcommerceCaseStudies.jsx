import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Quote } from 'lucide-react'

export default function EcommerceCaseStudies() {

  return (
    <>
      {/* eCommerce and Marketplace Applications We've Developed - Homepage CaseStudies Style */}
      <section id="case-studies" className="py-16 sm:py-24 lg:py-28 bg-black relative overflow-hidden">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px]">
          {/* Top Header Row: Exact Homepage CaseStudies Layout */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-3xl text-left">
              <h2 className="text-[22px] sm:text-[26px] md:text-[28px] lg:text-[31px] xl:text-[35px] font-bold text-white tracking-tight leading-tight">
                eCommerce and Marketplace Applications{' '}
                <span className="text-[#00CE44]">We&apos;ve Developed</span>
              </h2>
              <p className="text-white/80 text-sm sm:text-base lg:text-[17px] leading-relaxed font-normal mt-3">
                Explore how our engineering teams have translated complex commerce requirements into mobile applications that support real customer transactions and business operations.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-none bg-[#00CE44] hover:bg-[#00e04b] text-black font-medium text-sm sm:text-base tracking-tight transition-all duration-150 active:scale-95 shadow-none border-0"
              >
                View All Case Studies
              </Link>
            </div>
          </div>

          {/* Homepage-Style White Showcase Card */}
          <div className="rounded-[25px] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.6)] relative select-none">
            <div className="w-full flex flex-col lg:flex-row items-stretch justify-between min-h-[500px] sm:min-h-[540px] lg:h-[520px] xl:h-[560px] relative bg-white text-[#111215] rounded-[25px] overflow-hidden">
              {/* Left Column */}
              <div className="w-full lg:w-[46%] xl:w-[44%] p-6 sm:p-8 lg:p-9 xl:p-12 xl:pl-14 flex flex-col justify-center text-left shrink-0 z-10">
                <div className="h-14 sm:h-16 lg:h-[68px] mb-4 sm:mb-5 flex items-center justify-start">
                  <img
                    src="/assets/case-studies/stakbread-logo.png"
                    alt="StakBread Logo"
                    className="max-h-12 sm:max-h-14 lg:max-h-[64px] max-w-[200px] sm:max-w-[220px] w-auto object-contain select-none"
                    loading="lazy"
                  />
                </div>

                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#16A34A] mb-2">
                  StakBread
                </span>

                <h3 className="text-xl sm:text-2xl xl:text-[28px] font-bold leading-snug mb-3 text-[#111215]">
                  Turning Creator Content Into Shoppable Experiences
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal mb-7 max-w-lg">
                  StakBread brings content discovery and purchasing into one mobile experience, allowing creators to monetize their audiences through integrated storefronts and product-linked videos.
                </p>

                <div>
                  <Link
                    to="/portfolio/stakbread"
                    className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-none bg-[#16A34A] hover:bg-[#15803d] text-white font-medium text-xs sm:text-sm tracking-tight transition-all duration-200 active:scale-95 shadow-none border-0"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Mockup Graphic */}
              <div className="w-full lg:w-[54%] xl:w-[56%] flex items-end justify-center lg:justify-end px-4 sm:px-6 lg:px-0 pt-4 lg:pt-6 pb-0 self-end overflow-hidden h-full">
                <img
                  src="/assets/case-studies/stakbread-mockup.png"
                  alt="StakBread Mobile App Screens"
                  className="w-auto h-auto max-h-[290px] sm:max-h-[350px] md:max-h-[390px] lg:max-h-[440px] xl:max-h-[490px] max-w-full object-contain object-bottom lg:object-right-bottom select-none translate-y-1 sm:translate-y-2"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hear From Founders Who've Worked With Inceptives Digital */}
      <section className="w-full bg-[#111111] text-white py-16 md:py-24 border-y border-white/10">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
          <div className="text-center max-w-[960px] mx-auto mb-12 md:mb-16">
            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-bold leading-[1.18] text-white mb-4">
              Hear From Founders Who&apos;ve Worked With{' '}
              <span className="text-[#00CE44]">Inceptives Digital</span>
            </h2>
            <p className="text-white/80 text-[15px] sm:text-[17px] leading-[1.65] font-normal">
              Hear directly from founders about their experience working with our development teams, from early product decisions through development and launch.
            </p>
          </div>

          <div className="max-w-[860px] mx-auto bg-[#1b1c21] border border-white/10 rounded-[24px] p-8 sm:p-10 text-center flex flex-col items-center">
            <Quote className="w-10 h-10 text-[#00CE44] mb-4" />
            <p className="text-white/90 text-[16px] sm:text-[18px] leading-[1.7] font-normal mb-6">
              &ldquo;We needed an engineering partner capable of architecting a highly scalable, complex social commerce platform. Inceptives Digital mapped out a precise technical strategy demonstrating deep understanding of data architecture, system performance, and user-centric design.&rdquo;
            </p>
            <div className="text-white font-bold text-[18px]">Gary Dixon</div>
            <div className="text-[#00CE44] text-[14px] sm:text-[15px] font-medium">
              Founder, StakBread
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
