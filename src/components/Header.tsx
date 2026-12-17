import { sitePath } from '../sitePath'
import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, ClipboardList, GitBranch, HandHeart, Layers, Menu as MenuIcon, Network, X } from 'lucide-react'
import { useLocale } from '../i18n'
import './Header.css'

const links = [
  ['/', '概览', 'Overview'], ['/basics/#basics', '认识淋巴水肿', 'About lymphedema'], ['/anatomy/#anatomy', '淋巴系统图解', 'Lymphatic system'],
  ['/treatments/', '治疗手段', 'Treatments'], ['/erysipelas/#erysipelas', '丹毒防治', 'Infection'], ['/sources/#sources', '参考资料', 'Sources'],
]
const treatmentLinks = [
  ['/treatments/', '综述', 'Overview'], ['/cdt/', 'CDT', 'CDT'],
  ['/manual-drainage/', '手法引流', 'Manual drainage'], ['/lva/', 'LVA 手术', 'LVA surgery'],
  ['/vlnt/', 'VLNT 手术', 'VLNT surgery'],
]

function revealTreatmentTab(container: HTMLElement, link: HTMLElement) {
  const tab = link.getBoundingClientRect()
  const viewport = container.getBoundingClientRect()
  if (tab.right > viewport.right) container.scrollLeft += tab.right - viewport.right + 16
  else if (tab.left < viewport.left) container.scrollLeft -= viewport.left - tab.left + 16
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [treatmentsOpen, setTreatmentsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { locale } = useLocale()
  const en = locale === 'en'
  const relativePath = window.location.pathname.slice(import.meta.env.BASE_URL.length)
  const currentPath = ('/' + relativePath.replace(/^en\//, '')).replace(/\/+$/, '') || '/'
  const localizedPath = (href: string, nextLocale: 'zh-CN' | 'en' = locale) => sitePath(href, nextLocale)
  const home = currentPath === '/'
  const treatmentPage = treatmentLinks.some(([href]) => href.replace(/\/+$/, '') === currentPath)
  const treatmentTabs = useRef<HTMLElement>(null)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const treatmentToggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const container = treatmentTabs.current
    const active = container?.querySelector<HTMLElement>('[aria-current="page"]')
    if (container && active) revealTreatmentTab(container, active)
  }, [currentPath, locale])

  useEffect(() => {
    if (!home) return
    const update = () => {
      const hero = document.querySelector<HTMLElement>('.hero')
      setScrolled(Boolean(hero && hero.getBoundingClientRect().bottom <= (header.current?.offsetHeight ?? 68)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [home])

  const closeMenus = () => {
    setOpen(false)
    setTreatmentsOpen(false)
  }
  const pathFor = (href: string) => href.split('#')[0].replace(/\/+$/, '') || '/'
  const isCurrent = (href: string) => {
    const path = pathFor(href)
    return path === currentPath || (path === '/treatments' && treatmentPage)
  }

  return (
    <header
      ref={header}
      className="site-header nav-header"
      data-home={home}
      data-treatment-page={treatmentPage}
      data-scrolled={scrolled}
      data-tone={home && !scrolled ? 'dark' : 'light'}
      onKeyDown={e => {
        if (e.key !== 'Escape') return
        if (open) menuButton.current?.focus()
        else if (treatmentsOpen) treatmentToggle.current?.focus()
        closeMenus()
      }}
    >
      <div className="masthead nav-header__masthead">
        <a className="brand nav-header__brand" href={localizedPath('/#top')} onClick={closeMenus}>
          <svg viewBox="0 0 40 40" width="29" height="29" aria-hidden="true"><path d="M20 3 35 12V28L20 37 5 28V12Z M5 12 20 21 35 12 M20 21V37" stroke="currentColor" fill="none" strokeWidth="1.6"/>{[[5,12],[35,12],[20,21],[20,36]].map(([x,y]) => <circle key={x + '-' + y} cx={x} cy={y} r="3.6" fill="currentColor"/>)}</svg>
          {en ? 'Lymph guide' : '淋巴科普'}
        </a>
        <nav className="chapter-links nav-header__links" id="chapters" aria-label={en ? 'Chapters' : '章节目录'} data-open={open}>
          {links.map(([href, zh, english]) => href === '/treatments/' ? (
            <div
              key={href}
              className="nav-header__treatment"
              data-open={treatmentsOpen}
              onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setTreatmentsOpen(true) }}
              onMouseLeave={() => { if (window.matchMedia('(hover: hover)').matches) setTreatmentsOpen(false) }}
              onFocus={e => { if (e.target.matches(':focus-visible')) setTreatmentsOpen(true) }}
              onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setTreatmentsOpen(false) }}
            >
              <a href={localizedPath(href)} aria-current={isCurrent(href) ? 'page' : undefined} onClick={closeMenus}>{en ? english : zh}</a>
              <button
                ref={treatmentToggle}
                className="nav-header__submenu-toggle"
                type="button"
                aria-label={en ? 'Show treatment methods' : '展开治疗手段'}
                aria-expanded={treatmentsOpen}
                aria-controls="treatment-submenu"
                onClick={() => setTreatmentsOpen(value => window.matchMedia('(hover: hover)').matches || !value)}
              ><ChevronDown size={15} strokeWidth={1.8} aria-hidden="true" /></button>
              <nav className="nav-header__submenu" id="treatment-submenu" aria-label={en ? 'Treatment methods' : '治疗手段'} data-open={treatmentsOpen}>
                {treatmentLinks.map(([itemHref, itemZh, itemEn], index) => {
                  const Icon = [ClipboardList, Layers, HandHeart, GitBranch, Network][index]
                  const current = itemHref.replace(/\/+$/, '') === currentPath
                  return <a href={localizedPath(itemHref)} key={itemHref} aria-current={current ? 'page' : undefined} onClick={closeMenus}>
                    <Icon className="nav-header__submenu-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
                    <span>{en ? itemEn : itemZh}</span>
                    {current && <Check className="nav-header__submenu-check" size={16} strokeWidth={2} aria-hidden="true" />}
                  </a>
                })}
              </nav>
            </div>
          ) : (
            <a key={href} href={localizedPath(href)} aria-current={isCurrent(href) ? 'page' : undefined} onClick={closeMenus}>{en ? english : zh}</a>
          ))}
        </nav>
        <label className="language-select nav-header__language"><span className="sr-only">{en ? 'Language' : '语言'}</span><select aria-label={en ? 'Language' : '语言'} value={locale} onChange={e => { const nextLocale = e.target.value === 'en' ? 'en' : 'zh-CN'; const hash = window.location.hash; window.location.assign(localizedPath(currentPath === '/' ? '/' : currentPath + '/', nextLocale) + hash) }}><option value="zh-CN">中文</option><option value="en">English</option></select></label>
        <button ref={menuButton} className="menu nav-header__menu" aria-label={en ? 'Chapter menu' : '章节菜单'} aria-controls="chapters" aria-expanded={open} onClick={() => { setOpen(!open); setTreatmentsOpen(false) }}>{open ? <X size={17} aria-hidden="true" /> : <MenuIcon size={17} aria-hidden="true" />}<span>{open ? (en ? 'Close' : '关闭') : (en ? 'Menu' : '目录')}</span></button>
      </div>
      {treatmentPage && <nav
        ref={treatmentTabs}
        className="treatment-tabs nav-header__tabs"
        aria-label={en ? 'Treatment methods' : '治疗手段'}
        onFocus={event => revealTreatmentTab(event.currentTarget, event.target)}
      >
        {treatmentLinks.map(([href, zh, english]) => <a href={localizedPath(href)} key={href} aria-current={href.replace(/\/+$/, '') === currentPath ? 'page' : undefined}>{en ? english : zh}</a>)}
      </nav>}
    </header>
  )
}
