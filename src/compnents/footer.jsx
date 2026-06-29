import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Send, Check, Mail, Phone, MapPin } from 'lucide-react'
import { useApp } from '../context/AppContext'

// Custom social SVG components since Lucide React deprecated brand logos
const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.133-1.347a9.92 9.92 0 0 0 4.877 1.282h.004c5.505 0 9.989-4.478 9.99-9.984A9.97 9.97 0 0 0 12.012 2zm5.735 14.17c-.244.688-1.21 1.25-1.656 1.298-.445.048-.992.083-1.624-.12a7.35 7.35 0 0 1-3.69-2.28 8.04 8.04 0 0 1-2.217-3.924c-.11-.53-.414-2.584.904-3.924.31-.31.688-.381.904-.381h.624c.188 0 .38.007.547.387.188.428.647 1.57.708 1.696.06.126.104.27.02.434-.084.164-.127.27-.253.418-.126.148-.27.33-.387.447-.13.13-.266.27-.113.53a5.24 5.24 0 0 0 1.956 1.706c.642.348 1.157.568 1.578.718.324.116.595.05.816-.18.29-.304.815-.947.968-1.272.152-.325.297-.27.502-.194.204.076 1.306.616 1.53.727.223.111.372.166.427.262.055.096.055.55-.189 1.238z" />
  </svg>
)

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
  </svg>
)

export default function Footer() {
  const { subscribeNewsletter } = useApp()
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [subscribed, setSubscribed] = useState(false)

  // Debounced auto-submit when a valid email format is entered
  useEffect(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (emailRegex.test(email)) {
      const timer = setTimeout(() => {
        const subscribe = async () => {
          setSubmitting(true)
          const success = subscribeNewsletter(email)
          setSubmitting(false)
          if (success) {
            setEmail('')
            setSubscribed(true)
            setTimeout(() => setSubscribed(false), 3000)
          }
        }
        subscribe()
      }, 1200) // 1.2 second pause after finishing typing auto-submits
      return () => clearTimeout(timer)
    }
  }, [email, subscribeNewsletter])

  const handleSubscribe = async (e) => {
    if (e) e.preventDefault()
    if (submitting) return

    setSubmitting(true)
    const success = subscribeNewsletter(email)
    setSubmitting(false)
    if (success) {
      setEmail('')
      setSubscribed(true)
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  const columns = [
    {
      title: 'Services',
      links: [
        { name: 'AI Agents & Chatbots', path: '/services' },
        { name: 'Workflow Automation', path: '/services' },
        { name: 'Custom ML Development', path: '/services' },
        { name: 'Tech Consulting', path: '/services' },
        { name: 'UI/UX Design', path: '/services' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '/about' },
        { name: 'Case Studies', path: '/case-studies' },
        { name: 'Careers', path: '/about' },
        { name: 'Blog', path: '/' },
        { name: 'Contact', path: '/contact' }
      ]
    },
    {
      title: 'Industries',
      links: [
        { name: 'Healthcare', path: '/' },
        { name: 'Finance & Fintech', path: '/' },
        { name: 'Manufacturing', path: '/' },
        { name: 'Retail & E-commerce', path: '/' },
        { name: 'Logistics & Supply', path: '/' }
      ]
    }
  ]

  const socialLinks = [
    { name: 'Telegram', icon: <Send className="h-4 w-4" />, url: 'https://t.me/Nitinjangra844', hoverColor: 'hover:text-blue-500 hover:border-blue-500/30' },
    { name: 'WhatsApp', icon: <WhatsAppIcon className="h-4 w-4" />, url: 'https://wa.me/981278383', hoverColor: 'hover:text-green-500 hover:border-green-500/30' },
    { name: 'Instagram', icon: <InstagramIcon className="h-4.5 w-4.5" />, url: 'https://www.instagram.com/nitin_jangra844?utm_source=qr&igsh=aWoxNmhkNmR0dmJj', hoverColor: 'hover:text-pink-500 hover:border-pink-500/30' },
    { name: 'Facebook', icon: <FacebookIcon className="h-4 w-4" />, url: 'https://www.facebook.com/share/1PVxv1qD9n/', hoverColor: 'hover:text-blue-600 hover:border-blue-600/30' }
  ]


  const handleLogoClick = (e) => {
    if (window.location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="w-full border-t border-gray-200/50 bg-[#F5F5F7]/60 transition-colors duration-300 py-16 dark:border-gray-800/40 dark:bg-[#0E0E10]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">

          {/* BRAND COLUMN */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link to="/" onClick={handleLogoClick} className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-white font-extrabold text-sm transition-transform duration-300 dark:bg-white dark:text-black">
                T
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                TechSite
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              Building the future of intelligent enterprise. We design, build, and deploy high-performance custom AI systems and workflow automations.
            </p>

            {/* Social Media Link Buttons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 transition-all dark:border-gray-800 dark:bg-[#121214] dark:text-gray-400 ${social.hoverColor} dark:${social.hoverColor}`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Newsletter Subscription Form */}
            <form onSubmit={handleSubscribe} className="mt-2 max-w-sm">
              <label htmlFor="footer-email" className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-2">
                Subscribe to our newsletter
              </label>
              <div className="relative flex items-center">
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-gray-300 bg-white px-4 py-2.5 pr-12 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-[#121214] dark:text-white dark:placeholder-gray-500 dark:focus:border-white dark:focus:ring-white"
                  required
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#121214] text-white hover:bg-black transition-colors disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-gray-150"
                  aria-label="Subscribe"
                >
                  {subscribed ? <Check className="h-4.5 w-4.5 text-green-400 dark:text-green-600" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
            </form>
          </div>

          {/* DYNAMIC NAVIGATION COLUMNS */}
          {columns.map((column, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-955 dark:text-white">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-500 hover:text-black transition-colors duration-200 dark:text-gray-400 dark:hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CONTACT & OFFICE DETAILS COLUMN */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-955 dark:text-white">
              Contact Us
            </h3>

            <ul className="flex flex-col gap-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
              <li>
                <button
                  onClick={() => window.open('https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1745.4228964189306!2d75.60532214133556!3d28.96229799613935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDU3JzQ0LjMiTiA3NcKwMzYnMjIuOCJF!5e0!3m2!1sen!2sin!4v1782060015595!5m2!1sen!2sin', '_blank')}
                  className="flex gap-2 items-start text-left hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
                >
                  <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-455 shrink-0 mt-0.5" />
                  <span className="leading-tight">
                    shop.no 30,
                    <br /> Azad Nagar
                    <br />
                    Hisar, Haryana (125005)
                  </span>
                </button>
              </li>

              <li className="flex gap-2 items-center">
                <Phone className="h-4 w-4 text-orange-600 dark:text-orange-455 shrink-0" />
                <a href="tel:+919812781383" className="hover:text-orange-600 transition-colors">
                  +91 9812781383
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="h-4 w-4 text-orange-600 dark:text-orange-455 shrink-0" />
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=teachsite.gmail.com" target='_blank' className="hover:text-orange-600 transition-colors">
                  Teachsite.io
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-16 border-t border-gray-200/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 dark:border-gray-800/40">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()}{' '}
            <Link to="/rights" className="hover:text-black dark:hover:text-white transition-colors underline decoration-dotted">
              TechSite. All rights reserved.
            </Link>
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-gray-400 hover:text-black transition-colors dark:text-gray-500 dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-gray-400 hover:text-black transition-colors dark:text-gray-500 dark:hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
