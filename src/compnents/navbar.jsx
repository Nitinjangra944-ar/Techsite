import React, { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { openBookingModal, theme, toggleTheme } = useApp()
  const navigate = useNavigate()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'About', path: '/about' },
    { name: 'Pricing', path: '/pricing' }
  ]

  const handleLogoClick = (e) => {
    if (window.location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/40 bg-white/75 backdrop-blur-md transition-colors duration-300 dark:border-gray-800/40 dark:bg-[#0B0B0C]/75">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* LOGO SECTION */}
        <Link to="/" onClick={handleLogoClick} className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white font-extrabold text-xl tracking-wider transition-colors duration-300 group-hover:scale-105 dark:bg-white dark:text-black">
            T
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-black transition-colors dark:text-white dark:group-hover:text-gray-200">
            TechSite
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 ${isActive
                  ? 'bg-gray-100/90 text-gray-950 shadow-sm dark:bg-gray-800 dark:text-white'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/60 dark:hover:text-gray-200'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP CTA & THEME TOGGLE */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-[#121214] dark:text-gray-300 dark:hover:bg-gray-900 active:scale-95 cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-orange-500 fill-orange-500/20" />
            ) : (
              <Moon className="h-5 w-5 text-gray-650" />
            )}
          </button>

          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#121214] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-100 hover:shadow-lg active:scale-98"
          >
            Get in touch
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none dark:text-gray-450 dark:hover:bg-gray-800 dark:hover:text-white"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-20 z-40 bg-black/20 backdrop-blur-sm md:hidden"
            />

            {/* Menu container */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 top-20 z-50 overflow-hidden bg-white px-6 py-8 shadow-xl border-b border-gray-100 dark:bg-[#0B0B0C] dark:border-gray-800 md:hidden flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-base font-semibold px-4 py-3 rounded-xl transition-all ${isActive
                        ? 'bg-gray-100 text-gray-950 dark:bg-gray-800 dark:text-white'
                        : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-white'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>

              {/* Mobile theme toggle row */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50/80 dark:bg-[#121214]/50 border border-gray-100 dark:border-gray-800 rounded-xl">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-gray-250 text-gray-700 dark:border-gray-800 dark:bg-[#1C1C1E] dark:text-gray-300"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4.5 w-4.5 text-orange-400 fill-orange-500/10" />
                  ) : (
                    <Moon className="h-4.5 w-4.5 text-gray-600" />
                  )}
                </button>
              </div>

              <hr className="border-gray-100 dark:border-gray-800" />

              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#121214] py-3 text-base font-semibold text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-100"
              >
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
