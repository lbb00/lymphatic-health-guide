import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

type Locale = 'zh-CN' | 'en'
const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({ locale: 'zh-CN', setLocale: () => {} })

export function LocaleProvider({ children, pageTitle = { zh: '淋巴水肿', en: 'Lymphedema' } }: { children: ReactNode; pageTitle?: { zh: string; en: string } }) {
  const [locale, setLocale] = useState<Locale>(() => {
    try { return localStorage.getItem('lymphedema-locale') === 'en' ? 'en' : 'zh-CN' } catch { return 'zh-CN' }
  })
  useEffect(() => {
    document.documentElement.lang = locale
    document.title = locale === 'en' ? `${pageTitle.en} · Lymphedema Guide` : `${pageTitle.zh} · 患者教育参考`
    document.querySelector('meta[name="description"]')?.setAttribute('content', locale === 'en' ? 'A guide to lymphedema, the lymphatic system, daily care, infection prevention and LVA surgery.' : '淋巴水肿患者与家属科普指南：认识淋巴系统、综合消肿治疗与日常护理、丹毒识别与预防、LVA 手术的证据与决策要点。')
    try { localStorage.setItem('lymphedema-locale', locale) } catch { /* Storage may be disabled. */ }
  }, [locale])
  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
}

export function useLocale() { return useContext(LocaleContext) }
