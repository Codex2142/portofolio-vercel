import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import {
  detectBrowserLanguage,
  translate,
  translateArray,
  richText,
  hasKey,
  arrayLength,
  type Language,
} from '@/lib/i18n'

const STORAGE_KEY = 'portfolio.language'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string, params?: Record<string, string | number>) => string
  tArr: (key: string, params?: Record<string, string | number>) => string[]
  tRich: (key: string, params?: Record<string, string | number>) => ReactNode[]
  has: (key: string) => boolean
  len: (key: string) => number
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'id') return stored
  } catch {
    /* localStorage unavailable */
  }
  return detectBrowserLanguage()
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      /* localStorage unavailable */
    }
    document.documentElement.lang = language
  }, [language])

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: (key, params) => translate(language, key, params),
    tArr: (key, params) => translateArray(language, key, params),
    tRich: (key, params) => richText(translate(language, key, params)),
    has: (key) => hasKey(language, key),
    len: (key) => arrayLength(language, key),
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
