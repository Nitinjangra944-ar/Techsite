import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import {
  Syringe,
  TrendingUp,
  Cpu,
  ShoppingBag,
  Truck,
  Scale,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Bot,
  Shuffle,
  Binary,
  Star
} from 'lucide-react'

// Motion Variants for scroll animation reveals
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const cardHover = {
  hover: {
    y: -8,
    shadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    transition: { duration: 0.3, ease: 'easeInOut' }
  }
}

export default function Home() {
  const { openBookingModal } = useApp()

  // Sector Solutions data
  const sectors = [
    {
      icon: <Syringe className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
      title: 'Healthcare',
      description: 'Patient care management, diagnostic assistance, and HIPAA compliance automation.'
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
      title: 'Finance & Fintech',
      description: 'Fraud detection systems, risk assessment engines, and algorithmic trading models.'
    },
    {
      icon: <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
      title: 'Manufacturing',
      description: 'Predictive maintenance planning, real-time quality control, and supply chain logistics.'
    },
    {
      icon: <ShoppingBag className="h-5 w-5 text-rose-600 dark:text-rose-400" />,
      title: 'Retail & E-commerce',
      description: 'Personalized recommendations, inventory forecasting, and AI customer support bots.'
    },
    {
      icon: <Truck className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
      title: 'Logistics & Supply',
      description: 'Real-time route optimization, inventory management, and shipping updates.'
    },
    {
      icon: <Scale className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
      title: 'Legaltech',
      description: 'Smart contract analysis, document review, and automated legal research.'
    },
    {
      icon: <GraduationCap className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />,
      title: 'Education',
      description: 'Adaptive learning platforms, grading assistance tools, and admin automation.'
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-red-600 dark:text-red-400" />,
      title: 'Govtech & Defense',
      description: 'Smart city integration, data security protocols, and public service automations.'
    }
  ]

  // Services data
  const services = [
    {
      icon: <Bot className="h-8 w-8 text-black dark:text-white" />,
      title: 'AI Agents & Chatbots',
      description: 'Automate customer support, lead generation, and internal knowledge base search with custom conversational agents.',
      tags: ['NLP', 'LLMs', 'RAG', 'Conversational AI'],
      path: '/services'
    },
    {
      icon: <Shuffle className="h-8 w-8 text-black dark:text-white" />,
      title: 'Workflow Automation',
      description: 'Connect your existing systems and automate repetitive tasks using AI, saving thousands of hours and reducing errors.',
      tags: ['APIs', 'Zapier', 'Make', 'n8n', 'Custom Integration'],
      path: '/services'
    },
    {
      icon: <Binary className="h-8 w-8 text-black dark:text-white" />,
      title: 'Custom ML Development',
      description: 'Predict customer behavior, analyze complex data, and automate decision-making with custom machine learning models built for your business.',
      tags: ['Machine Learning', 'Python', 'Predictive Analytics'],
      path: '/services'
    }
  ]

  // Testimonials data
  const testimonials = [
    {
      stars: 5,
      quote: 'TechSite transformed our operations with their AI automation. We saved over 40% of our manual processing time within the first month.',
      name: 'Sarah Jenkins',
      role: 'CTO, Global Logistics'
    },
    {
      stars: 5,
      quote: 'The predictive analysis model they built for our retail business has improved our inventory turnover by 25%. A true game-changer!',
      name: 'Marcus Vance',
      role: 'VP of Operations, RetailCorp'
    },
    {
      stars: 5,
      quote: 'Their team designed and built custom LLM agents that integrate perfectly into our legal compliance workflows. Superb engineering.',
      name: 'Emily Roberts',
      role: 'General Counsel, FinTech Group'
    }
  ]

  return (
    <div className="w-full bg-[#F9F9FB] text-gray-900 transition-colors duration-300 overflow-x-hidden dark:bg-[#0B0B0C] dark:text-gray-100">
      
      {/* 1. HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center pt-24 pb-20 px-4 text-center sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/50 px-4.5 py-1.5 text-xs font-semibold text-orange-600 shadow-sm mb-8 dark:bg-orange-950/20 dark:border-orange-900/30 dark:text-orange-400"
        >
          <span>✨</span> #1 AI Solutions Agency
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl md:text-6xl max-w-4xl leading-tight dark:text-white"
        >
          Intelligent software, <br />
          <span className="text-gray-900 dark:text-gray-250">automation & AI</span> <br />
          <span className="text-gray-400 font-bold dark:text-gray-500">for modern enterprises</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-gray-500 leading-relaxed font-normal dark:text-gray-400"
        >
          We design and build AI agents, workflow automation, custom machine learning solutions, and intelligent applications for healthcare, finance, manufacturing, and e-commerce.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            to="/contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121214] px-7 py-3.5 text-base font-semibold text-white transition-all hover:bg-black hover:shadow-lg dark:bg-white dark:text-black dark:hover:bg-gray-100 hover:shadow-black/10 active:scale-98"
          >
            Start Your Project
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          
          <Link
            to="/case-studies"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-7 py-3.5 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 hover:text-black dark:border-gray-800 dark:bg-[#121214] dark:text-gray-300 dark:hover:bg-gray-900 active:scale-98 shadow-sm"
          >
            Explore Case Studies
          </Link>
        </motion.div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="border-t border-gray-200/50 bg-[#F5F5F7]/30 py-12 dark:border-gray-800/40 dark:bg-[#0E0E10]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center"
          >
            {[
              { val: '150+', label: 'Projects Delivered' },
              { val: '50+', label: 'Enterprise Clients' },
              { val: '98%', label: 'Client Retention' },
              { val: '12+', label: 'Years of Experience' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="flex flex-col gap-1.5"
              >
                <span className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl dark:text-white">
                  {stat.val}
                </span>
                <span className="text-xs sm:text-sm font-medium text-gray-400 dark:text-gray-500">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. SECTOR-SPECIFIC SOLUTIONS SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400 block mb-3"
          >
            Industry Specialization
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl mb-4 dark:text-white"
          >
            Sector-specific AI solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-gray-500 dark:text-gray-400"
          >
            We provide tailored AI services for various industries, delivering solutions that are secure, compliant, and highly optimized.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {sectors.map((sector, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover="hover"
              Variants={cardHover}
              className="flex flex-col gap-4 rounded-2xl border border-gray-200/50 bg-[#EFEFEF]/30 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-gray-300 hover:bg-white dark:border-gray-800/50 dark:bg-[#18181B]/30 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-700 cursor-default group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-200/50 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:bg-[#1C1C1E] dark:border-gray-800/50">
                {sector.icon}
              </div>
              <h3 className="text-base font-bold text-gray-950 dark:text-white">
                {sector.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-450 font-medium">
                {sector.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. WHAT WE CAN DO FOR YOU (CORE SERVICES) SECTION */}
      <section className="border-t border-gray-200/50 bg-[#F5F5F7]/30 py-24 px-4 sm:px-6 lg:px-8 dark:border-gray-800/40 dark:bg-[#0E0E10]/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400 block mb-3"
            >
              What we can do for you
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl mb-4 dark:text-white"
            >
              AI, automation & intelligent software
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-lg text-gray-500 dark:text-gray-400"
            >
              From conversational AI agents to complex workflow automation — we build next-generation intelligent solutions.
            </motion.p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
          >
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="flex flex-col rounded-3xl border border-gray-200/50 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:border-gray-300 dark:border-gray-800/50 dark:bg-[#121214] dark:hover:border-gray-700 flex-1 justify-between group"
              >
                <div>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 group-hover:scale-105 transition-transform dark:bg-[#18181B] dark:border-gray-800">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-950 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 mb-6 font-medium">
                    {service.description}
                  </p>
                  
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-full bg-gray-100/90 text-gray-600 px-3 py-1 text-xs font-semibold dark:bg-gray-800 dark:text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={service.path}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-gray-900 dark:text-gray-200 group-hover:text-orange-655 dark:group-hover:text-orange-500 transition-colors"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-16 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-950 hover:text-orange-600 dark:text-white dark:hover:text-orange-400 transition-colors group"
            >
              View all our services
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TRUSTED BY INDUSTRY LEADERS (REVIEWS) SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400 block mb-3"
          >
            Client Reviews
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl dark:text-white"
          >
            Trusted by industry leaders
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="flex flex-col gap-5 rounded-2xl border border-gray-200/50 bg-[#EFEFEF]/30 p-8 shadow-sm backdrop-blur-sm hover:bg-white hover:border-gray-300 dark:border-gray-800/50 dark:bg-[#18181B]/30 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-700 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 text-orange-500">
                {[...Array(test.stars)].map((_, sIdx) => (
                  <Star key={sIdx} className="h-4.5 w-4.5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              
              <p className="text-sm leading-relaxed text-gray-705 italic font-medium dark:text-gray-300">
                "{test.quote}"
              </p>

              <div>
                <h4 className="text-sm font-bold text-gray-950 dark:text-white">
                  {test.name}
                </h4>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mt-0.5">
                  {test.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 6. READY TO BUILD SOMETHING INTELLIGENT (CTA BANNER) */}
      <section className="bg-gray-200/40 py-24 px-4 text-center sm:px-6 lg:px-8 border-t border-b border-gray-200/50 dark:bg-[#121214]/40 dark:border-gray-800/50">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl md:text-5xl dark:text-white"
          >
            Ready to build something intelligent?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-gray-500 leading-relaxed font-normal dark:text-gray-400"
          >
            Let's schedule a call to see how automation and AI can drive growth in your business.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              to="/contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121214] px-7 py-3.5 text-base font-semibold text-white transition-all hover:bg-black hover:shadow-lg dark:bg-white dark:text-black dark:hover:bg-gray-100 hover:shadow-black/10 active:scale-98"
            >
              Book a consultation
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/case-studies"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-7 py-3.5 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 hover:text-black dark:border-gray-800 dark:bg-[#121214] dark:text-gray-300 dark:hover:bg-gray-900 active:scale-98 shadow-sm"
            >
              View Case Studies
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
