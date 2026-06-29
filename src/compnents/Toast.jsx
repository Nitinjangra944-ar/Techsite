import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertCircle, AlertTriangle, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Toast() {
  const { toast, triggerToast } = useApp()

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    error: <AlertCircle className="h-5 w-5 text-red-500" />,
    warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />
  }

  const borders = {
    success: 'border-green-200 bg-green-50/90 text-green-800 dark:border-green-950/40 dark:bg-green-950/80 dark:text-green-300',
    error: 'border-red-200 bg-red-50/90 text-red-800 dark:border-red-950/40 dark:bg-red-950/80 dark:text-red-300',
    warning: 'border-yellow-200 bg-yellow-50/90 text-yellow-800 dark:border-yellow-950/40 dark:bg-yellow-950/80 dark:text-yellow-300'
  }

  const handleDismiss = () => {
    // Overwrite toast state by triggering empty message
    triggerToast('', null)
  }

  return (
    <div className="fixed bottom-5 right-5 z-55 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toast.message && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md ${
              borders[toast.type] || 'border-gray-200 bg-white/90 text-gray-800'
            }`}
          >
            <div className="shrink-0">
              {icons[toast.type]}
            </div>
            
            <div className="flex-1 text-xs sm:text-sm font-semibold leading-snug">
              {toast.message}
            </div>

            <button
              onClick={handleDismiss}
              className="shrink-0 rounded-full p-0.5 text-gray-400 hover:bg-black/5 hover:text-gray-700 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
