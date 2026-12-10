import { Link } from 'react-router-dom'

const steps = [
  {
    icon: Search,
    tab: 'Discovery',
    title: 'Process Discovery',
    description: (
      <>
        A{' '}
        <Link
          to="/discovery-sprint"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          Discovery Sprint
        </Link>{' '}
        identifies operational workflows, confirms automation suitability, and defines process boundaries before engineering begins. We leave this stage knowing exactly which workflows are ready to automate and which need restructuring first.
      </>
    ),
  },
  {
    icon: GitBranch,
    tab: 'Blueprint',
    title: 'Workflow Blueprint',
    description: (
      <>
        Our{' '}
        <Link
          to="/digital-product-development"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          digital product development
        </Link>{' '}
        process documents each workflow step, defines business rules, and maps exception paths before automation is built. The blueprint that determines whether the automation performs in production or fails at the first edge case.
      </>
    ),
  },
  {
    icon: Bot,
    tab: 'Engineering',
    title: 'Bot Engineering',
    description:
      'RPA bots are designed and built around the specific workflow requirements, system architecture, and operational constraints. UiPath, Automation Anywhere, Blue Prism, or Power Automate is selected based on your existing enterprise stack.',
  },
  {
    icon: Network,
    tab: 'Connection',
    title: 'System Connection',
    description: (
      <>
        RPA bots can connect SAP, Oracle ERP, Salesforce, internal platforms,{' '}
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
        through APIs and direct system connectors. For user-facing automation,{' '}
        <Link
          to="/ai-app-development-services"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          AI app development
        </Link>{' '}
        can expose cross-system workflows through intelligent digital interfaces while RPA handles structured execution behind the scenes.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    tab: 'Validation',
    title: 'Validation Gate',
    description:
      'End-to-end workflow testing for accuracy, reliability, and exception handling under real operational conditions. Every rule validated. Every exception path is tested. No surprises after deployment.',
  },
  {
    icon: Activity,
    tab: 'Live Optimisation',
    title: 'Live Optimisation',
    description: (
      <>
        <Link
          to="/post-launch-analytics-iteration"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          Post-launch analytics and iteration
        </Link>{' '}
        track bot performance after deployment and surface workflow exceptions in real time.{' '}
        <Link
          to="/product-rescue-scaling"
          className="text-[#00CE44] underline hover:opacity-80 transition-colors"
>
          Product scaling
        </Link>{' '}
        keeps RPA workflows aligned with increasing execution volumes and changing operational requirements. The automation that launches is the starting point, not the finished state.
      </>
    ),
  },
]

export default function RpaProcess() {
  return (
    <section className="bg-[#0d0e11] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
          <h2 className="mb-4 text-[28px] font-bold leading-tight tracking-tight sm:text-[36px] lg:text-[40px]">
            How Our <span className="text-[#00CE44]">RPA Development Company</span> Builds and Deploys Workflow Automation Systems
          </h2>
          <p className="text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
            Every step exists because skipping it produces an automation that breaks under real operational conditions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {steps.map(({ title, description }, index) => (
            <article
              key={title}
              className="w-full rounded-2xl border border-white/10 bg-[#18191d] p-6 sm:p-8 md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.835rem)]"
            >
              <div className="mb-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {String(index + 1).padStart(2, '0')}.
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
