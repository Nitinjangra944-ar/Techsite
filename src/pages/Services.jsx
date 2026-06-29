import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import {
  MessageSquare,
  PhoneCall,
  Sparkles,
  Search,
  Shuffle,
  Database,
  TrendingUp,
  Users,
  Cpu,
  Globe,
  Code,
  BarChart3,
  ArrowRight
} from 'lucide-react'

// Motion reveal variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
}

export default function Services() {
  const { openBookingModal } = useApp()

  const serviceGroups = [
    {
      title: 'AI Agents & Intelligent Automation',
      cards: [
        {
          title: 'AI Customer Support Agent',
          icon: <MessageSquare className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Custom customer support agent autonomously resolving 70%+ of customer support tickets, integrating with your ticketing platform.',
          tags: ['LLM', 'RAG', 'Conversational AI', 'Customer Support', 'Omnichannel']
        },
        {
          title: 'AI Voice Agent',
          icon: <PhoneCall className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Autonomous voice agents trained to conduct multi-turn phone calls to schedule appointments, handle sales calls, or answer support requests.',
          tags: ['Voice AI', 'Speech-To-Text', 'Text-To-Speech', 'Conversational AI']
        },
        {
          title: 'AI Assistant & Co-pilot',
          icon: <Sparkles className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Internal AI co-pilots trained on company knowledge bases, databases, and documents to support employees and automate daily tasks.',
          tags: ['AI Agent', 'Internal Tooling', 'RAG', 'Internal Base']
        },
        {
          title: 'RAG Applications',
          icon: <Search className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Retrieval Augmented Generation pipelines querying, indexing and summarizing PDF files and database data in real-time.',
          tags: ['RAG', 'Vector DB', 'embeddings', 'Data Querying']
        }
      ]
    },
    {
      title: 'Workflow & Process Automation',
      cards: [
        {
          title: 'Business Process Automation',
          icon: <Shuffle className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'End-to-end automation of manual workflows: invoice processing, candidate vetting, data entry, and reports generation.',
          tags: ['n8n', 'Make', 'Zapier', 'Workflow Automation', 'Pipelines']
        },
        {
          title: 'CRM & ERP Automation',
          icon: <Database className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Intelligent automations syncing your CRM and ERP systems, lead routing, customer onboarding, data syncing, and database updates.',
          tags: ['Salesforce', 'HubSpot', 'SAP', 'Odoo']
        },
        {
          title: 'Lead & Marketing Automation',
          icon: <TrendingUp className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Automated workflows for lead generation, nurturing, scoring, and follow-ups across email, SMS, and messaging platforms.',
          tags: ['Marketing', 'Email Automation', 'Campaigns', 'Analytics']
        },
        {
          title: 'HR & Admin Automation',
          icon: <Users className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Automated employee onboarding, document processing, leave management, and employee self-service portals.',
          tags: ['HR Tech', 'Onboarding', 'Leave Mgmt', 'Employee Portal']
        }
      ]
    },
    {
      title: 'Custom AI & Software Development',
      cards: [
        {
          title: 'Custom AI Application',
          icon: <Cpu className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Custom web applications with native AI integration: image processing, document analysis, predictive models, and dashboard reporting.',
          tags: ['Machine Learning', 'Computer Vision', 'NLP', 'Full-Stack AI']
        },
        {
          title: 'SaaS Development',
          icon: <Globe className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'End-to-end SaaS development: database structure, billing setups, UI/UX designs, and backend integrations.',
          tags: ['React', 'Node.js', 'Vite', 'Tailwind CSS']
        },
        {
          title: 'API Development & Integration',
          icon: <Code className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Custom API development and third-party integrations connecting your internal software systems.',
          tags: ['REST', 'GraphQL', 'Microservices', 'System Integration']
        },
        {
          title: 'Analytics Dashboard',
          icon: <BarChart3 className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
          desc: 'Real-time analytics dashboard with interactive data charting, user roles, export options, and reporting.',
          tags: ['Chart.js', 'Recharts', 'Data Visualization', 'JSON']
        }
      ]
    }
  ]

  const industryExpertise = [
    { title: 'Healthcare AI', desc: 'Clinical data structuring, HIPAA compliance checks, and patient diagnostics co-pilots.' },
    { title: 'Finance & Fintech', desc: 'Risk assessment engine development, transaction security, and fraud audits.' },
    { title: 'Manufacturing', desc: 'Real-time quality analysis, predictive parts servicing, and assembly line routing.' },
    { title: 'E-commerce & Retail', desc: 'Personalized recommendation algorithms, cart checkout workflows, and user scoring.' },
    { title: 'Logistics & Supply Chain', desc: 'Intelligent multi-stop delivery planning, GPS tracking, and inventory audits.' },
    { title: 'Real Estate Tech', desc: 'Automated valuation models, market trend analysis, and document indexing.' }
  ]

  return (
    <div className="w-full bg-[#F9F9FB] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 dark:bg-[#0B0B0C] dark:text-gray-100 animate-fadeIn">
      <div className="mx-auto max-w-5xl">

        {/* HERO HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-3">
            Our Services
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl md:text-5xl mb-4 dark:text-white">
            AI agents, automation <br />
            & intelligent software
          </h1>
          <p className="text-base sm:text-lg text-gray-550 dark:text-gray-400">
            We design and build custom machine learning models, autonomous AI agents, and RAG systems to streamline workflows, cut costs, and unlock intelligence from enterprise data.
          </p>
        </div>

        {/* CORE SERVICE GROUPS */}
        <div className="flex flex-col gap-20">
          {serviceGroups.map((group, gIdx) => (
            <div key={group.title} className="flex flex-col">

              {/* Group Title Section */}
              <div className="mb-8 border-t border-gray-205 dark:border-gray-800 pt-6">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-950 dark:text-white">
                  {group.title}
                </h2>
              </div>

              {/* Cards Grid */}
              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: '-50px' }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {group.cards.map((card, cIdx) => (
                  <motion.div
                    key={card.title}
                    variants={fadeInUp}
                    className="flex flex-col justify-between rounded-2xl border border-gray-200/50 bg-[#EFEFEF]/30 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-white hover:border-gray-300 dark:border-gray-800/50 dark:bg-[#18181B]/30 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-700 dark:hover:shadow-black/5"
                  >
                    <div className="flex flex-col gap-4">
                      {/* Icon */}
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-200/50 shadow-sm dark:bg-[#1C1C1E] dark:border-gray-800/50">
                        {card.icon}
                      </div>

                      {/* Header */}
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-base font-bold text-gray-950 dark:text-white">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm leading-relaxed text-gray-500 dark:text-gray-400 font-medium">
                          {card.desc}
                        </p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-gray-200/50 dark:border-gray-800/40">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-gray-100/90 text-gray-650 px-2.5 py-1 text-xxs font-bold dark:bg-gray-800 dark:text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        {/* SECTOR SPECIFIC EXPERTISE */}
        <section className="py-20 border-t border-gray-200/50 dark:border-gray-800/40 mt-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-3">
              Industry Experience
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white mb-3">
              Sector-specific AI expertise
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
              We design and build custom machine learning solutions for various industries.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {industryExpertise.map((ind, idx) => (
              <motion.div
                key={ind.title}
                variants={fadeInUp}
                className="rounded-2xl border border-gray-200/50 bg-[#EFEFEF]/30 p-6 shadow-sm backdrop-blur-sm hover:bg-white hover:border-gray-300 dark:border-gray-800/50 dark:bg-[#18181B]/30 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-700 dark:hover:shadow-black/5 transition-all duration-300 flex flex-col gap-2"
              >
                <h3 className="text-sm font-bold text-gray-955 dark:text-white">
                  {ind.title}
                </h3>
                <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400 font-medium">
                  {ind.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* BOTTOM CTA: NOT SURE WHAT YOU NEED? */}
        <section className="bg-gray-200/40 py-20 px-4 text-center sm:px-6 lg:px-8 border-t border-b border-gray-200/50 dark:bg-[#121214]/40 dark:border-gray-800/50 rounded-3xl">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white">
              Not sure what you need?
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed font-normal dark:text-gray-400">
              Book a free 15-minute consultation to discuss your project requirements and explore options.
            </p>

            <div className="mt-8">
              <Link
                to='/contact'
                className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121214] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-black hover:shadow-md active:scale-98 dark:bg-white dark:text-black dark:hover:bg-gray-100"
              >
                Book Free Assessment
                <motion.span className="transition-transform duration-200 group-hover:translate-x-1">→</motion.span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
