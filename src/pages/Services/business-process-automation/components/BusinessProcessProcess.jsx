import { Link } from 'react-router-dom'

const steps = [
  {
    icon: Search,
    tab: 'Discovery',
    title: 'Process Discovery',
    description: (
      <>
        <Link
          to="/product-strategy-consulting"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          Product strategy consulting
        </Link>{' '}
        helps map current workflows, identify manual touchpoints, and determine automation suitability before development begins. We leave this stage knowing exactly which processes are ready to automate and which need redesigning first.
      </>
    ),
  },
  {
    icon: GitBranch,
    tab: 'Standardisation',
    title: 'Workflow Standardisation',
    description: (
      <>
        Every process step is documented, every business rule defined, and complex workflow paths can be validated through{' '}
        <Link
          to="/interactive-prototyping"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          interactive prototyping
        </Link>{' '}
        before automation is built. The standardised workflow design that determines whether the automation executes consistently or breaks at the first variation.
      </>
    ),
  },
  {
    icon: Settings,
    tab: 'Automation Build',
    title: 'Automation Build',
    description: (
      <>
        Automation systems are built around the standardised workflow design, with{' '}
        <Link
          to="/ai-development"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          AI development
        </Link>{' '}
        added where the process requires learned decision-making rather than fixed rules alone. Microsoft Power Automate, UiPath, Automation Anywhere, or low-code platforms are selected based on the specific process requirements and existing enterprise stack.
      </>
    ),
  },
  {
    icon: Network,
    tab: 'System Connection',
    title: 'System Connection',
    description: (
      <>
        Automation connects ERP, CRM, ServiceNow, Salesforce, internal platforms,{' '}
        <Link
          to="/web-app-development-company"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          web applications
        </Link>
        , and{' '}
        <Link
          to="/mobile-app-development"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          mobile applications
        </Link>{' '}
        through API integrations. End-to-end workflow execution is verified across every system the process touches before deployment.
      </>
    ),
  },
  {
    icon: Activity,
    tab: 'Live & Optimise',
    title: 'Live and Optimise',
    description: (
      <>
        Automation deployed to production.{' '}
        <Link
          to="/post-launch-analytics-iteration"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          Post-launch analytics and iteration
        </Link>{' '}
        track workflow performance, monitor exceptions, and refine processes as operational requirements evolve. Treating launch as the finished state is one of the common reasons{' '}
        <Link
          to="/blog/common-reasons-digital-products-fail"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          digital products fail
        </Link>
        ; automation should continue evolving as real operational conditions change.
      </>
    ),
  },
]

export default function BusinessProcessProcess() {
  return (
    <section className="bg-[#0d0e11] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
          <h2 className="mb-4 text-[28px] font-bold leading-tight tracking-tight sm:text-[36px] lg:text-[40px]">
            How We Design and Deploy <span className="text-[#00CE44]">Business Process Automation</span> Systems
          </h2>
          <p className="text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
            Every automation system follows a structured{' '}
            <Link
              to="/blog/what-is-digital-product-development"
              className="text-[#00CE44] underline hover:opacity-80 transition-colors"
            >
              digital product development process
            </Link>{' '}
            designed to ensure workflows operate reliably across real operational conditions.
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
