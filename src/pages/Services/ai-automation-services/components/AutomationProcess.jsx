import { Link } from 'react-router-dom'

const steps = [
  {
    title: 'Discovery & Assessment',
    description: (
      <>
        As outlined in our{' '}
        <Link
          to="/blog/ai-mvp-development-guide"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          AI MVP development guide
        </Link>
        , business processes are mapped, operational bottlenecks identified, and automation feasibility confirmed before a clear implementation plan is defined.
      </>
    ),
  },
  {
    title: 'Data Preparation & Process Mapping',
    description:
      'Data flows and operational steps are cleaned, structured, and annotated. Exceptions, rules, and dependencies are captured before automation starts.',
  },
  {
    title: 'Automation Design & Development',
    description: (
      <>
        <Link
          to="/ai-development"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          AI development
        </Link>{' '}
        combines custom AI and RPA pipelines with decision rules, ML-enhanced logic, and exception handling to create production-ready automation around your workflows.
      </>
    ),
  },
  {
    title: 'Integration & Deployment',
    description: (
      <>
        Automation systems can be integrated into existing{' '}
        <Link
          to="/web-app-development-company"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          web applications
        </Link>
        ,{' '}
        <Link
          to="/mobile-app-development"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          mobile applications
        </Link>
        , APIs, and enterprise platforms. Tested for accuracy, latency, and operational reliability. Deployed to cloud or on-prem environments.
      </>
    ),
  },
  {
    title: 'Monitoring & Continuous Optimization',
    description: (
      <>
        <Link
          to="/post-launch-analytics-iteration"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
        >
          Post-launch analytics and iteration
        </Link>{' '}
        monitor automated workflows, flag exceptions, optimize processes, and guide model retraining as operational conditions change.
      </>
    ),
  },
]

export default function AutomationProcess() {
  return (
    <section className="bg-[#0d0e11] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
          <h2 className="mb-4 text-[28px] font-bold leading-tight tracking-tight sm:text-[36px] lg:text-[40px]">
            End-To-End <span className="text-[#00CE44]">AI Automation Services</span> for Operational Excellence
          </h2>
          <p className="text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
            Every step is designed to eliminate inefficiency, prevent errors, and ensure reliable, production-ready automation.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {steps.map(({ title, description }, index) => (
            <article
              key={title}
              className="w-full rounded-2xl border border-white/10 bg-[#18191d] p-6 sm:p-8 md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.835rem)]"
            >
              <div className="mb-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                0{index + 1}.
              </div>
              <h3 className="mb-3 text-lg font-bold leading-snug text-[#00CE44] sm:text-xl">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-white/75 sm:text-[15px]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
