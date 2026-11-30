import { Link } from 'react-router-dom'
import FAQSection from '../../../../components/FAQSection'

const faqs = [
  {
    q: 'What is blockchain app development?',
    a: 'Blockchain app development involves creating applications that use blockchain networks, smart contracts, and decentralized infrastructure to enable secure transactions, digital ownership, transparency, and automated processes.',
  },
  {
    q: 'How much does blockchain app development cost?',
    a: 'The cost of blockchain app development depends on factors such as product complexity, blockchain network selection, smart contract requirements, integrations, security needs, and scalability goals. A basic blockchain application may start around $40,000, while advanced platforms with multi-chain functionality and enterprise requirements require a larger investment.',
  },
  {
    q: 'What types of blockchain applications do you build?',
    a: 'We build various blockchain applications, including DApps, DeFi platforms, NFT marketplaces, crypto wallets, tokenized ecosystems, smart contract-based solutions, and enterprise blockchain systems.',
  },
  {
    q: 'Which blockchain platforms do you work with?',
    a: 'We work with multiple blockchain ecosystems, including Ethereum, Polygon, Solana, Hyperledger, Avalanche, BNB Chain, and other networks based on the specific requirements of the product.',
  },
  {
    q: 'Do you develop smart contracts?',
    a: 'Yes. We design and develop smart contracts for applications such as DeFi platforms, NFT ecosystems, tokenized products, and decentralized applications with a focus on security, efficiency, and reliability.',
  },
  {
    q: 'Can you help decide if blockchain is right for our product?',
    a: 'Yes. We evaluate your business model, user needs, and technical requirements to determine whether blockchain creates meaningful value for your product before development begins.',
  },
  {
    q: 'How long does it take to build a blockchain application?',
    a: (
      <>
        Development timelines depend on product complexity, supported networks, features, integrations, and testing requirements. A focused blockchain{' '}
        <Link
          to="/mvp-development"
          className="text-[#00CE44] underline hover:opacity-80 transition-opacity"
        >
          MVP development
        </Link>{' '}
        may take a few months, while larger ecosystems require additional development time.
      </>
    ),
  },
  {
    q: 'Do you provide post-launch blockchain app support?',
    a: 'Yes. We provide ongoing monitoring, optimization, upgrades, and technical support to help blockchain applications remain secure, scalable, and aligned with evolving business requirements.',
  },
]

export default function BlockchainFAQs() {
  return (
    <FAQSection
      faqs={faqs}
      heading={
        <>
          FAQs About Our{' '}
          <span className="text-[#00CE44]">Blockchain App Development Services</span>
        </>
      }
    />
  )
}
