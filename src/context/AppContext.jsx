import { createContext, useState, useContext, useEffect } from 'react'

// Create AppContext
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [inquiries, setInquiries] = useState([])
  const [newsletterEmails, setNewsletterEmails] = useState([])
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [toast, setToast] = useState({ message: '', type: null, id: null })
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
    return 'light'
  })

  // Synchronize theme with HTML document element class
  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  // Trigger auto-dismissible toast notifications
  const triggerToast = (message, type = 'success') => {
    const id = Date.now()
    setToast({ message, type, id })
  }

  // Clear toast when id matches after time
  useEffect(() => {
    if (toast.id) {
      const timer = setTimeout(() => {
        setToast({ message: '', type: null, id: null })
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [toast.id])

  // Subscribe to Newsletter
  const subscribeNewsletter = (email) => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      triggerToast('Please enter a valid email address.', 'error')
      return false
    }

    if (newsletterEmails.includes(email.toLowerCase())) {
      triggerToast('This email is already subscribed!', 'warning')
      return false
    }

    setNewsletterEmails((prev) => [...prev, email.toLowerCase()])
    triggerToast('Thank you for subscribing to our newsletter!', 'success')
    return true
  }

  // Add inquiry / consultation request
  const addInquiry = (inquiryData) => {
    const { name, email, message } = inquiryData
    
    if (!name || !email || !message) {
      triggerToast('Please fill in all required fields.', 'error')
      return false
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      triggerToast('Please enter a valid email address.', 'error')
      return false
    }

    const newInquiry = {
      ...inquiryData,
      id: Date.now(),
      date: new Date().toISOString()
    }

    setInquiries((prev) => [...prev, newInquiry])
    triggerToast('Inquiry submitted successfully! We will get back to you shortly.', 'success')
    setIsBookingModalOpen(false) // Auto-close modal if open
    return true
  }

  const openBookingModal = () => setIsBookingModalOpen(true)
  const closeBookingModal = () => setIsBookingModalOpen(false)

  return (
    <AppContext.Provider
      value={{
        inquiries,
        newsletterEmails,
        isBookingModalOpen,
        toast,
        theme,
        triggerToast,
        subscribeNewsletter,
        addInquiry,
        openBookingModal,
        closeBookingModal,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

// Custom hook to consume AppContext
// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
