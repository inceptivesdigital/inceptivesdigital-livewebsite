import HeroTrustBadges from '../../../../components/HeroTrustBadges'
import { Link } from 'react-router-dom'

export default function AutomationHero() {
  return (
    <section className="relative isolate flex min-h-screen min-h-[100dvh] items-center overflow-hidden bg-[#0d0e11] pt-28 pb-10 sm:pt-32 lg:pb-16 text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="flex flex-col gap-10 lg:block">
          <div className="relative z-10 lg:max-w-[48%] xl:max-w-[540px]">
            <p className="mb-3 text-white/90 text-[13.5px] sm:text-[15px] font-medium leading-[1.35]">
              AI Automation Services
            </p>
            <h1 className="mb-5 text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[42px] lg:text-[50px]">
              <span className="text-[#00CE44]">AI Automation Services</span> That Replace Manual Processes With Intelligent Systems
            </h1>
            <p className="mb-7 max-w-[580px] text-[15px] leading-relaxed text-white/80 sm:text-base">
              <Link
                to="/business-process-automation"
                className="text-[#00CE44] underline hover:opacity-80 transition-colors"
              >
                Business process automation
              </Link>
              , workflow intelligence, and decision automation are built for businesses that need operational processes to run themselves, not just run faster.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#00CE44] px-7 py-3.5 text-center text-sm font-semibold text-black transition-colors hover:bg-[#00e04b] sm:text-base"
              >
                Discuss Your Automation Project
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-transparent hover:bg-white/10 border border-white/70 px-7 py-3.5 text-white font-medium text-sm sm:text-base transition-colors"
              >
                Schedule A Call
              </a>
            </div>
            <HeroTrustBadges className="gap-5 sm:gap-8" />
          </div>

          <div className="relative flex justify-end lg:hidden">
            <img
              src="/assets/ai-development/ai-automation-hero-mockup.png"
              alt="AI Automation Analytics and Workflow Dashboard"
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              className="w-full max-w-[560px] h-auto object-contain object-right-bottom"
            />
          </div>
        </div>
      </div>

      {/* Desktop: pinned flush to right and bottom of hero section without overlapping text */}
      <div className="pointer-events-none hidden lg:flex lg:items-end lg:justify-end lg:absolute lg:right-0 lg:-bottom-8 xl:-bottom-10 lg:w-[46%] xl:w-[45%] max-w-[680px] z-0">
        <div
          className="pointer-events-none absolute -bottom-14 -right-12 h-52 w-52 rounded-full bg-[#00CE44]"
          aria-hidden="true"
        />
        <img
          src="/assets/ai-development/ai-automation-hero-mockup.png"
          alt="AI Automation Analytics and Workflow Dashboard"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          className="relative z-10 w-full max-h-[80vh] h-auto object-contain object-right-bottom block lg:-mr-[31px]"
        />
      </div>
    </section>
  )
}
