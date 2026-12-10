import { Activity, BrainCircuit, Cpu, Layers, Workflow } from 'lucide-react'

const stackPills = [
  { label: 'Discovery & Audit', icon: Layers, accent: 'bg-amber-400/20 text-amber-300', active: false, shift: 'translate-x-4 -rotate-3 opacity-45' },
  { label: 'Workflow Mapping', icon: Workflow, accent: 'bg-sky-400/20 text-sky-300', active: false, shift: 'translate-x-2 -rotate-2 opacity-70' },
  { label: 'AI Architecture', icon: BrainCircuit, accent: 'bg-[#00CE44] text-black', active: true, shift: 'translate-x-0 rotate-0 opacity-100' },
  { label: 'System Integration', icon: Cpu, accent: 'bg-indigo-400/20 text-indigo-300', active: false, shift: 'translate-x-2 rotate-2 opacity-70' },
  { label: 'Live Monitoring', icon: Activity, accent: 'bg-teal-400/20 text-teal-300', active: false, shift: 'translate-x-4 rotate-3 opacity-45' },
]

export default function AutomationClosingCta() {
  return (
    <section className="bg-[#0d0e11] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#16171a] px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="mb-4 text-[28px] font-bold leading-tight tracking-tight sm:text-[38px] lg:text-[44px]">
                Stop Managing Processes. Let AI Do It.
              </h2>
              <p className="mb-7 max-w-[600px] text-[15px] leading-relaxed text-white/75 sm:text-base">
                Every automation system we deliver begins with a workflow your team struggles to manage. We automate it end-to-end.
              </p>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#00CE44] px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#00e04b] sm:text-base"
              >
                Schedule Your Automation Strategy Session <span className="ml-2" aria-hidden="true">→</span>
              </a>
            </div>

            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-center gap-3 select-none" aria-hidden="true">
              {stackPills.map(({ label, icon: Icon, accent, active, shift }) => (
                <div
                  key={label}
                  className={`flex w-full max-w-[320px] items-center gap-3.5 rounded-full border px-5 py-3 transition-transform ${
                    active
                      ? 'border-white/15 bg-black shadow-2xl'
                      : 'border-white/5 bg-[#121316]'
                  } ${shift}`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${accent}`}>
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span className={`text-sm font-medium ${active ? 'text-white' : 'text-white/60'}`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
