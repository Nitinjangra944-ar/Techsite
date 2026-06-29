import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function BookingModal() {
  const { isBookingModalOpen, closeBookingModal, addInquiry } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'AI Agents & Chatbots',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    const success = addInquiry(formData)
    setSubmitting(false)
    if (success) {
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        company: '',
        service: 'AI Agents & Chatbots',
        message: ''
      })
      setTimeout(() => {
        setSubmitted(false)
        closeBookingModal()
      }, 2500)
    }
  }

  const services = [
    'AI Agents & Chatbots',
    'Workflow Automation',
    'Custom ML Development',
    'Tech Consulting',
    'Other'
  ]

  return (
    <AnimatePresence>
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBookingModal}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm dark:bg-black/60"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl z-10 dark:bg-[#121214] dark:border-gray-800"
          >
            {/* Close Button */}
            <button
              onClick={closeBookingModal}
              className="absolute right-4 top-4 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-900 focus:outline-none dark:hover:bg-gray-800 dark:hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center text-center py-10 gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 border border-green-200 text-green-600 shadow-sm dark:bg-green-950/20 dark:border-green-900/50 dark:text-green-400">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-950 dark:text-white">Inquiry Received!</h3>
                <p className="text-sm text-gray-500 font-medium dark:text-gray-450">
                  We have saved your request and will contact you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <div>
                <h2 className="text-xl font-bold text-gray-950 dark:text-white mb-1">Book a Consultation</h2>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mb-6">
                  Provide brief details, and we'll prepare custom concepts for your call.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="modal-name" className="text-xxs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                      Full Name *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-950 focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-650 dark:focus:border-white dark:focus:ring-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="modal-email" className="text-xxs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                      Work Email *
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      placeholder="e.g. sarah@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-950 focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-650 dark:focus:border-white dark:focus:ring-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="modal-company" className="text-xxs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                        Company Name
                      </label>
                      <input
                        id="modal-company"
                        type="text"
                        placeholder="e.g. Acme Corp"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-950 focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-650 dark:focus:border-white dark:focus:ring-white"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="modal-service" className="text-xxs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                        Service Focus
                      </label>
                      <select
                        id="modal-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-950 bg-white focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:focus:border-white dark:focus:ring-white"
                      >
                        {services.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="modal-message" className="text-xxs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                      Message / Notes *
                    </label>
                    <textarea
                      id="modal-message"
                      required
                      rows={3}
                      placeholder="Briefly describe what you'd like to automate or build..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-950 focus:border-black focus:outline-none focus:ring-1 focus:ring-black resize-none dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-white dark:placeholder-gray-650 dark:focus:border-white dark:focus:ring-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#121214] py-3 text-sm font-semibold text-white transition-all hover:bg-black disabled:opacity-50 active:scale-98 mt-2 dark:bg-white dark:text-black dark:hover:bg-gray-100"
                  >
                    {submitting ? 'Submitting...' : 'Confirm Consultation Booking'}
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
