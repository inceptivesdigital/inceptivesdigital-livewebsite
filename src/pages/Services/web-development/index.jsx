import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Rocket,
  Download,
} from 'lucide-react'
import HeroTrustBadges from '../../../components/HeroTrustBadges'
import StandardTechStack from '../../../components/StandardTechStack'
import CaseStudies from '../../../components/CaseStudies'
import FAQSection from '../../../components/FAQSection'
import heroShowcaseImg from '../../../assets/web-development/hero-showcase.webp'
import sec2MockupImg from '../../../assets/web-development/sec2-mockup.webp'
import ctaMockupImg from '../../../assets/web-development/cta-mockup.webp'

const SERVICES_CAROUSEL = [
  {
    title: 'Web Design',
    desc: 'Our web design company makes accessible designs with powerful tools like Figma, Adobe XD, Sketch, and InVision. We follow good UX principles to develop wireframes, interactive prototypes, and responsive designs for your business. We make every interface scalable and refined for user experience on all devices by having grids, design principles, and accessibility guidelines (WCAG) in mind.',
  },
  {
    title: 'Frontend Development',
    desc: 'We use modern frameworks like React, Vue, and Angular to create high-performing and user-friendly interfaces. Our development team ensures quality, interactivity, and WCAG compliance by following industry best practices. Our team knows JavaScript, TypeScript, and testing tools inside out, which helps us to achieve advanced SEO optimized web applications designed to work perfectly on all devices and different browsers.',
  },
  {
    title: 'Backend Development',
    desc: 'Our backend development experts ensure clean APIs, organised databases, and cloud-ready architectures. We use modern backend languages like Node.js, Python, PHP, and Java, with expertise in REST, GraphQL, microservices, and following best coding practices to develop systems that are reliable, stable, and flexible as well.',
  },
  {
    title: 'Full Stack Development',
    desc: 'Full-stack development services by Inceptives Digital involve developing high-performance and stable web applications. Our diverse technical expertise and proven experience in frontend, backend, database management, and API integration, while following best practices, allow us to deliver impactful projects. With a deep understanding of the evolving digital landscape and its needs, we deliver web solutions that are customized to your business goals.',
  },
  {
    title: 'No/Low Code',
    desc: 'Developing scalable, tech-built web solutions with no-code and low-code platforms such as Bubble, Webflow, OutSystems, Mendix, Adalo, Appgyver, and Airtable. We build reliable, performant web products quickly and automate high-quality web products easily while saving time and still being reliable and flexible.',
  },
  {
    title: 'Cloud Development',
    desc: 'Designing and deploying web applications on cloud platforms while ensuring high levels of scalability, security, and fault tolerance. Using cloud-first solutions, containers, microservices, serverless functions, CI/CD automation, and APIs to deliver high-performing, resilient, and well-managed web applications.',
  },
  {
    title: 'Web Testing',
    desc: 'We make sure that web applications are delivered with the best quality, performance, and reliability. We use functional, performance, security, and cross-browser testing, and both manual and automated testing methodologies, to find problems sooner and deliver flawless, user-ready web solutions.',
  },
  {
    title: 'Maintenance and Updates',
    desc: 'We offer maintenance services to keep web applications secure, up-to-date, and performance optimized. Consistently updating and fixing bugs, while upgrading features, along with reviewing how the system is performing to continue providing a reliable, seamless experience for users.',
  },
]

function WebsitesFilledIcon({ className = 'w-10 h-10' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
  )
}

function EcommerceFilledIcon({ className = 'w-10 h-10' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
    </svg>
  )
}

function WebAppsFilledIcon({ className = 'w-10 h-10' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5zm0 12.4L4.2 10.5 2 11.6l10 5 10-5-2.2-1.1L12 14.4zm0 4.6l-7.8-3.9L2 16.2l10 5 10-5-2.2-1.1L12 19z" />
    </svg>
  )
}

function CmsFilledIcon({ className = 'w-10 h-10' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#00CE44" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-4.4 15.2L6.4 14l3.2-3.2 1.1 1.1L8.6 14l2.1 2.1-1.1 1.1zm4.8 0-1.1-1.1 2.1-2.1-2.1-2.1 1.1-1.1 3.2 3.2-3.2 3.2zM13 9V3.5L18.5 9H13z" />
    </svg>
  )
}

const PERFORMANCE_SOLUTIONS = [
  {
    Icon: WebsitesFilledIcon,
    title: 'Websites Development',
    desc: 'We develop marketing and brand websites that load quickly, rank well, and convert visitors. We structure information clearly, maintain accessibility, improve core web vitals, and the architecture includes analytics and A/B testing. SEO is built in so that you can measure, iterate, and grow without refactoring.',
  },
  {
    Icon: EcommerceFilledIcon,
    title: 'E-Commerce Website Development',
    desc: 'Our developers create sales-focused websites with flexible catalogs that include variants and more advanced merchandising. You can expect flawless checkout, tax, shipping logic, and payments that have fraud protection. We have built-in ops tools, inventory, fulfillment, and CRM/ERP, to ensure store-wide sales scale across channels and markets.',
  },
  {
    Icon: WebAppsFilledIcon,
    title: 'Web Applications Development',
    descPrefix: 'Our role-based ',
    linkText: 'web app development',
    linkTo: '/web-app-development-company',
    descSuffix:
      ' solutions can be used daily, and once mature, are reliable. We build productive data models and deliver real-time features where they count and automate repeatable workstreams. Observability, audit trails, and permissioning help ensure compliance, and as these mechanisms definition and user base grow, so does confidence.',
  },
  {
    Icon: CmsFilledIcon,
    title: 'Content Management System (CMS)',
    desc: 'An editor-friendly publishing experience, either a headless CMS or a Traditional CMS. We define content models, workflows, and guardrails for consistency, along with preview environments and versioning for safe releases. Your CMS provides localization, roles/permissions, and caching/CDN for speed and governance at scale.',
  },
]

const ARCHITECTURE_PILLARS = [
  {
    num: '01',
    title: 'Analytics & Insight',
    desc: 'Clean, privacy-first tracking with transparent KPIs and dashboards can tell us what users are doing and why. Event schemas, attribution, and funnel reports are useful for roadmap priority, but once mapped to your warehouse via your ETL pipeline, ETL makes it possible to look at cohort and LTV analysis with no vendor lock-in.',
  },
  {
    num: '02',
    title: 'Experimentation & CRO',
    desc: 'Hypothesis-driven A/B testing, heatmaps, and journey analysis can significantly optimize conversion without a complete rebuild. We iterate on copy first, then UX patterns and information architecture, validating wins quantitatively, while maintaining a prioritized backlog of work for continuous improvement.',
  },
  {
    num: '03',
    title: 'SEO & Content Ops Technical SEO Foundations',
    desc: 'Clean markup, schema, internal linking, and Core Web Vitals help our pages rank and keep pages fast. Editorial playbooks, reusable components, and content calendars help to scale the production of content, and then programmatic approaches expand coverage and scale for the long-tail demand.',
  },
]

const TECH_STACK_CATEGORIES = [
  {
    name: 'Platforms & Frontend',
    items: [
      { name: 'React', icon: '/assets/mobile-app/react-native.jpg' },
      { name: 'Next.js', icon: '/assets/web-app/next-js.jpg' },
      { name: 'TypeScript', icon: '/assets/mobile-app/typescript.jpg' },
      { name: 'JavaScript', icon: '/assets/mobile-app/javascript.png' },
      { name: 'Flutter', icon: '/assets/mobile-app/flutter.png' },
    ],
  },
  {
    name: 'Backend & APIs',
    items: [
      { name: 'Node.js', icon: '/assets/mobile-app/node.jpg' },
      { name: 'Express.js', icon: '/assets/react-native/express.jpg' },
      { name: 'Python', icon: '/assets/mobile-app/python.jpg' },
      { name: 'FastAPI', icon: '/assets/react-native/fastapi.jpg' },
      { name: 'REST APIs', icon: '/assets/mobile-app/rest-api.jpg' },
      { name: 'GraphQL', icon: '/assets/mobile-app/graphQL.jpg' },
    ],
  },
  {
    name: 'Databases & Storage',
    items: [
      { name: 'PostgreSQL', icon: '/assets/mobile-app/postgreSQL.jpg' },
      { name: 'MongoDB', icon: '/assets/mobile-app/mongoDB.jpg' },
      { name: 'MySQL', icon: '/assets/mobile-app/mySql.jpg' },
      { name: 'Redis', icon: '/assets/mobile-app/redis.jpg' },
      { name: 'Firebase', icon: '/assets/mobile-app/firebase.jpg' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: '/assets/mobile-app/aws.jpg' },
      { name: 'Google Cloud', icon: '/assets/mobile-app/goole-cloud-platform.jpg' },
      { name: 'Microsoft Azure', icon: '/assets/react-native/microsoft-azure.jpg' },
      { name: 'Docker', icon: '/assets/mobile-app/docker.jpg' },
      { name: 'GitHub Actions', icon: '/assets/mobile-app/gitHub-actions.jpg' },
    ],
  },
]

const PROCESS_STEPS = [
  {
    id: '01',
    label: 'Discovery & Planning',
    title: 'Discovery & Planning',
    desc: 'We assess the goals of the business, audience, and requirements to lay out the roadmap of the project.',
  },
  {
    id: '02',
    label: 'Review & Prototyping',
    title: 'Review & Prototyping',
    desc: 'Our UI/UX specialists will create wireframes and interactive prototypes that allow us to visualize the user journey before development takes place.',
  },
  {
    id: '03',
    label: 'Development',
    title: 'Development',
    desc: 'We build responsive, SEO optimized, high-performance websites with the latest tech and frameworks, which include both frontend and backend development.',
  },
  {
    id: '04',
    label: 'Testing & QA',
    title: 'Testing & Quality Assurance',
    desc: 'We rigorously test all our projects for functionality, usability, and performance to ensure a seamless user experience.',
  },
  {
    id: '05',
    label: 'Launch & Support',
    title: 'Launch & Support',
    desc: 'We will launch your website with secure hosting and ongoing maintenance, upgrades, and improvements so you remain competitive.',
  },
]

function ClutchIcon({ className = 'w-10 h-10' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M46.8 45.2C43.1 49.4 37.8 52 31.8 52C20.3 52 11 43.1 11 32C11 20.9 20.3 12 31.8 12C37.8 12 43.1 14.6 46.8 18.8L40.4 24.4C38.2 21.8 35.2 20.3 31.8 20.3C25.2 20.3 19.8 25.5 19.8 32C19.8 38.5 25.2 43.7 31.8 43.7C35.2 43.7 38.2 42.2 40.4 39.6L46.8 45.2Z"
        fill="#00CE44"
      />
      <circle cx="32.5" cy="32" r="5.2" fill="#00CE44" />
    </svg>
  )
}

const STATS = [
  { value: '70+', label: 'Apps Launched', Icon: Rocket },
  { value: '150+', label: 'Active Developers', Icon: Users },
  { value: '3M+', label: 'App Downloads', Icon: Download },
  { value: '4.8', label: 'Rating on Clutch', Icon: ClutchIcon },
]

const CASE_STUDIES = [
  {
    title: 'DPS Airem',
    image: '/assets/web-development/portfolio-1.webp',
    alt: 'DPS Airem Web & Security Platform',
    paragraphs: [
      'A real-time security management platform built to digitize attendance, shifts, incident reporting, and communication for large-scale operations.',
      'We engineered a unified system that improves visibility, accountability, and coordination across security teams in real time.',
    ],
    features: [
      {
        title: 'Instant Incident Reporting',
        desc: 'Quick SOS alerts and digital reporting systems enable faster response and improved on-ground safety.',
      },
    ],
    techStack: ['AWS', 'React.js', 'Node.js'],
    link: '/portfolio/dps-airem',
  },
  {
    title: 'MyTangoEvent',
    image: '/assets/web-development/portfolio-2.webp',
    alt: 'MyTangoEvent Web Platform',
    paragraphs: [
      'A global event ecosystem connecting tango enthusiasts, organizers, and admins through a unified digital platform.',
      'We built a scalable system that simplifies event discovery, management, and community engagement across platforms.',
    ],
    features: [
      {
        title: 'Unified Event Discovery',
        desc: 'A location-based system that helps users instantly find and explore tango events worldwide with ease.',
      },
      {
        title: 'Organizer Control Panel',
        desc: 'A powerful dashboard for organizers to create, manage, promote, and track event performance in real time.',
      },
      {
        title: 'Centralized Admin System',
        desc: 'A unified admin layer for moderation, analytics, and platform-wide control to maintain quality and trust.',
      },
    ],
    techStack: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
    link: '/portfolio/my-tango-event',
  },
  {
    title: 'State of the Art Chiropractic',
    image: '/assets/web-development/portfolio-3.webp',
    alt: 'State of the Art Chiropractic Digital Platform',
    paragraphs: [
      'A connected digital chiropractic platform designed to enhance patient care beyond the clinic through seamless communication and remote engagement.',
      'We built a secure, patient-friendly system that simplifies appointments, consultations, and follow-ups in a unified experience.',
    ],
    features: [
      {
        title: 'Seamless Appointment Management',
        desc: 'Patients can easily book, manage, and track appointments from anywhere with real-time scheduling and reminders.',
      },
      {
        title: 'Integrated Telehealth Experience',
        desc: 'Secure video calls and messaging enable continuous patient-doctor interaction beyond in-clinic visits.',
      },
      {
        title: 'Patient Progress Tracking',
        desc: 'Doctors can monitor recovery, maintain records, and provide consistent follow-ups with ease.',
      },
    ],
    techStack: ['Flutter', 'React.js', 'Node.js', 'AWS'],
    link: '/portfolio/state-of-the-art-chiropractic',
  },
]

const DIVERSE_INDUSTRIES = [
  { name: 'Healthcare', icon: '/assets/mobile-app/heart.svg', to: '/healthcare-app-development' },
  { name: 'Fitness', icon: '/assets/mobile-app/fitness.svg', to: '/fitness-app-development' },
  { name: 'e-Learning', icon: '/assets/mobile-app/education.svg', to: '/education-app-development-company' },
  { name: 'Real Estate', icon: '/assets/mobile-app/real-state.svg', to: '/real-estate-app-development-company' },
  { name: 'Dating', icon: '/assets/mobile-app/heart.svg', to: '/dating-app-development-company' },
  { name: 'Travel', icon: '/assets/mobile-app/travel.svg', to: '/travel-app-development-company' },
  { name: 'Fintech', icon: '/assets/mobile-app/fintech.svg', to: '/fintech-app-development' },
  { name: 'Food Delivery', icon: '/assets/mobile-app/ecommerce.svg', to: '/food-delivery-app-development' },
  { name: 'e-Commerce', icon: '/assets/mobile-app/ecommerce.svg', to: '/ecommerce-app-development-company' },
]

const WHY_CHOOSE = [
  {
    title: 'Proven Expertise',
    desc: 'Our team has extensive experience in frameworks, CMS platforms, and custom projects, which allows us to deliver scalable solutions that perform consistently across industries.',
  },
  {
    title: 'Customized Solutions',
    desc: 'Every business is unique, just like our methods. Instead of templates, we develop and design websites that match your brand identity and business objectives.',
  },
  {
    title: 'User-Centric Design',
    desc: 'We guarantee engaging UI/UX design which will meet the WCAG accessibility standards, to ensure your website is intuitive, inclusive, and built for conversions.',
  },
  {
    title: 'Full-Scale Development',
    desc: 'We have world-class website developers who can do it all. Front end, back end, integrations, cloud, etc. We put Fort Knox-level security into your project.',
  },
  {
    title: 'Technical Precision',
    desc: 'We specialize in web application development. We develop and deliver applications that are secure, responsive, and scalable while delivering the same experience across devices and platforms.',
  },
  {
    title: 'Long-Term Support',
    desc: 'We see the relationship going beyond launch. After the launch, we will provide ongoing support, security updates, and maintenance to ensure you stay strong in this digital world.',
  },
]

const PRICING_TIERS = [
  {
    title: 'Basic Website',
    included: '3–5 pages, mobile responsive design, contact form, basic SEO setup',
    bestFor: 'Startups, small businesses, personal portfolios',
    cost: '$1,500 – $3,000',
  },
  {
    title: 'Business Website',
    included: '6–12 pages, CMS integration (WordPress, Webflow), SEO optimization, blog setup',
    bestFor: 'Small to mid-sized companies',
    cost: '$3,500 – $7,000',
  },
  {
    title: 'E-Commerce Website',
    included: 'Product catalog, shopping cart, secure checkout, payment gateway, and inventory tools',
    bestFor: 'Online stores, retail brands',
    cost: '$7,000 – $15,000+',
  },
  {
    title: 'Custom Web Application',
    included: 'Tailored functionality, API integration, dashboards, and role-based access',
    bestFor: 'Enterprises, SaaS platforms, complex digital products',
    cost: '$15,000 – $40,000+',
  },
  {
    title: 'Website Redesign',
    included: 'UX/UI refresh, performance optimization, updated branding',
    bestFor: 'Businesses needing a modern look or performance upgrade',
    cost: '$3,000 – $10,000',
  },
  {
    title: 'Ongoing Maintenance',
    included: 'Security updates, backups, bug fixes, and performance monitoring',
    bestFor: 'Any business that wants continuous support and website reliability',
    cost: '$500 – $1,500/month',
  },
  {
    title: 'Add-Ons (Optional)',
    included: 'SEO packages, content writing, AI/chatbot integration, and advanced analytics setup',
    bestFor: 'Businesses wanting extra features to boost engagement and conversions',
    cost: 'Starting at $500+ per add-on',
  },
]

const WEB_DEV_FAQS = [
  {
    q: 'What will your web development team do to help our website stand out?',
    a: "While developing a website, our web developers' focus is to provide a user experience that will make a brand stand out in the market. Our websites are a combination of modern design, responsive layouts, and trending technologies to make sure they are high-performing and secure as well.",
  },
  {
    q: 'Can you add AI and automation to our site?',
    a: 'Yes! Chatbots, personalization engines, and automations from AI are essential to engagement and will be findable post-click. We will help you integrate all these smart features into your site so your users get extra value.',
  },
  {
    q: 'How do you ensure our website is search engine and performance optimized?',
    a: 'We do not just create websites; we build them for relevancy and speed. From clean code and loading speed to an SEO friendly structure, building your site the best way means your site scores better on rankings and operates better end-to-end.',
  },
  {
    q: 'Will we be able to manage and update our website without hassle?',
    a: 'Sure. We build with user-friendly CMS platforms, giving you control to edit content, upload media, and manage your site with the ability to do so at ease as a non-technical user. As always, our developers are available for ongoing support.',
  },
  {
    q: 'How secure will our website be with Inceptives Digital?',
    a: 'Security is a major concern for us. Our web development company uses the latest security practices, including SSL, data encryption, and regular vulnerability checks, to keep your website and customer data safe.',
  },
  {
    q: 'Will you continue to help us even after the site launches?',
    a: 'Yes, we don’t throw a project over the fence and forget about it. We provide ongoing maintenance, updates, and performance monitoring, and can help keep your website humming along well after it goes live.',
  },
  {
    q: 'How fast can we have our project delivered?',
    a: 'Development timelines are dependent on the project complexity, but we promise to be efficient without losing quality. Once we know your goals, we will provide a clear plan and turnaround times.',
  },
]

export default function WebDevelopmentPage() {
  const [activeStep, setActiveStep] = useState(0)
  const carouselRef = useRef(null)
  const pricingCarouselRef = useRef(null)

  useEffect(() => {
    const seoTitle = 'Web Development Services | Website Design & Development'
    const seoDesc =
      'Professional web development services for custom websites, design, and development that boost performance, user experience, and business growth.'

    document.title = seoTitle

    const setMeta = (selector, attrName, attrValue, content) => {
      let el = document.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attrName, attrValue)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('meta[name="description"]', 'name', 'description', seoDesc)
    setMeta('meta[property="og:title"]', 'property', 'og:title', seoTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', seoDesc)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seoTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seoDesc)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', 'https://inceptivesdigital.com/web-development')
  }, [])

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return
    const offset = dir === 'next' ? 380 : -380
    carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' })
  }

  const scrollPricing = (dir) => {
    if (!pricingCarouselRef.current) return
    const width = pricingCarouselRef.current.clientWidth || 1000
    pricingCarouselRef.current.scrollBy({
      left: dir === 'next' ? width : -width,
      behavior: 'smooth',
    })
  }

  return (
    <div className="bg-[#000000] text-white selection:bg-[#00CE44] selection:text-black">
      {/* 1. Hero Section: 100vh Fit — Centered Text & Review Logos on Top + Non-Overlapping Bottom Image */}
      <section className="relative w-full min-h-[100dvh] flex flex-col justify-between bg-[#101010] text-white overflow-hidden pt-24 sm:pt-28 lg:pt-32 pb-0">
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
          <div className="max-w-[920px] mx-auto text-center flex flex-col items-center">
            <h1 className="text-[32px] sm:text-[42px] md:text-[50px] lg:text-[54px] font-bold leading-[1.12] tracking-tight text-white mb-4">
              Web Development Services
            </h1>

            <p className="text-white/90 text-[14px] sm:text-[16px] lg:text-[17px] leading-[1.65] font-normal max-w-[820px] mb-6">
              Ready to take your online presence one step further? Our web development services provide exactly what you are looking for, be it launching a new site or redesigning your existing website. As a trusted web development company, our primary focus is on usability, functionality, and security. Let’s join hands to create an impactful website that is both appealing and effective at conversion.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-9 sm:mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#00CE44] hover:bg-[#00e04b] text-black font-semibold text-[14px] sm:text-[15px] px-8 py-3.5 rounded-none transition-colors duration-200"
              >
                Get A Call Now!
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-transparent hover:bg-white/10 border border-white text-white font-medium text-[14px] sm:text-[15px] transition-colors"
              >
                Schedule A Call
              </a>
            </div>

            <HeroTrustBadges className="justify-center" />
          </div>
        </div>

        <div className="w-full mt-4 flex justify-center">
          <img
            src={heroShowcaseImg}
            alt="Web Development Portfolio Showcase"
            fetchPriority="high"
            decoding="sync"
            className="w-full max-w-[1360px] h-auto max-h-[42vh] object-contain object-bottom block select-none"
          />
        </div>
      </section>

      {/* 2. Intro / Value Proposition */}
      <section className="py-16 sm:py-20 bg-[#000000]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-white tracking-tight leading-[1.2] mb-5">
                Custom Web Development Solutions from a Leading Web Development Company
              </h2>
              <p className="text-white/90 text-[15px] sm:text-base leading-relaxed font-normal">
                At Inceptives Digital, the driving force behind our industry-leading web development services is the 150+ passionate developers. We have gathered one of the best teams with top 1% IT talent. Our custom web development and design solutions are developed with clean code, interactive design, and high security protocols. We make sure that the website is fast, has a smooth user experience, and is expandable. Make you stand out in this highly competitive digital landscape.
              </p>
            </div>
            <div className="lg:col-span-6 flex justify-center">
              <img
                src={sec2MockupImg}
                alt="Custom Web Development Mockup"
                loading="lazy"
                decoding="async"
                className="w-full max-w-[540px] h-auto object-contain rounded-lg select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Carousel (8 Cards) */}
      <section className="py-16 sm:py-24 bg-[#1d1d1d]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.2] max-w-3xl">
              Web Development Services That Help You Compete and Grow Online
            </h2>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="Previous service"
                className="w-11 h-11 rounded-full border border-white/25 bg-[#151515] hover:border-[#00CE44] hover:text-[#00CE44] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="Next service"
                className="w-11 h-11 rounded-full border border-white/25 bg-[#151515] hover:border-[#00CE44] hover:text-[#00CE44] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none"
          >
            {SERVICES_CAROUSEL.map((item) => (
              <div
                key={item.title}
                className="min-w-[300px] sm:min-w-[350px] max-w-[370px] snap-start bg-[#16171a] border border-white/10 rounded-[16px] p-6 sm:p-7 flex flex-col justify-start shrink-0"
              >
                <h3 className="text-xl font-bold text-[#00CE44] mb-3">{item.title}</h3>
                <p className="text-white/85 text-sm leading-relaxed font-normal">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Performance & Conversions (2x2 Grid) */}
      <section className="py-16 sm:py-24 bg-[#000000] border-t border-white/10">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.2] mb-4">
              Custom Web Development Solutions for Performance and Conversions
            </h2>
            <p className="text-white/85 text-[15px] sm:text-base leading-relaxed font-normal">
              From marketing websites to essential platforms, every build of our web development company contains clean architecture, automated testing, analytics, and SEO for long-term results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PERFORMANCE_SOLUTIONS.map((item) => {
              const Icon = item.Icon
              return (
                <div
                  key={item.title}
                  className="bg-[#18191d] border border-white/10 rounded-[16px] p-7 sm:p-8"
                >
                  <Icon className="w-10 h-10 mb-5" />
                  <h3 className="text-xl font-bold text-[#00CE44] mb-3">{item.title}</h3>
                  <p className="text-white/85 text-sm sm:text-[15px] leading-relaxed font-normal">
                    {item.linkTo ? (
                      <>
                        {item.descPrefix}
                        <Link
                          to={item.linkTo}
                          className="text-[#00CE44] underline underline-offset-4 hover:text-[#00e84d]"
                        >
                          {item.linkText}
                        </Link>
                        {item.descSuffix}
                      </>
                    ) : (
                      item.desc
                    )}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Enterprise-Grade Architecture (01, 02, 03) */}
      <section className="py-16 sm:py-24 bg-[#1E1E1E]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white text-center tracking-tight leading-[1.2] mb-12 sm:mb-16 max-w-3xl mx-auto">
            Enterprise-Grade Architecture by Our Company Web Development
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="bg-[#16171a] border border-white/10 rounded-[16px] p-7 sm:p-8 flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full border-2 border-[#00CE44] text-[#00CE44] font-bold text-base flex items-center justify-center mb-5">
                  {pillar.num}
                </div>
                <h3 className="text-xl font-bold text-[#00CE44] mb-3">{pillar.title}</h3>
                <p className="text-white/85 text-sm sm:text-[15px] leading-relaxed font-normal">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Tech Stack Tabs */}
      <StandardTechStack
        heading="Performance-Driven Stack for Custom Web Development Services"
        subtitle="Inceptives Digital has 150+ expert developers who use modern tech stacks to deliver high-performing, fast, and engaging custom web solutions to businesses across industries."
        categories={TECH_STACK_CATEGORIES}
      />

      {/* 7. Development Process (Healthcare-Style Pill Tabs + Wide Content Panel) */}
      <section className="py-20 lg:py-24 bg-[#000000] text-white relative">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-[1600px]">
          <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-white tracking-tight leading-[1.16] mb-4">
              How Our Web Development Company Builds Every Web Solution
            </h2>
            <p className="text-white/85 text-sm sm:text-base leading-relaxed font-normal">
              At Inceptives Digital, we have implemented an efficient web development process that enables us to build secure, user-friendly, and scalable websites with minimal friction.
            </p>
          </div>

          <div className="w-full max-w-full flex lg:grid lg:grid-cols-5 items-center gap-2.5 sm:gap-3 overflow-x-auto pb-4 select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeStep
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-full shrink-0 lg:shrink min-w-[180px] lg:min-w-0 lg:w-full flex items-center justify-start gap-3 py-1.5 pl-1.5 pr-5 transition-all duration-200 cursor-pointer border-0 select-none ${
                    isActive
                      ? 'bg-[#00CE44] text-white font-semibold'
                      : 'bg-[#2c2c2c] hover:bg-[#383838] text-white/90 font-medium'
                  }`}
                >
                  <span className="w-8 h-8 rounded-full bg-white text-black font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0">
                    {step.id}
                  </span>
                  <span className="text-sm sm:text-[15px] whitespace-nowrap">
                    {step.label}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="bg-[#333333] rounded-[14px] px-7 sm:px-10 lg:px-12 py-10 sm:py-12 min-h-[210px] flex flex-col justify-center text-left border-0">
            <h3 className="text-2xl sm:text-[26px] font-bold text-[#00CE44] tracking-tight mb-3">
              {PROCESS_STEPS[activeStep].title}
            </h3>
            <p className="text-white/90 text-sm sm:text-base leading-relaxed font-normal max-w-5xl">
              {PROCESS_STEPS[activeStep].desc}
            </p>
          </div>
        </div>
      </section>

      {/* 8. Stats / Metrics Bar */}
      <section className="py-14 sm:py-16 bg-[#202020] border-y border-white/10">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
            {STATS.map((stat) => {
              const Icon = stat.Icon
              return (
                <div key={stat.label} className="flex flex-col items-center justify-center">
                  <div className="w-11 h-11 mb-3 flex items-center justify-center">
                    <Icon className="w-9 h-9 text-[#00CE44]" />
                  </div>
                  <div className="text-[22px] sm:text-[26px] font-bold text-[#00CE44] leading-tight mb-1.5">
                    {stat.value}
                  </div>
                  <div className="text-white text-sm sm:text-[15px] font-medium">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 9. Case Studies Carousel (Homepage Style) */}
      <CaseStudies heading="Web Development Services Proven by Successful Projects" />

      {/* 10. Diverse Industries */}
      <section className="py-16 sm:py-20 bg-[#151515]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white text-center tracking-tight leading-[1.2] mb-12">
            Custom Web Development Services For Diverse Industries
          </h2>

          <div className="flex flex-wrap justify-center gap-5 max-w-6xl mx-auto">
            {DIVERSE_INDUSTRIES.map((ind) => (
              <Link
                key={ind.name}
                to={ind.to}
                className="w-[calc(50%-10px)] sm:w-[calc(33.333%-14px)] lg:w-[calc(20%-16px)] bg-[#1e1f23] hover:border-[#00CE44] border border-white/10 rounded-[14px] p-6 flex flex-col items-center justify-center text-center transition-colors"
              >
                <img
                  src={ind.icon}
                  alt={ind.name}
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 object-contain mb-3 select-none"
                />
                <h3 className="text-white font-semibold text-sm sm:text-base">{ind.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Why Choose Inceptives Digital */}
      <section className="py-16 sm:py-24 bg-[#000000]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.2] mb-4">
              Why Choose Inceptives Digital as Your Web Development Company?
            </h2>
            <p className="text-white/85 text-[15px] sm:text-base leading-relaxed font-normal">
              Selecting a web development company is a critical precursor to building a strong and future-proof online identity. At Inceptives Digital, we value the definition of &ldquo;solution.&rdquo; We build solutions with the right technical expertise, modern design, and business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((card) => (
              <div
                key={card.title}
                className="bg-[#222222] border border-white/10 rounded-[16px] p-7"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#00CE44] mb-3">{card.title}</h3>
                <p className="text-white/85 text-sm leading-relaxed font-normal">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Flexible Web Development Service Costs (Horizontal Slider with Arrows) */}
      <section className="py-16 sm:py-24 bg-[#1d1d1d]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.2] max-w-3xl">
              Our Flexible <span className="text-[#00CE44]">Web Development</span> Service Costs
            </h2>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollPricing('prev')}
                aria-label="Previous pricing tier"
                className="w-11 h-11 rounded-full border border-white/25 bg-[#151515] hover:border-[#00CE44] hover:text-[#00CE44] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollPricing('next')}
                aria-label="Next pricing tier"
                className="w-11 h-11 rounded-full border border-white/25 bg-[#151515] hover:border-[#00CE44] hover:text-[#00CE44] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={pricingCarouselRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {PRICING_TIERS.map((tier) => {
              const features = tier.included.split(/,\s*(?:and\s+)?/i)
              return (
                <div
                  key={tier.title}
                  className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start shrink-0 p-8 sm:p-9 rounded-[20px] bg-[#242424] text-left flex flex-col justify-start border-0 shadow-none"
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-white pb-5 mb-5 border-b border-white/25">
                    {tier.title}
                  </h3>

                  <div className="pb-5 mb-5 border-b border-white/25">
                    <div className="text-lg sm:text-xl lg:text-[22px] font-bold text-[#00CE44] tracking-tight">
                      {tier.cost}
                    </div>
                  </div>

                  <div className="pb-5 mb-5 border-b border-white/25">
                    <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                      Best For: <span className="font-normal text-white/85">{tier.bestFor}</span>
                    </h4>
                  </div>

                  <ul className="space-y-2.5 text-white/90 text-xs sm:text-sm leading-relaxed">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00CE44] mt-2 shrink-0" />
                        <span>{feat.charAt(0).toUpperCase() + feat.slice(1)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 13. Mid CTA */}
      <section className="py-16 sm:py-20 bg-[#000000]">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.2] mb-4">
                Join 70+ Businesses Already Growing With Us!
              </h2>
              <p className="text-white/85 text-[15px] sm:text-base leading-relaxed mb-7 max-w-xl font-normal">
                The sooner you start, the sooner you scale. Let’s kick off your project this week and put your business growth in motion.
              </p>
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[#00CE44] hover:bg-[#00b53c] text-black font-semibold text-sm transition-colors"
              >
                Get A Free Quote
              </Link>
            </div>
            <div className="lg:col-span-6 flex justify-center">
              <img
                src={ctaMockupImg}
                alt="Web Development Project Showcase"
                loading="lazy"
                decoding="async"
                className="w-full max-w-[520px] h-auto object-contain rounded-lg select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ Section */}
      <FAQSection
        faqs={WEB_DEV_FAQS}
        heading="Common Questions Regarding Web Development Company"
        bgClass="bg-[#1d1d1d]"
      />
    </div>
  )
}
