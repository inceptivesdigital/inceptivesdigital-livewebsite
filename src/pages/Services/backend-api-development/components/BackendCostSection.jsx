import React from 'react';
import { Link } from 'react-router-dom';

const PRICING_TIERS = [
  {
    name: 'Backend Foundation',
    price: '$20,000 - $50,000',
    features: [
      'Up to 15 API endpoints designed and documented',
      'Single database architecture, relational or NoSQL',
      'OAuth2 or JWT authentication implemented',
      'One third-party integration included',
    ],
  },
  {
    name: 'Full-System Backend Build',
    price: '$50,000 - $110,000',
    features: [
      'Up to 40 API endpoints across REST, GraphQL, or gRPC',
      'Multi-database architecture with Redis caching layer',
      'Up to five third-party integrations',
      'Microservices with independently deployable services',
    ],
  },
  {
    name: 'Backend Migration & Modernization',
    price: '$65,000 - $160,000+',
    features: [
      'Architecture audit and migration roadmap delivered first',
      'Phased extraction starting with highest-risk components',
      'Legacy API modernization to REST or GraphQL',
      'Zero-downtime database migration strategy',
    ],
  },
];

export default function BackendCostSection() {
  return (
    <>
      <section className="py-16 sm:py-24 bg-[#000000]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          {/* Section Header: Centered matching mobile-app-development */}
          <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white text-center tracking-tight leading-[1.2] mb-4">
              <span className="text-[#00CE44]">Flexible Pricing Models</span>{' '}
              Built Around Your Backend Scope
            </h2>
            <p className="text-white/90 text-[16px] text-center leading-relaxed font-normal max-w-3xl mx-auto">
              Backend &amp; API development costs are scoped to the project, confirmed before the first sprint, and never left open-ended once the engagement starts. The main{' '}
              <Link
                to="/blog/factors-affecting-app-development-cost"
                className="text-[#00CE44] underline hover:opacity-80 transition-colors"
              >
                factors affecting app development cost
              </Link>{' '}
              are system complexity, integrations, architecture, and infrastructure requirements.
            </p>
          </div>

          {/* 3 Equal Flat Dark Gray Lined Cards matching CostTimelineSection */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch w-full mb-12">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className="p-8 sm:p-9 rounded-[20px] bg-[#242424] text-left flex flex-col justify-start border-0 shadow-none"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white pb-5 mb-5 border-b border-white/25">
                  {tier.name}
                </h3>

                <div className="pb-5 mb-5 border-b border-white/25">
                  <div className="text-lg sm:text-xl lg:text-[22px] font-bold text-white tracking-tight">
                    {tier.price}
                  </div>
                </div>

                <ul className="space-y-2.5 text-white/90 text-xs sm:text-sm leading-relaxed">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00CE44] mt-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Centered Primary CTA */}
          <div className="text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-none bg-[#00CE44] hover:bg-[#00b83d] text-black font-medium text-sm sm:text-base transition-colors border-0"
            >
              Discuss Your Backend Scope
            </a>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#141414] text-white py-16 lg:py-20 overflow-hidden">
        <div className="max-w-[1340px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-[28px] sm:text-[35px] font-bold text-white leading-[1.22] tracking-[-0.02em] mb-5">
                Your Product Deserves Better Infrastructure. Talk to the Right Backend Developer
              </h2>
              <p className="text-[16px] text-[#D4D4D4] leading-[1.65] mb-8 max-w-2xl">
                Every estimate is finalized before the first sprint begins, with no open-ended ranges carried into the engagement.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-[#00CE44] hover:bg-[#00b83d] text-black font-semibold text-[15px] transition-colors border-0"
              >
                Get Your Fixed Estimate
              </a>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <img
                src="/assets/backend-api/api-1.png"
                alt="Backend API Infrastructure"
                className="w-full max-w-[460px] h-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
