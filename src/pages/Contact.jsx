import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { Mail, Clock, Send, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const { addInquiry } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    industry: '',
    service: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.industry) {
      alert('Please select your industry.')
      return
    }

    if (!formData.service) {
      alert('Please select a service interest.')
      return
    }

    setSubmitting(true)
    const success = addInquiry(formData)
    setSubmitting(false)
    if (success) {
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        company: '',
        industry: '',
        service: '',
        message: ''
      })
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  const industries = [
    'Healthcare AI',
    'Manufacturing',
    'Legal Tech',
    'E-commerce & Retail',
    'Finance & Fintech',
    'Logistics & Supply Chain',
    'Education',
    'Govtech & Defense',
    'Other'
  ]

  const services = [
    'AI Agents & Chatbots',
    'Workflow Automation',
    'Custom ML Development',
    'Tech Consulting',
    'Other'
  ]

  return (
    <div className="w-full bg-[#F9F9FB] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 dark:bg-[#0B0B0C] dark:text-gray-100">
      <div className="mx-auto max-w-5xl">
        
        {/* HERO HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-405 block mb-3"
          >
            Get in touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl md:text-5xl mb-4 dark:text-white"
          >
            Let's build something <br />
            intelligent together
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-gray-550 dark:text-gray-400"
          >
            Tell us about your AI, automation, or software project. Free 30-minute consultation.
          </motion.p>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5 items-start">
          
          {/* LEFT COLUMN: CONTACT DETAILS & NEXT STEPS */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 md:col-span-2"
          >
            {/* Email detail */}
            <div className="flex gap-4 items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 border border-gray-250/30 dark:bg-gray-800 dark:border-gray-700/50">
                <Mail className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-950 dark:text-white">
                  Email
                </h4>
                <a
                  href="mailto:hello@techsite.ai"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 transition-colors font-medium"
                >
                  hello@techsite.ai
                </a>
              </div>
            </div>

            {/* Response time detail */}
            <div className="flex gap-4 items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 border border-gray-255/30 dark:bg-gray-800 dark:border-gray-700/50">
                <Clock className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-955 dark:text-white">
                  Response Time
                </h4>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                  Within 24 hours
                </span>
              </div>
            </div>

            {/* What happens next? card */}
            <div className="rounded-3xl border border-gray-200/50 bg-[#EFEFEF]/30 p-6 backdrop-blur-sm dark:bg-[#18181B]/30 dark:border-gray-800/50">
              <h3 className="text-sm font-bold text-gray-950 dark:text-white mb-4">
                What happens next?
              </h3>
              <ol className="flex flex-col gap-3.5 text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-405 list-decimal list-inside pl-1">
                <li className="pl-1 leading-normal">
                  <span className="text-gray-650 dark:text-gray-300">We review your project details</span>
                </li>
                <li className="pl-1 leading-normal">
                  <span className="text-gray-650 dark:text-gray-300">Free 30-min discovery call within 48 hours</span>
                </li>
                <li className="pl-1 leading-normal">
                  <span className="text-gray-650 dark:text-gray-300">Detailed proposal with timeline & pricing</span>
                </li>
                <li className="pl-1 leading-normal">
                  <span className="text-gray-650 dark:text-gray-300">Project kickoff within 1 week of approval</span>
                </li>
              </ol>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-gray-200/50 bg-[#EFEFEF]/30 p-8 shadow-sm backdrop-blur-sm md:col-span-3 dark:bg-[#18181B]/35 dark:border-gray-800/60"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-20 gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 border border-green-200 text-green-600 shadow-sm dark:bg-green-950/20 dark:border-green-900/50 dark:text-green-400">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-950 dark:text-white">Thank you!</h3>
                <p className="max-w-md text-sm leading-relaxed text-gray-500 dark:text-gray-400 font-medium">
                  Your inquiry has been successfully received. We will schedule your free 30-minute discovery call shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                {/* Full name & Email grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="rounded-lg border border-gray-350 bg-white/70 px-4 py-2.5 text-sm text-gray-950 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-650 dark:focus:border-white dark:focus:ring-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="rounded-lg border border-gray-350 bg-white/70 px-4 py-2.5 text-sm text-gray-955 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-650 dark:focus:border-white dark:focus:ring-white"
                    />
                  </div>
                </div>

                {/* Company & Industry grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                      Company
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Acme Inc."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="rounded-lg border border-gray-350 bg-white/70 px-4 py-2.5 text-sm text-gray-955 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-655 dark:focus:border-white dark:focus:ring-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="industry" className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                      Industry
                    </label>
                    <select
                      id="industry"
                      required
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="rounded-lg border border-gray-350 bg-white/70 px-4 py-2.5 text-sm text-gray-955 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:focus:border-white"
                    >
                      <option value="" disabled>Select industry...</option>
                      {industries.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Service Interest */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                    Service Interest *
                  </label>
                  <select
                    id="service"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="rounded-lg border border-gray-350 bg-white/70 px-4 py-2.5 text-sm text-gray-955 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:focus:border-white"
                  >
                    <option value="" disabled>Select a service...</option>
                    {services.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Project Details (Textarea) */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    required
                    maxLength={500}
                    rows={4}
                    placeholder="Describe your project, goals, timeline, and budget..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="rounded-lg border border-gray-355 bg-white/70 px-4 py-2.5 text-sm text-gray-955 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black resize-none dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-650 dark:focus:border-white dark:focus:ring-white"
                  />
                  
                  {/* Dynamic character counter */}
                  <div className="flex justify-between items-center text-xxs font-bold uppercase tracking-wider text-gray-400 mt-1 dark:text-gray-500">
                    <span>
                      {formData.message.length > 0 && `${500 - formData.message.length} chars remaining`}
                    </span>
                    <span>Max 500 characters</span>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-1.5 rounded-full bg-[#121214] py-3.5 text-sm font-semibold text-white transition-all hover:bg-black hover:shadow-lg disabled:opacity-50 active:scale-98 dark:bg-white dark:text-black dark:hover:bg-gray-100"
                >
                  {submitting ? 'Submitting...' : 'Send Message'}
                  <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
