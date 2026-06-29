import React from 'react'
import {
  FileText,
  ShieldCheck,
  Lock,
  Scale,
  AlertTriangle,
  Copyright
} from 'lucide-react'

const policies = [
  {
    icon: FileText,
    title: '1. Information We Collect',
    description:
      'We collect name, email, company, and project requirements when you fill in our consultation form. We also collect email addresses for newsletters.',
  },
  {
    icon: ShieldCheck,
    title: '2. How We Use Data',
    description:
      'Data is exclusively used to contact you regarding your projects, prepare proposal scopes, provide customer assistance, or dispatch auto-submitted newsletters.',
  },
  {
    icon: Lock,
    title: '3. Security & Storage',
    description:
      'We implement industry-standard security measures including database encryption, secure connection layers, and access limits to safeguard your business specifications.',
  },
  {
    icon: Scale,
    title: '4. Third-Party Sharing',
    description:
      'We do not sell, trade, rent, or lease your personal identification or company project details to external marketing agencies or third parties.',
  },
  {
    icon: AlertTriangle,
    title: '5. Cookies & Local Storage',
    description:
      'We use local storage keys to store your interface layout preferences (such as light vs. dark theme toggle selections) to deliver a consistent experience.',
  },
]

export default function Policy() {
  return (
    <div className="w-full bg-[#F9F9FB] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 dark:bg-[#0B0B0C] dark:text-gray-100">
      <div className="mx-auto max-w-6xl">

        {/* HERO HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-3">
            Legal Information
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-955 sm:text-4xl md:text-5xl mb-4 dark:text-white">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-gray-550 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Your privacy is highly important to us. Learn about our collection, usage, and safety measures regarding your personal and corporate data.
          </p>
        </div>

        {/* POLICIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {policies.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex flex-col rounded-3xl border border-gray-200/50 bg-[#EFEFEF]/30 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-white hover:border-gray-300 dark:border-gray-800/50 dark:bg-[#18181B]/30 dark:hover:bg-[#1C1C1E] dark:hover:border-gray-750 dark:hover:shadow-black/5"
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200/50 shadow-sm flex items-center justify-center mb-6 dark:bg-[#1C1C1E] dark:border-gray-800/50">
                  <Icon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                </div>

                <h3 className="text-lg font-bold tracking-tight text-gray-955 dark:text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed text-gray-555 dark:text-gray-400 font-medium">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* BOTTOM CONFIRMATION BOX */}
        <div className="mt-20 max-w-5xl mx-auto rounded-3xl border border-gray-200/50 bg-gray-200/40 p-8 sm:p-10 text-center dark:bg-[#121214]/40 dark:border-gray-800/50">
          <Copyright className="mx-auto h-8 w-8 text-gray-955 dark:text-white mb-4" />

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-955 dark:text-white">
            TechSite Privacy Policy
          </h3>

          <p className="mt-4 text-xs sm:text-sm text-gray-550 leading-relaxed max-w-4xl mx-auto font-medium dark:text-gray-400">
            We review our data security practices regularly to adapt to new legal guidelines and encryption updates. If you have any inquiries regarding data protection, deletions, or newsletter removal, please email hello@techsite.ai.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-gray-300 bg-white/70 px-6 py-2.5 text-xs font-bold text-gray-650 dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-400 shadow-sm">
            Last Updated: June 2026
          </div>
        </div>

      </div>
    </div>
  )
}
