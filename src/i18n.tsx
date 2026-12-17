import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type Locale = 'zh-CN' | 'en'
const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({ locale: 'zh-CN', setLocale: () => {} })

export function LocaleProvider({ children }: { children: ReactNode; pageTitle?: { zh: string; en: string } }) {
  const [locale, setLocale] = useState<Locale>(() => window.location.pathname.slice(import.meta.env.BASE_URL.length).startsWith('en/') ? 'en' : 'zh-CN')
  useEffect(() => {
    document.documentElement.lang = locale

  }, [locale])
  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
}

export function useLocale() { return useContext(LocaleContext) }
