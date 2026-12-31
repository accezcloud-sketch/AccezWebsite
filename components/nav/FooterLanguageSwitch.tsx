'use client'

import { Globe } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import type { Locale } from '@/lib/i18n'

/** The footer's English / Arabic switch: the footer's only interactive part. */
export default function FooterLanguageSwitch({ language }: { language: Locale }) {
  const { setLanguage } = useLanguage()
  return (
    <div className="flex items-center gap-1.5">
      <Globe size={14} strokeWidth={1.5} className="text-faint" aria-hidden="true" />
      <button
        onClick={() => setLanguage('en')}
        className={`inline-flex items-center min-h-10 px-1 transition-colors duration-150 ${
          language === 'en' ? 'text-soft' : 'hover:text-muted'
        }`}
      >
        English
      </button>
      <span className="text-faint">·</span>
      <button
        onClick={() => setLanguage('ar')}
        className={`inline-flex items-center min-h-10 px-1 transition-colors duration-150 ${
          language === 'ar' ? 'text-soft' : 'hover:text-muted'
        }`}
        dir="rtl"
      >
        العربية
      </button>
    </div>
  )
}
