import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cpu, Shuffle, Zap, Target } from 'lucide-react'
import { useApp } from '../context/AppContext'

// Motion reveal variants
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

export default function About() {
  const { openBookingModal } = useApp()

  const approachCards = [
    {
      icon: <Cpu className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
      title: 'AI-Native Engineering',
      desc: 'Artificial intelligence is not an afterthought — it is the foundation of every solution we architect. We leverage large language models, machine learning, computer vision, and predictive analytics from day one.'
    },
    {
      icon: <Shuffle className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
      title: 'Automation-First Mindset',
      desc: 'We identify and eliminate manual processes through intelligent automation — connecting CRMs, ERPs, APIs, and custom pipelines into seamless, self-running workflows that save thousands of hours.'
    },
    {
      icon: <Zap className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
      title: 'Speed Without Compromise',
      desc: 'Our agile methodology delivers production-ready AI solutions in weeks, not months. We maintain rigorous engineering standards across testing, security, and performance — at startup velocity.'
    },
    {
      icon: <Target className="h-5 w-5 text-gray-700 dark:text-gray-300" />,
      title: 'Sector-Specific Expertise',
      desc: 'We do not build generic solutions. Our team brings deep domain knowledge across healthcare, fintech, automation, manufacturing intelligence, and e-commerce personalization.'
    }
  ]

  const teamMembers = [
    {
      initials: 'AK',
      name: 'Alex Kim',
      role: 'CEO & AI Architect',
      bio: '15 years in AI/ML. Former lead AI enterprise Architect. Specialized in LLM deployment and RAG architectures.'
    },
    {
      initials: 'PS',
      name: 'Priya Sharma',
      role: 'COO & Platform Lead',
      bio: '12 years building SaaS platforms. Expert in cloud-native architectures, MLOps, and scalable AI infrastructure.'
    },
    {
      initials: 'JC',
      name: 'James Chen',
      role: 'Head of Automation',
      bio: '10 years in process automation. n8n and Make specialist. Designed 200+ enterprise automation pipelines.'
    },
    {
      initials: 'MS',
      name: 'Maria Santos',
      role: 'Design Director',
      bio: 'UX leader with background in human-computer interaction. Creates AI interfaces that are beautiful, intuitive, and accessible.'
    }
  ]

  return (
    <div className="w-full bg-[#F9F9FB] text-gray-900 transition-colors duration-300 overflow-x-hidden dark:bg-[#0B0B0C] dark:text-gray-100">
      
      {/* 1. HERO HEADER SECTION */}
      <section className="relative flex flex-col items-center justify-center pt-24 pb-20 px-4 text-center sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 block"
        >
          About Us
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl md:text-6xl max-w-4xl leading-tight dark:text-white"
        >
          We engineer intelligent <br />
          digital ecosystems
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 max-w-3xl text-base sm:text-lg text-gray-500 leading-relaxed font-normal dark:text-gray-400"
        >
          TechSite is an AI-first technology agency founded on the belief that artificial intelligence and intelligent automation should be accessible, practical, and transformative — not just hype.
        </motion.p>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="border-t border-gray-200/50 py-20 px-4 sm:px-6 lg:px-8 dark:border-gray-800/40">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-1"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white">
              Our story
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 flex flex-col gap-6 text-sm sm:text-base text-gray-500 leading-relaxed font-medium dark:text-gray-400"
          >
            <p>
              Founded by AI engineers and automation specialists who grew frustrated with agencies that talked about AI but could not actually build it — TechSite was created to bridge the gap between AI ambition and production-ready reality.
            </p>
            <p>
              Over the past decade, we have delivered 150+ AI and automation projects for startups, SMEs, and Fortune 500 enterprises across healthcare, finance, manufacturing, e-commerce, logistics, and government.
            </p>
            <p>
              We do not just consult. We architect, build, deploy, and maintain — providing end-to-end AI solutions from concept through continuous optimization. Our team combines deep machine learning expertise, full-stack engineering, and sector-specific domain knowledge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. OUR APPROACH SECTION */}
      <section className="border-t border-gray-200/50 py-20 px-4 sm:px-6 lg:px-8 dark:border-gray-800/40">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-2">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white">
              Our approach
            </h2>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {approachCards.map((card, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="flex flex-col gap-4 rounded-2xl border border-gray-200/50 bg-[#EFEFEF]/30 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-white hover:border-gray-300 hover:shadow-md dark:border-gray-800/50 dark:bg-[#18181B]/30 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-700 dark:hover:shadow-black/5 group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-gray-200/50 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:bg-[#1C1C1E] dark:border-gray-800/50">
                  {card.icon}
                </div>
                <h3 className="text-base font-bold text-gray-950 dark:text-white">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 font-medium">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. MEET THE TEAM SECTION */}
      <section className="border-t border-gray-200/50 py-20 px-4 sm:px-6 lg:px-8 dark:border-gray-800/40">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-2">
              Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white">
              Meet the team
            </h2>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="flex flex-col gap-4 rounded-2xl border border-gray-200/50 bg-[#EFEFEF]/30 p-6 shadow-sm backdrop-blur-sm hover:bg-white hover:border-gray-300 hover:shadow-md transition-all duration-300 dark:border-gray-800/50 dark:bg-[#18181B]/30 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-700 dark:hover:shadow-black/5"
              >
                {/* Initials Avatar */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200/70 text-gray-700 font-bold text-sm tracking-wide border border-gray-300/30 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700/50">
                  {member.initials}
                </div>
                
                <div>
                  <h3 className="text-base font-bold text-gray-950 dark:text-white">
                    {member.name}
                  </h3>
                  <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-0.5 block">
                    {member.role}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400 font-medium mt-2">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. CAREERS CTA SECTION */}
      <section className="bg-gray-200/40 py-20 px-4 text-center sm:px-6 lg:px-8 border-t border-b border-gray-200/50 dark:bg-[#121214]/40 dark:border-gray-800/50">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white"
          >
            Want to join the team?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed font-normal dark:text-gray-400"
          >
            We are always looking for talented AI engineers, automation specialists, and designers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121214] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-black hover:shadow-md active:scale-98 dark:bg-white dark:text-black dark:hover:bg-gray-100"
            >
              Get in Touch
              <motion.span className="transition-transform duration-200 group-hover:translate-x-1">→</motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
