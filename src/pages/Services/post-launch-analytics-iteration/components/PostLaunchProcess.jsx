import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function PostLaunchProcess() {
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
      e.preventDefault()
      return
    }
    setActiveTab(idx)
  }

  const steps = [
    {
      num: '01.',
      title: 'Launch Audit & Baseline Review',
      tagline: 'Establish ground truth performance indicators',
      desc: (
        <>
          The engagement opens with a thorough read of live performance data. Retention curves, funnel completion rates, error logs, and early cohort behavior establish the baseline that every subsequent iteration cycle measures against.
        </>
      ),
      deliverables: [
        'Cohort retention baseline & churn points',
        'Drop-off mapping across key conversion funnels',
        'Error, crash, and latency benchmark logs',
        'Initial KPI dashboard setup',
      ],
    },
    {
      num: '02.',
      title: 'Hypothesis Formation & Prioritization',
      tagline: 'Structure ranked experiments based on expected ROI',
      desc: (
        <>
          Audit findings translate into a ranked list of iteration hypotheses, each connected to a specific metric, a proposed change, and an expected directional outcome. Priority follows potential impact on defined KPIs, not convenience.
        </>
      ),
      deliverables: [
        'Impact vs effort ICE prioritization scoring',
        'Defined single-variable hypotheses',
        'Sample size & statistical significance targets',
        'Sprint iteration roadmap',
      ],
    },
    {
      num: '03.',
      title: 'Experimentation & Development Cycles',
      tagline: 'Controlled implementation and staging verification',
      desc: (
        <>
          High-priority hypotheses move into the testing and development cycle. Experiments run with controlled variables and defined success criteria, and development changes are validated in staging before moving to production once those criteria are met.
        </>
      ),
      deliverables: [
        'A/B experiment variant builds',
        'Staging QA and multi-device verification',
        'Feature flagging and phased rollout controls',
        'Live production telemetry',
      ],
    },
    {
      num: '04.',
      title: 'Measurement & Learning Extraction',
      tagline: 'Statistical verification of metric movement',
      desc: (
        <>
          Each iteration cycle closes with a formal measurement phase. What moved, by how much, and in what direction gets documented alongside the reasoning behind each change, forming the inputs that shape the next cycle.
        </>
      ),
      deliverables: [
        'Directional metric delta documentation',
        'Cohort retention shift reports',
        'Behavioral session recording review',
        'Refined hypothesis database',
      ],
    },
    {
      num: '05.',
      title: 'Roadmap Recalibration & Forward Planning',
      tagline: 'Continuous strategic adaptation from observed data',
      desc: (
        <>
          Cycle results feed directly back into the product roadmap, shifting priorities based on what the data confirmed or contradicted. The roadmap stays a working document throughout rather than a fixed plan built before launch, keeping the{' '}
          <Link
            to="/blog/app-development-timeline"
            className="underline text-[#00CE44] font-normal hover:opacity-80 transition-colors"
          >
            app development timeline
          </Link>{' '}
          aligned with real product needs.
        </>
      ),
      deliverables: [
        'Backlog re-prioritization around live signals',
        'Feature abandonment / scaling decisions',
        'Next cycle experiment schedule',
        'Executive biweekly performance summaries',
      ],
    },
  ]

  const activeStep = steps[activeTab]

  return (
    <section className="py-20 lg:py-24 bg-[#000000] text-white relative">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-[1600px]">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-white tracking-tight leading-[1.16] mb-4">
            How Post-Launch Analytics and Iteration{' '}
            <span className="text-[#00CE44]">Engagement Run at Our Studio</span>
          </h2>
          <p className="text-white/85 text-sm sm:text-base leading-relaxed font-normal">
            A structured five-step cycle drives each engagement, with every priority set by what the product&apos;s analytics reveal, not assumptions.
          </p>
        </div>

        {/* Single-Line Pill Tabs Bar matching Cross-Platform */}
        <div
          ref={tabsRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
          className="w-full max-w-full flex lg:grid lg:grid-cols-5 items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar pb-4 select-none scroll-smooth cursor-grab active:cursor-grabbing [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {steps.map((step, idx) => {
            const isActive = activeTab === idx
            return (
              <button
                key={idx}
                type="button"
                onClick={(e) => handleTabClick(idx, e)}
                className={`rounded-full shrink-0 lg:shrink min-w-[200px] lg:min-w-0 lg:w-full flex items-center justify-start gap-3 py-1.5 pl-1.5 pr-4 transition-all duration-200 cursor-pointer border-0 select-none ${
                  isActive
                    ? 'bg-[#00CE44] text-white font-semibold'
                    : 'bg-[#2c2c2c] hover:bg-[#383838] text-white/90 font-medium'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-white text-black font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0">
                  {step.num.replace('.', '')}
                </span>
                <span className="text-sm sm:text-[15px] whitespace-nowrap lg:truncate">
                  {step.title}
                </span>
              </button>
            )
          })}
        </div>

        {/* Wide Dark Grey Content Panel matching Cross-Platform */}
        <div className="bg-[#333333] rounded-[14px] px-7 sm:px-10 lg:px-12 py-10 sm:py-12 min-h-[210px] text-left border-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <h3 className="text-2xl sm:text-[26px] font-bold text-[#00CE44] tracking-tight mb-2">
                {activeStep.title}
              </h3>
              <p className="text-white text-sm sm:text-base font-medium mb-4">
                {activeStep.tagline}
              </p>
              <div className="text-white/90 text-sm sm:text-base leading-relaxed font-normal">
                {activeStep.desc}
              </div>
            </div>

            {/* Right Deliverables Column */}
            <div className="lg:col-span-5 bg-[#262626] p-6 sm:p-7 rounded-[14px]">
              <h4 className="text-white text-base sm:text-lg font-bold mb-4 tracking-tight">
                Key Cycle Deliverables:
              </h4>
              <ul className="space-y-2.5 text-white/90 text-xs sm:text-sm leading-relaxed">
                {activeStep.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00CE44] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
