import { lazy, Suspense } from 'react'
import { LocaleProvider, useLocale } from './i18n'
import Header from './components/Header'
import Toc from './components/Toc'

const Hero = lazy(() => import('./components/Hero'))
const Overview = lazy(() => import('./components/Overview'))
const OverviewEn = lazy(() => import('./components/Overview.en'))
const TreatmentOverview = lazy(() => import('./components/TreatmentOverview'))

const pageLoaders = {
  basics: { zh: () => import('./components/Basics'), en: () => import('./components/Basics.en') },
  anatomy: { zh: () => import('./components/Anatomy'), en: () => import('./components/Anatomy.en') },
  cdt: { zh: () => import('./components/CDT'), en: () => import('./components/CDT.en') },
  erysipelas: { zh: () => import('./components/Erysipelas'), en: () => import('./components/Erysipelas.en') },
  lva: { zh: () => import('./components/LVA'), en: () => import('./components/LVA.en') },
  sources: { zh: () => import('./components/Sources'), en: () => import('./components/Sources.en') },
  'manual-drainage': { zh: () => import('./components/ManualDrainage'), en: () => import('./components/ManualDrainage.en') },
  vlnt: { zh: () => import('./components/VLNT'), en: () => import('./components/VLNT.en') },
}

const LazyChapter = Object.fromEntries(Object.entries(pageLoaders).map(([page, loaders]) => [
  page,
  { zh: lazy(loaders.zh), en: lazy(loaders.en) },
])) as Record<keyof typeof pageLoaders, { zh: React.LazyExoticComponent<() => JSX.Element>; en: React.LazyExoticComponent<() => JSX.Element> }>

const pageTitles: Record<string, { zh: string; en: string }> = {
  home: { zh: '淋巴水肿', en: 'Lymphedema' },
  basics: { zh: '认识淋巴水肿', en: 'About lymphedema' },
  anatomy: { zh: '淋巴系统图解', en: 'The lymphatic system' },
  cdt: { zh: 'CDT 与日常护理', en: 'CDT and daily care' },
  erysipelas: { zh: '丹毒识别与预防', en: 'Erysipelas' },
  lva: { zh: 'LVA 手术', en: 'LVA surgery' },
  sources: { zh: '资料与声明', en: 'Sources' },
  treatments: { zh: '治疗综述', en: 'Treatment overview' },
  'manual-drainage': { zh: '手法引流', en: 'Manual lymphatic drainage' },
  vlnt: { zh: 'VLNT 手术', en: 'VLNT surgery' },
}

function Page({ page }: { page: string }) {
  const { locale } = useLocale()
  if (page === 'home') return <><Header /><Suspense fallback={<p role="status" className="chapter-loading">{locale === 'en' ? 'Loading…' : '正在载入…'}</p>}><Hero /><main>{locale === 'en' ? <OverviewEn /> : <Overview />}</main></Suspense></>
  const Chapter = LazyChapter[page as keyof typeof pageLoaders]
  return <><Header /><main className="container layout"><Toc /><div className="article"><Suspense fallback={<p role="status" className="chapter-loading">{locale === 'en' ? 'Loading chapter…' : '正在载入章节…'}</p>}>
    {page === 'treatments' ? <TreatmentOverview /> : locale === 'en' ? <Chapter.en /> : <Chapter.zh />}
  </Suspense></div></main></>
}

export default function App() {
  const relativePath = window.location.pathname.slice(import.meta.env.BASE_URL.length)
  const pagePath = relativePath.startsWith('en/') ? relativePath.slice(3) : relativePath
  const page = pagePath.split('/').filter(Boolean)[0] || 'home'
  const titles = pageTitles[page] || pageTitles.home
  return <LocaleProvider pageTitle={titles}><Page page={pageTitles[page] ? page : 'home'} /></LocaleProvider>
}
