import React from 'react'
import {
  Scale,
  ShieldCheck,
  Lock,
  AlertTriangle,
  FileText,
  Copyright
} from 'lucide-react'

const terms = [
  {
    icon: Scale,
    title: '1. Acceptance of Terms',
    description:
      'By accessing and using the services, website, or software solutions provided by TechSite, you agree to be bound by these Terms of Service. If you do not agree, please do not access our services.',
  },
  {
    icon: ShieldCheck,
    title: '2. User License & Access',
    description:
      'We grant you a temporary, non-exclusive, non-transferable license to access our platform for business evaluations. This license does not include any resale, commercial reuse, or mining of our data.',
  },
  {
    icon: Lock,
    title: '3. Proprietary Systems',
    description:
      'All proprietary AI algorithms, custom source code models, databases, workflow layouts, and graphic components remain the sole intellectual property of TechSite. Reverse engineering is strictly prohibited.',
  },
  {
    icon: AlertTriangle,
    title: '4. Limitation of Liability',
    description:
      'TechSite services are provided on an "as-is" basis. We make no representations or warranties regarding uptime. In no event shall we be liable for lost profits, data losses, or business interruptions.',
  },
  {
    icon: FileText,
    title: '5. Governing Law',
    description:
      'These Terms of Service are governed by and construed in accordance with applicable state and federal laws. Any legal disputes arising from these terms will be resolved in designated local courts.',
  },
]

export default function Terms() {
  return (
    <div className="w-full bg-[#F9F9FB] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 dark:bg-[#0B0B0C] dark:text-gray-100">
      <div className="mx-auto max-w-6xl">

        {/* HERO HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-3">
            Legal Information
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-955 sm:text-4xl md:text-5xl mb-4 dark:text-white">
            Terms of Service
          </h1>
          <p className="text-base sm:text-lg text-gray-550 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Please read these terms carefully before utilizing our custom software, AI configurations, workflow automation systems, or consultation services.
          </p>
        </div>

        {/* TERMS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {terms.map((item, index) => {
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

                <p className="text-xs sm:text-sm leading-relaxed text-gray-550 dark:text-gray-400 font-medium">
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
            TechSite Terms of Service
          </h3>

          <p className="mt-4 text-xs sm:text-sm text-gray-550 leading-relaxed max-w-4xl mx-auto font-medium dark:text-gray-400">
            For specific contract agreements, custom service level agreements (SLAs), enterprise license codes, or custom consulting retainers, these standard terms may be amended by written agreement between your organization and TechSite. For questions regarding these terms, please contact hello@techsite.ai.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-gray-300 bg-white/70 px-6 py-2.5 text-xs font-bold text-gray-650 dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-400 shadow-sm">
            Last Updated: June 2026
          </div>
        </div>

      </div>
    </div>
  )
}
