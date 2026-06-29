import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { Check, ArrowRight } from 'lucide-react'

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

export default function CaseStudies() {
  const { openBookingModal } = useApp()
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = [
    'All',
    'Healthcare AI',
    'Manufacturing',
    'Legal Tech',
    'E-commerce & Retail',
    'Finance & Fintech',
    'Logistics & Supply Chain'
  ]

  const cases = [
    {
      category: 'Healthcare AI',
      title: 'AI Customer Support for MedTech',
      subtitle: 'Built an AI-powered customer support system handling 70% of inbound inquiries — 60% faster response, 4.7 CSAT.',
      challenge: 'A leading medical technology company struggled with 2,000+ monthly support tickets and 48-hour average response times.',
      solution: 'Deployed a custom RAG-based AI support agent integrated with their knowledge base, CRM, and ticketing system — trained on 50,000+ historical cases.',
      results: [
        '60% reduction in response time',
        'CSAT increased from 2.8 to 4.7',
        '70% of inquiries resolved autonomously',
        '$400k annual savings'
      ],
      tags: ['RAG', 'LLM', 'Customer Support', 'Healthcare']
    },
    {
      category: 'Manufacturing',
      title: 'Manufacturing Workflow Automation',
      subtitle: 'Automated 40+ manual workflows across production, inventory, and logistics — saving 160 hours per week.',
      challenge: 'A mid-size manufacturer had fragmented processes across 6 different systems, requiring manual data entry and cross-referencing.',
      solution: 'Built an n8n-powered automation layer connecting ERP, MES, and logistics APIs with intelligent routing, validation, and exception handling.',
      results: [
        '40+ workflows automated',
        '160 hours saved weekly',
        '99.7% data accuracy',
        '3-month ROI'
      ],
      tags: ['n8n', 'Automation', 'ERP', 'Manufacturing']
    },
    {
      category: 'Legal Tech',
      title: 'Legal Document Analysis RAG',
      subtitle: 'Developed a RAG application reducing legal document review time by 80% while improving accuracy.',
      challenge: 'A law firm needed to process 5,000+ pages of case documents weekly — manual review was slow and error-prone.',
      solution: 'Built a custom RAG pipeline with semantic chunking, embedding-based retrieval, and LLM-powered summarization for legal documents.',
      results: [
        '80% reduction in review time',
        '98% accuracy on key clause detection',
        '1,000+ documents processed daily',
        '5x case capacity'
      ],
      tags: ['RAG', 'Document AI', 'Legal Tech', 'LLM']
    },
    {
      category: 'E-commerce & Retail',
      title: 'AI Voice Agent for Retail',
      subtitle: 'Deployed an AI voice agent handling 70% of inbound customer calls with indistinguishable human quality.',
      challenge: 'A retail chain received 10,000+ monthly calls across order status, returns, and product inquiries — overwhelming their support team.',
      solution: 'Built a multi-turn conversational voice AI with real-time inventory integration, order management, and sentiment-aware escalation.',
      results: [
        '70% call deflection',
        '40% reduction in support costs',
        '4.6/5 customer satisfaction',
        'Sub-2 second response time'
      ],
      tags: ['Voice AI', 'Conversational AI', 'Retail', 'Customer Experience']
    },
    {
      category: 'Finance & Fintech',
      title: 'Fraud Detection ML for Fintech',
      subtitle: 'Developed a real-time fraud detection model reducing false positives by 45% and saving $2M annually.',
      challenge: 'A fintech platform experienced 12% false positive rate on fraud detection, blocking legitimate transactions and frustrating users.',
      solution: 'Trained a custom ensemble ML model combining gradient boosting, graph neural networks, and real-time feature engineering.',
      results: [
        '45% fewer false positives',
        '$2M annual fraud savings',
        '99.9% detection accuracy',
        'Real-time <50ms inference'
      ],
      tags: ['Machine Learning', 'Fraud Detection', 'Fintech', 'Real-Time AI']
    },
    {
      category: 'Logistics & Supply Chain',
      title: 'Supply Chain Route Optimization',
      subtitle: 'Built an AI-powered route optimization system reducing fuel costs by 22% and delivery times by 18%.',
      challenge: 'A logistics company with 500+ vehicles needed to optimize multi-stop routes considering traffic, weather, and delivery windows.',
      solution: 'Developed a reinforcement learning-based optimization engine integrated with real-time traffic data, GPS tracking, and warehouse management.',
      results: [
        '22% fuel cost reduction',
        '18% faster deliveries',
        '98% on-time delivery rate',
        '30% fewer vehicles needed'
      ],
      tags: ['Optimization', 'Reinforcement Learning', 'Logistics', 'Supply Chain']
    }
  ]

  const filteredCases = activeFilter === 'All'
    ? cases
    : cases.filter((c) => c.category === activeFilter)

  return (
    <div className="w-full bg-[#F9F9FB] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 dark:bg-[#0B0B0C] dark:text-gray-100">
      <div className="mx-auto max-w-6xl">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-3">
            Case Studies
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl md:text-5xl mb-4 dark:text-white">
            Real AI solutions, <br />
            measurable results
          </h1>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400">
            Explore our portfolio of AI agent deployments, automation pipelines, and custom machine learning solutions across industries.
          </p>
        </div>

        {/* INTERACTIVE FILTERS */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16 max-w-5xl mx-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4.5 py-2 text-xs font-bold tracking-wide transition-all ${
                activeFilter === filter
                  ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                  : 'bg-gray-150/70 text-gray-600 hover:bg-gray-200 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:bg-gray-700/80'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* CASE STUDIES GRID */}
        <motion.div
          layout
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCases.map((cs) => (
              <motion.div
                layout
                key={cs.title}
                variants={fadeInUp}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col rounded-3xl border border-gray-200/50 bg-[#EFEFEF]/35 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-white hover:border-gray-300 dark:border-gray-800/50 dark:bg-[#18181B]/35 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-700 dark:hover:shadow-black/5 justify-between"
              >
                <div className="flex flex-col gap-5">
                  <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider block">
                    {cs.category}
                  </span>
                  
                  <div className="flex flex-col gap-2">
                    <h2 className="text-xl font-bold tracking-tight text-gray-950 dark:text-white">
                      {cs.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-gray-400 font-medium dark:text-gray-500">
                      {cs.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 mt-1 text-sm">
                    <p className="leading-relaxed">
                      <span className="font-bold text-gray-950 dark:text-white">Challenge: </span>
                      <span className="text-gray-500 dark:text-gray-400 font-medium">{cs.challenge}</span>
                    </p>
                    <p className="leading-relaxed">
                      <span className="font-bold text-gray-950 dark:text-white">Solution: </span>
                      <span className="text-gray-500 dark:text-gray-400 font-medium">{cs.solution}</span>
                    </p>
                  </div>

                  <div className="border-t border-gray-200/50 pt-4 mt-2 dark:border-gray-800/40">
                    <h4 className="text-xxs font-bold uppercase tracking-wider text-gray-950 dark:text-white mb-3">
                      Key Results
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {cs.results.map((res, rIdx) => (
                        <div key={rIdx} className="flex gap-2 items-start">
                          <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                          <span>{res}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-8 pt-4 border-t border-gray-200/50 dark:border-gray-800/40">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100/90 text-gray-650 px-3 py-1 text-xs font-semibold dark:bg-gray-800 dark:text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA BANNER */}
        <section className="bg-gray-200/40 py-20 px-4 text-center sm:px-6 lg:px-8 border-t border-b border-gray-200/50 dark:bg-[#121214]/40 dark:border-gray-800/50 mt-24 rounded-3xl">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white"
            >
              Want results like these?
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed font-normal dark:text-gray-400"
            >
              Let's discuss how AI and automation can transform your business operations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8"
            >
              <Link
                to='/contact'
                className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121214] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-black hover:shadow-md active:scale-98 dark:bg-white dark:text-black dark:hover:bg-gray-100"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </section>

      </div>
    </div>
  )
}
