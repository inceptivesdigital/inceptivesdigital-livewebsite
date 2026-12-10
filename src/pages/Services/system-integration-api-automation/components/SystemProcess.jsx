import { Link } from 'react-router-dom'

const steps = [
  {
    icon: Search,
    tab: 'Discovery',
    title: 'Integration Discovery',
    description: (
      <>
        A{' '}
        <Link
          to="/discovery-sprint"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          Discovery Sprint
        </Link>{' '}
        maps current systems, identifies data flows, and confirms integration requirements before development begins. For a startup or early-stage product,{' '}
        <Link
          to="/startup-product-development"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          startup product development
        </Link>{' '}
        benefits from defining exactly which systems must connect, what data must move, and how frequently it needs to move before engineering begins.
      </>
    ),
  },
  {
    icon: GitBranch,
    tab: 'Architecture',
    title: 'Architecture Blueprint',
    description: (
      <>
        <Link
          to="/product-strategy-consulting"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          Product strategy consulting
        </Link>{' '}
        can define the API structure, middleware requirements, data transformation logic, and integration approach before engineering begins. A strong integration blueprint helps avoid the architectural issues that are among the common reasons{' '}
        <Link
          to="/blog/common-reasons-digital-products-fail"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          digital products fail
        </Link>{' '}
        after moving into production.
      </>
    ),
  },
  {
    icon: Network,
    tab: 'Connection Build',
    title: 'Connection Build',
    description: (
      <>
        APIs, middleware, and system connectors are developed around the requirements of existing{' '}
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
        , and enterprise platforms. REST APIs, GraphQL, or middleware layers are selected based on the systems being connected and the data flows being automated.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    tab: 'Validation',
    title: 'Validation Gate',
    description: (
      <>
        For an early AI product, the validation principles in our{' '}
        <Link
          to="/blog/ai-mvp-development-guide"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          AI MVP development guide
        </Link>{' '}
        also apply to integration testing: data flow must be checked for accuracy, latency, and reliability across every critical connection. Real-time synchronisation validated. Error handling and failover logic confirmed before production deployment.
      </>
    ),
  },
  {
    icon: Activity,
    tab: 'Live & Monitor',
    title: 'Live and Monitor',
    description: (
      <>
        After deployment,{' '}
        <Link
          to="/post-launch-analytics-iteration"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          post-launch analytics and iteration
        </Link>{' '}
        monitor data flows, surface integration errors early, and optimize connections as system requirements and data volumes evolve.
      </>
    ),
  },
]

export default function SystemProcess() {
  return (
    <section className="bg-[#0d0e11] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
          <h2 className="mb-4 text-[28px] font-bold leading-tight tracking-tight sm:text-[36px] lg:text-[40px]">
            How We Structure <span className="text-[#00CE44]">System Connectivity</span>
          </h2>
          <p className="text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
            Every integration is designed around system behavior, data flow requirements, and real-time operational reliability across connected platforms.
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
