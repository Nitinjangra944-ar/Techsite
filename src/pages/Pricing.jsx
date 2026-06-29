import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import { useApp } from '../context/AppContext'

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

export default function Pricing() {
  const { openBookingModal } = useApp()
  const [billingCycle, setBillingCycle] = useState('Monthly Retainer') // Options: 'Project-Based' | 'Monthly Retainer'

  const tiers = [
    {
      name: 'Starter',
      prices: {
        'Monthly Retainer': { amount: '$3500', period: '/ month' },
        'Project-Based': { amount: '$5000', period: '/ project' }
      },
      desc: 'For startups and small teams beginning their AI and automation journey.',
      features: [
        'AI Strategy Consultation',
        '1 AI Integration (Chatbot or Agent)',
        'Basic Workflow Automation',
        '2 Weeks Delivery',
        'Email Support',
        '1 Revision Round'
      ],
      cta: 'Get Started',
      highlighted: false
    },
    {
      name: 'Growth',
      prices: {
        'Monthly Retainer': { amount: '$10500', period: '/ month' },
        'Project-Based': { amount: '$15000', period: '/ project' }
      },
      desc: 'For growing businesses ready to scale with intelligent automation and AI.',
      features: [
        'Comprehensive AI Strategy',
        'Up to 3 AI Integrations',
        'Advanced Workflow Automation',
        'Custom AI Application',
        'Priority Support',
        '3 Revision Rounds',
        'Analytics Dashboard',
        'Team Training'
      ],
      cta: 'Start Growing',
      highlighted: true
    },
    {
      name: 'Enterprise',
      prices: {
        'Monthly Retainer': { amount: 'Custom', period: '' },
        'Project-Based': { amount: 'Custom', period: '' }
      },
      desc: 'For organizations requiring full-scale digital transformation with dedicated resources.',
      features: [
        'Enterprise AI Roadmap',
        'Unlimited AI Integrations',
        'Full Automation Suite',
        'Dedicated Engineering Team',
        '24/7 Premium Support',
        'Custom SLA',
        'Security Compliance',
        'Ongoing Optimization',
        'Executive Reporting'
      ],
      cta: 'Contact Us',
      highlighted: false
    }
  ]

  const faqs = [
    {
      q: 'What is included in a typical project?',
      a: 'Every project includes discovery, architecture design, development, testing, deployment, and a support period. We provide detailed documentation, team training, and ongoing optimization recommendations.'
    },
    {
      q: 'Do you offer monthly retainers?',
      a: 'Yes. For ongoing development, maintenance, and optimization, we offer monthly retainer plans with dedicated engineering hours, priority support, and quarterly strategy reviews.'
    },
    {
      q: 'How do you handle data security?',
      a: 'We follow enterprise security best practices including encryption at rest and in transit, SOC 2 compliance, and strict access controls. We sign NDAs and can work within your security framework.'
    }
  ]

  return (
    <div className="w-full bg-[#F9F9FB] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 dark:bg-[#0B0B0C] dark:text-gray-100">
      <div className="mx-auto max-w-6xl">

        {/* HERO HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-3">
            Pricing
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl md:text-5xl mb-4 dark:text-white">
            Simple, transparent <br />
            AI & automation pricing
          </h1>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400">
            Every project is scoped precisely — no hidden fees, no surprises. AI agent development, workflow automation, custom software.
          </p>
        </div>

        {/* INTERACTIVE BILLING TOGGLE */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex rounded-full bg-gray-150/70 p-1 dark:bg-gray-800/80">
            {['Project-Based', 'Monthly Retainer'].map((cycle) => (
              <button
                key={cycle}
                onClick={() => setBillingCycle(cycle)}
                className={`rounded-full px-5 py-2 text-xs font-bold tracking-wide transition-all ${billingCycle === cycle
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
              >
                {cycle}
              </button>
            ))}
          </div>
        </div>

        {/* PRICING TIERS GRID */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-24"
        >
          {tiers.map((tier, idx) => {
            const currentPrice = tier.prices[billingCycle]

            return (
              <motion.div
                key={tier.name}
                variants={fadeInUp}
                className={`rounded-3xl border p-8 shadow-sm flex flex-col justify-between relative transition-all duration-300 ${tier.highlighted
                    ? 'border-gray-900 bg-white ring-1 ring-gray-900 dark:border-gray-100 dark:bg-[#121214] dark:ring-gray-100/50'
                    : 'border-gray-250 bg-white/70 backdrop-blur-sm dark:border-gray-800 dark:bg-[#121214]/60'
                  }`}
              >
                <div>
                  {tier.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-black text-white dark:bg-white dark:text-black px-4 py-1 text-xxs font-extrabold uppercase tracking-widest shadow-sm">
                      Most Popular
                    </span>
                  )}

                  <h3 className="text-lg font-bold text-gray-955 dark:text-white">
                    {tier.name}
                  </h3>
                  <p className="text-xs sm:text-sm mt-3 text-gray-400 dark:text-gray-500 font-medium leading-relaxed">
                    {tier.desc}
                  </p>

                  {/* Dynamic Price Toggle */}
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight text-gray-950 dark:text-white transition-all">
                      {currentPrice.amount}
                    </span>
                    <span className="text-xs font-semibold text-gray-400 dark:text-gray-505">
                      {currentPrice.period}
                    </span>
                  </div>

                  <hr className="my-6 border-gray-100 dark:border-gray-800/80" />

                  <ul className="flex flex-col gap-3">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex gap-2.5 items-start text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-300">
                        <Check className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={openBookingModal}
                  className={`mt-8 w-full rounded-xl py-3 text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-98 ${tier.highlighted
                      ? 'bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-gray-100'
                      : tier.name === 'Enterprise'
                        ? 'bg-gray-400/90 text-gray-800 hover:bg-gray-400 dark:bg-gray-700/80 dark:text-gray-250 dark:hover:bg-gray-700 dark:hover:text-white'
                        : 'bg-gray-350/80 text-gray-800 hover:bg-gray-350 dark:bg-gray-800 dark:text-gray-250 dark:hover:bg-gray-750 dark:hover:text-white'
                    }`}
                >
                  {tier.cta}
                </button>
              </motion.div>
            )
          })}
        </motion.div>

        {/* COMMON QUESTIONS (FAQ) SECTION */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white">
              Common questions
            </h2>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            className="flex flex-col gap-6"
          >
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="rounded-2xl border border-gray-200/50 bg-[#EFEFEF]/30 p-6 shadow-sm backdrop-blur-sm dark:bg-[#18181B]/30 dark:border-gray-800/50"
              >
                <h3 className="text-sm sm:text-base font-bold text-gray-950 dark:text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-gray-500 dark:text-gray-405 font-medium">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* BOTTOM CTA: NEED A CUSTOM SOLUTION */}
        <section className="bg-gray-200/40 py-20 px-4 text-center sm:px-6 lg:px-8 border-t border-b border-gray-200/50 dark:bg-[#121214]/40 dark:border-gray-800/50 rounded-3xl">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white">
              Need a custom solution?
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed font-normal dark:text-gray-400">
              Enterprise pricing, dedicated teams, custom SLAs — let's scope your project together.
            </p>

            <div className="mt-8">
              <Link to='/contact' 
                className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121214] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-black hover:shadow-md active:scale-98 dark:bg-white dark:text-black dark:hover:bg-gray-100"
              >
                Book a Consultation
                <motion.span className="transition-transform duration-200 group-hover:translate-x-1">→</motion.span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
