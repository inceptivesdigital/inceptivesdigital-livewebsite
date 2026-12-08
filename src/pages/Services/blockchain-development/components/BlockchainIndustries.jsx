import {
  HeartPulse,
  Dumbbell,
  GraduationCap,
  Building2,
  Car,
  Plane,
  Landmark,
  Truck,
  ShoppingCart,
} from 'lucide-react'

const row1 = [
  { title: 'Healthcare Blockchain Solutions', Icon: HeartPulse },
  { title: 'Fitness Blockchain Solutions', Icon: Dumbbell },
  { title: 'eLearning Blockchain Solutions', Icon: GraduationCap },
]

const row2 = [
  { title: 'Real Estate Blockchain Solutions', Icon: Building2 },
  { title: 'Automotive Blockchain Solutions', Icon: Car },
  { title: 'Travel Blockchain Solutions', Icon: Plane },
  { title: 'Fintech Blockchain Solutions', Icon: Landmark },
]

const row3 = [
  { title: 'Logistics Blockchain Solutions', Icon: Truck },
  { title: 'eCommerce Blockchain Solutions', Icon: ShoppingCart },
]

function IndustryCard({ item }) {
  const { Icon } = item
  return (
    <div className="w-[150px] h-[150px] sm:w-[160px] sm:h-[160px] xl:w-[172px] xl:h-[172px] bg-[#0D0D0D]/95 border border-[#00CE44] rounded-[12px] px-3.5 py-4 flex flex-col items-center justify-center text-center transition-transform duration-200 hover:-translate-y-1 shrink-0">
      <Icon
        className="w-10 h-10 text-[#00CE44] mb-3.5"
        style={{ fill: 'none' }}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="text-white !font-normal text-[11px] sm:text-[12px] leading-snug">
        {item.title}
      </span>
    </div>
  )
}

export default function BlockchainIndustries() {
  return (
    <section
      className="relative w-full bg-black text-white py-16 md:py-24 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: "url('/assets/blockchain-v2/sec7-bg.webp')",
      }}
    >
      <div className="absolute inset-0 bg-black/55 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Heading (Top-Aligned exactly like reference) */}
          <div className="lg:col-span-5 text-left lg:pt-4">
            <h2 className="text-[30px] sm:text-[40px] lg:text-[46px] font-bold leading-[1.16] text-white max-w-[520px]">
              Blockchain App Development Across Industries and Business Models
            </h2>
          </div>

          {/* Right Centered Staggered 3-Row Cluster (3 -> 4 -> 2, all equal square cards) */}
          <div className="lg:col-span-7 flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-4">
              {row1.map((item) => (
                <IndustryCard key={item.title} item={item} />
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {row2.map((item) => (
                <IndustryCard key={item.title} item={item} />
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {row3.map((item) => (
                <IndustryCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
