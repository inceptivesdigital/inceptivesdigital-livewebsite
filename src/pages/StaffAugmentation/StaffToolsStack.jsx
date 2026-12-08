import StandardTechStack from '../../components/StandardTechStack'
import { TECH_LOGOS } from '../../utils/techLogoSvg'
import toolPlatform1 from './assets/tool-platform-1.webp'
import toolPlatform2 from './assets/tool-platform-2.webp'
import toolPlatform3 from './assets/tool-platform-3.webp'
import toolPlatform4 from './assets/tool-platform-4.webp'
import toolSalesforce from './assets/tool-salesforce.webp'
import toolAzure from './assets/tech-azure.webp'
import toolPlatform7 from './assets/tool-platform-7.webp'
import toolGcp from './assets/tool-gcp.webp'
import toolPlatform9 from './assets/tool-platform-9.webp'
import toolAws from './assets/tool-aws.webp'
import toolRails from './assets/tool-rails.webp'
import toolPlatform14 from './assets/tool-platform-14.webp'
import techFirebase from './assets/tech-firebase.webp'

const CATEGORIES = [
  {
    name: 'Platforms',
    items: [
      { name: 'Android', img: toolPlatform1 },
      { name: 'iOS', img: toolPlatform2 },
      { name: 'React Native', img: toolPlatform3 },
      { name: 'Flutter', img: toolPlatform4 },
      { name: 'Salesforce', img: toolSalesforce },
      { name: 'Microsoft Azure', img: toolAzure },
      { name: 'Docker', img: toolPlatform7 },
      { name: 'Google Cloud', img: toolGcp },
      { name: 'Kubernetes', img: toolPlatform9 },
      { name: 'AWS', img: toolAws },
      { name: 'Node.js', img: TECH_LOGOS.nodejs },
      { name: 'Ruby on Rails', img: toolRails },
      { name: 'Kotlin', img: TECH_LOGOS.kotlin },
      { name: 'GitHub', img: toolPlatform14 },
    ],
  },
  {
    name: 'Programming Language',
    items: [
      { name: 'JavaScript', img: TECH_LOGOS.javascript },
      { name: 'TypeScript', img: TECH_LOGOS.typescript },
      { name: 'Python', img: TECH_LOGOS.python },
      { name: 'Java', img: TECH_LOGOS.java },
      { name: 'Swift', img: TECH_LOGOS.swift },
      { name: 'Kotlin', img: TECH_LOGOS.kotlin },
      { name: 'Golang', img: TECH_LOGOS.golang },
      { name: 'C++', img: TECH_LOGOS.cpp },
      { name: '.NET', img: TECH_LOGOS.dotnet },
      { name: 'Node.js', img: TECH_LOGOS.nodejs },
    ],
  },
  {
    name: 'Database & Reporting',
    items: [
      { name: 'PostgreSQL', img: '/assets/mobile-app/postgreSQL.jpg' },
      { name: 'MongoDB', img: '/assets/mobile-app/mongoDB.jpg' },
      { name: 'MySQL', img: '/assets/mobile-app/mySql.jpg' },
      { name: 'Redis', img: '/assets/mobile-app/redis.jpg' },
      { name: 'Firebase', img: techFirebase },
      { name: 'GraphQL', img: '/assets/mobile-app/graphQL.jpg' },
      { name: 'Google Analytics', img: '/assets/mobile-app/google-analytics.jpg' },
      { name: 'AWS', img: toolAws },
      { name: 'Google Cloud', img: toolGcp },
      { name: 'Microsoft Azure', img: toolAzure },
    ],
  },
]

export default function StaffToolsStack() {
  return (
    <StandardTechStack
      heading={
        <>
          Modern Tools <span className="text-[#00CE44]">We Use!</span>
        </>
      }
      categories={CATEGORIES}
    />
  )
}
