import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function BackendProcess() {
  const [activeTab, setActiveTab] = useState(0)
  const tabsRef = useRef(null)
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const scrollLeftRef = useRef(0)
  const hasMovedRef = useRef(false)

  const handleMouseDown = (e) => {
    isDraggingRef.current = true
    hasMovedRef.current = false
    startXRef.current = e.pageX - (tabsRef.current ? tabsRef.current.offsetLeft : 0)
    scrollLeftRef.current = tabsRef.current ? tabsRef.current.scrollLeft : 0
  }

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !tabsRef.current) return
    const x = e.pageX - tabsRef.current.offsetLeft
    const walk = (x - startXRef.current) * 1.5
    if (Math.abs(walk) > 4) {
      hasMovedRef.current = true
    }
    tabsRef.current.scrollLeft = scrollLeftRef.current - walk
  }

  const handleMouseUp = () => {
    isDraggingRef.current = false
  }

  const handleWheel = (e) => {
    if (tabsRef.current && tabsRef.current.scrollWidth > tabsRef.current.clientWidth) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        tabsRef.current.scrollLeft += e.deltaY * 0.8
      }
    }
  }

  const handleTabClick = (idx, e) => {
    if (hasMovedRef.current) {
      return
    }
    setActiveTab(idx)
    if (tabsRef.current && e?.currentTarget) {
      const container = tabsRef.current
      const target = e.currentTarget
      const targetLeft = target.offsetLeft
      const targetWidth = target.offsetWidth
      const containerWidth = container.offsetWidth
      container.scrollTo({
        left: targetLeft - containerWidth / 2 + targetWidth / 2,
        behavior: 'smooth',
      })
    }
  }

  const steps = [
    {
      num: '01.',
      tabTitle: 'Architecture Planning',
      tabIcon: '/assets/process/tab-1.png',
      cardTitle: 'Requirements & Architecture Planning',
      cardDesc:
        'Every successful backend begins with understanding product goals, technical constraints, projected growth, and integration requirements. These insights shape the architectural blueprint, defining service boundaries, data ownership, and system interactions before development begins.',
    },
    {
      num: '02.',
      tabTitle: 'Database & API Design',
      tabIcon: '/assets/process/tab-2.png',
      cardTitle: 'Database & API Design',
      cardDesc:
        'With the architecture established, database models and API contracts are designed together to ensure efficient data flow, consistent communication, and long-term flexibility. This alignment creates a solid foundation before implementation starts.',
    },
    {
      num: '03.',
      tabTitle: 'Development & Integration',
      tabIcon: '/assets/process/tab-3.png',
      cardTitle: 'Development & Integration',
      cardDesc:
        'Once the foundation is validated, our engineers build backend services in iterative milestones while integrating databases, third-party platforms, and frontend applications. Continuous technical reviews ensure every component remains aligned with the original architecture.',
    },
    {
      num: '04.',
      tabTitle: 'Security & Performance',
      tabIcon: '/assets/process/tab-4.png',
      cardTitle: 'Security & Performance Validation',
      cardDesc:
        'Before deployment, the complete system undergoes rigorous security assessments, load testing, and performance optimization. This stage verifies that the backend can withstand real-world traffic, protect sensitive data, and maintain consistent reliability under scale.',
    },
    {
      num: '05.',
      tabTitle: 'Deployment & Support',
      tabIcon: '/assets/process/tab-5.png',
      cardTitle: 'Deployment & Ongoing Support',
      cardDesc: (
        <>
          After successful validation, the backend is deployed through automated CI/CD pipelines with comprehensive technical documentation. Our{' '}
          <Link
            to="/post-launch-analytics-iteration"
            className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
            post-launch analytics iteration
          </Link>{' '}
          team continues supporting the product beyond launch, ensuring the architecture adapts smoothly as user demands emerge.
        </>
      ),
    },
  ]

  const current = steps[activeTab]

  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-[#0c0d10] relative overflow-hidden"
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        {/* Section Header: Centered (H2 = 40px, Subtitle = 16px) */}
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white text-center tracking-tight leading-tight">
            Our{' '}
            <span className="text-[#00CE44]">Backend &amp; API</span> Development Process
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-300 text-[16px] sm:text-[18px] font-normal text-center max-w-3xl mx-auto leading-relaxed">
            Every backend engagement follows a defined path from architecture to deployment. Each phase builds on validated decisions from the one before it, so nothing gets built on an assumption that hasn&apos;t been confirmed.
          </p>
        </div>

        {/* Interactive Step Navigation Tabs (5 Steps): Exact Homepage design */}
        <div
          ref={tabsRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
          className="w-full max-w-full flex lg:grid lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-8 overflow-x-auto lg:overflow-visible no-scrollbar mb-10 sm:mb-14 pt-4 pb-4 lg:pt-3 lg:pb-0 scroll-smooth cursor-grab active:cursor-grabbing select-none"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {steps.map((step, idx) => {
            const isActive = activeTab === idx
            return (
              <button
                key={step.num}
                type="button"
                onClick={(e) => handleTabClick(idx, e)}
                className="shrink-0 min-w-[135px] sm:min-w-[155px] lg:min-w-0 group flex flex-col items-center text-center focus:outline-none cursor-pointer transition-all duration-300 pt-1"
              >
                {/* Circular Icon with Number Badge */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 relative flex items-center justify-center rounded-full mb-3.5 transition-all duration-300 ${
                    isActive
                      ? 'bg-[#00CE44] scale-105'
                      : 'bg-[#202125] hover:bg-[#282a30] hover:scale-105'
                  }`}
                >
                  <img
                    src={step.tabIcon}
                    alt={step.tabTitle}
                    className={`w-7 h-7 sm:w-8 sm:h-8 object-contain transition-all duration-300 ${
                      isActive ? 'brightness-0' : ''
                    }`}
                   loading="lazy" decoding="async"/>

                  <span
                    className={`absolute -top-1 -right-3.5 sm:-right-4.5 z-10 text-[11px] sm:text-[12px] font-mono font-medium px-2 sm:px-2.5 py-0.5 rounded-[50px] border whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-black text-[#00CE44] border-[#00CE44]'
                        : 'bg-black text-[#00CE44] border-[#00CE44]/60 group-hover:border-[#00CE44]'
                    }`}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Tab Label below circle */}
                <span
                  className={`text-[14px] sm:text-[15px] font-normal transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  {step.tabTitle}
                </span>
              </button>
            )
          })}
        </div>

        {/* Content Card Box: Exact Homepage card with Green Circle Icon on Left + Title & Text on Right */}
        <div className="bg-[#1b1c20] border border-[#2d2f36] rounded-[24px] sm:rounded-[28px] p-6 sm:p-9 lg:p-11 shadow-none transition-all duration-300 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 lg:gap-10">
            <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-[#00CE44] flex items-center justify-center shrink-0 shadow-none">
              <img
                key={current.num}
                src={current.tabIcon}
                alt={current.cardTitle}
                loading="eager"
                decoding="sync"
                className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 object-contain brightness-0"
              />
            </div>

            <div className="text-left flex-1">
              <h3 className="text-[22px] sm:text-[25px] font-bold text-[#00CE44] leading-tight mb-2.5 sm:mb-3">
                {current.cardTitle}
              </h3>
              <p className="text-[15px] sm:text-[16px] text-slate-300 leading-relaxed font-normal max-w-4xl">
                {current.cardDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
