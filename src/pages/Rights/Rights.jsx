import React from 'react'
import {
  ShieldCheck,
  Copyright,
  Lock,
  FileText,
  Scale,
  AlertTriangle,
} from 'lucide-react'

const rights = [
  {
    icon: Copyright,
    title: 'Copyright Protection',
    description:
      'All website content, software, source code, graphics, branding, and digital assets are protected under applicable copyright laws.',
  },
  {
    icon: ShieldCheck,
    title: 'Ownership',
    description:
      'Unless otherwise stated, every design, application, automation workflow, AI solution, and website component is the exclusive property of TechSite.',
  },
  {
    icon: Lock,
    title: 'Restricted Use',
    description:
      'No material may be copied, modified, redistributed, sold, reverse engineered, or reused without prior written permission from TechSite.',
  },
  {
    icon: FileText,
    title: 'Intellectual Property',
    description:
      'Our trademarks, logos, software architecture, UI designs, documentation, and proprietary technologies remain protected intellectual property.',
  },
  {
    icon: Scale,
    title: 'Legal Notice',
    description:
      'Unauthorized use of our content, products, or technology may result in legal action under applicable copyright, trademark, and intellectual property laws.',
  },
  {
    icon: AlertTriangle,
    title: 'Reservation of Rights',
    description:
      'TechSite reserves all rights not expressly granted. All services, software, automation systems, and AI solutions remain protected worldwide.',
  },
]

export default function Rights() {
  return (
    <div className="w-full bg-[#F9F9FB] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 dark:bg-[#0B0B0C] dark:text-gray-100">
      <div className="mx-auto max-w-6xl">

        {/* HERO HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-3">
            Legal Information
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl md:text-5xl mb-4 dark:text-white">
            All Rights Reserved
          </h1>
          <p className="text-base sm:text-lg text-gray-550 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Every solution we create—from AI agents and automation systems to websites, software, branding, and digital products—is protected by copyright and intellectual property laws.
          </p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {rights.map((item, index) => {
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

        {/* BOTTOM NOTICE BOX */}
        <div className="mt-20 max-w-5xl mx-auto rounded-3xl border border-gray-200/50 bg-gray-200/40 p-8 sm:p-10 text-center dark:bg-[#121214]/40 dark:border-gray-800/50">
          <Copyright className="mx-auto h-8 w-8 text-gray-955 dark:text-white mb-4" />

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-955 dark:text-white">
            © 2026 TechSite. All Rights Reserved.
          </h3>

          <p className="mt-4 text-xs sm:text-sm text-gray-550 leading-relaxed max-w-4xl mx-auto font-medium dark:text-gray-400">
            TechSite is a technology solutions company specializing in AI agents, workflow automation, software engineering, web development, cloud infrastructure, API integrations, and digital transformation. All content, software, source code, user interfaces, branding, graphics, documentation, and proprietary technologies displayed on this website are the exclusive property of TechSite unless otherwise stated. Unauthorized reproduction, distribution, modification, or commercial use of any materials without written permission is strictly prohibited.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-gray-300 bg-white/70 px-6 py-2.5 text-xs font-bold text-gray-655 dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-400 shadow-sm">
            Protected by Copyright & Intellectual Property Laws
          </div>
        </div>

      </div>
    </div>
  )
}