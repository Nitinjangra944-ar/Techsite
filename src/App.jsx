import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './compnents/navbar'
import Footer from './compnents/footer'
import ScrollToTop from './compnents/ScrollToTop'
import Home from './pages/Home'
import Services from './pages/Services'
import CaseStudies from './pages/CaseStudies'
import About from './pages/About'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact'
import Rights from './pages/Rights/Rights'
import Terms from './pages/Rights/Terms'
import Policy from './pages/Rights/Policy'
import BookingModal from './compnents/BookingModal'
import Toast from './compnents/Toast'

export default function App() {  
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="flex min-h-screen flex-col bg-[#F9F9FB] font-sans antialiased selection:bg-orange-100 selection:text-orange-600">
          {/* Automatically reset scroll position on path change */}
          <ScrollToTop />

          {/* Header Navigation */}
          <Navbar />

          {/* Main Content Area */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/about" element={<About />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/rights" element={<Rights />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Policy />} />
            </Routes>
          </main>

          {/* Footer Navigation */}
          <Footer />

          {/* Global Dialog Modal Trigger */}
          <BookingModal />

          {/* Global Alert Notification Toasts */}
          <Toast />
        </div>
      </AppProvider>
    </BrowserRouter>
  )
}
