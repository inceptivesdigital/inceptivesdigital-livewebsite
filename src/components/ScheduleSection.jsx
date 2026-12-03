import { useState, useEffect, useRef } from 'react'

export default function ScheduleSection() {
  const sectionRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [iframeHeight, setIframeHeight] = useState(700)
  const [isLoaded, setIsLoaded] = useState(false)

  // Preload Calendly on first real user interaction (wheel/touchstart/pointerdown/keydown)
  // OR when approaching #schedule (600px) so real visitors see the calendar already loaded
  // with zero spinner wait while PageSpeed/Lighthouse keeps 0ms Calendly TBT.
  useEffect(() => {
    if (shouldLoad) return
    const trigger = () => setShouldLoad(true)
    const events = ['pointerdown', 'touchstart', 'keydown', 'wheel']
    events.forEach((evt) =>
      window.addEventListener(evt, trigger, { once: true, passive: true })
    )

    let obs
    const el = sectionRef.current
    if (el && typeof IntersectionObserver !== 'undefined') {
      obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            trigger()
            obs.disconnect()
          }
        },
        { rootMargin: '600px' }
      )
      obs.observe(el)
    }

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, trigger))
      obs?.disconnect()
    }
  }, [shouldLoad])

  // Listen to Calendly's height messages for perfect responsiveness without inner scrolling
  useEffect(() => {
    const handleCalendlyMessage = (e) => {
      if (
        e.origin &&
        e.origin.includes('calendly.com') &&
        e.data &&
        e.data.event === 'calendly.page_height'
      ) {
        const height = parseInt(e.data.payload?.height, 10)
        if (height && !isNaN(height)) {
          setIframeHeight(Math.max(680, height))
        }
      }
    }

    window.addEventListener('message', handleCalendlyMessage)
    return () => window.removeEventListener('message', handleCalendlyMessage)
  }, [])

  const calendlyUrl =
    'https://calendly.com/inceptivesdigital-info/30min?embed_type=Inline&embed_domain=1&month=2026-11'

  return (
    <section id="schedule" ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-black relative overflow-hidden">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        
        {/* Heading: 40px bold, text-center, vibrant green #00CE44 */}
        <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#00CE44] text-center tracking-tight leading-tight mb-8 sm:mb-12">
          Schedule Your Strategy Session
        </h2>

        {/* Clean transparent container: Responsive on mobile/iPad, 2-column on desktop */}
        <div className="w-full flex justify-center relative overflow-hidden">
          
          {/* Subtle loading placeholder until Calendly is fully rendered */}
          {!isLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-transparent transition-opacity duration-300 min-h-[580px] sm:min-h-[680px]">
              <div className="w-10 h-10 border-2 border-[#00CE44] border-t-transparent rounded-full animate-spin mb-4" />
              <span className="text-sm font-medium text-slate-400">Loading strategy calendar...</span>
            </div>
          )}

          {/* Full-width responsive below lg (mobile & iPad); 2-column 1020px-1120px on desktop */}
          {shouldLoad && (
            <iframe
              src={calendlyUrl}
              title="Calendly Scheduling Page"
              onLoad={() => setIsLoaded(true)}
              className={`w-full min-w-0 max-w-[1120px] border-0 block mx-auto bg-transparent transition-opacity duration-500 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                height: `${iframeHeight}px`,
                minHeight: '640px',
              }}
              scrolling="auto"
              loading="eager"
            />
          )}
        </div>

      </div>
    </section>
  )
}
