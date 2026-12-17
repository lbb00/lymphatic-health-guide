import { useEffect, useState } from 'react'
import { useLocale } from '../i18n'

type Entry = { id: string; label: string }

export default function Toc() {
  const en = useLocale().locale === 'en'
  const [entries, setEntries] = useState<Entry[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const article = document.querySelector<HTMLElement>('.article')
    if (!article) return
    let frame = 0
    let hashRestored = false
    const headings = () => Array.from(article.querySelectorAll<HTMLElement>('.section h3, .section h4[data-toc]'))
    const updateActive = () => {
      const elements = headings()
      const root = document.documentElement
      if (root.scrollHeight > window.innerHeight && window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
        setActive(elements[elements.length - 1]?.id || '')
        return
      }
      let top = Number.NEGATIVE_INFINITY
      let visible: string[] = []
      for (const heading of elements) {
        const position = heading.getBoundingClientRect().top
        if (position <= 150 && position > top + 2) {
          top = position
          visible = [heading.id]
        } else if (position <= 150 && Math.abs(position - top) <= 2) {
          visible.push(heading.id)
        }
      }
      const target = decodeURIComponent(window.location.hash.slice(1))
      setActive(previous => visible.includes(target) ? target : visible.includes(previous) ? previous : visible[0] || elements[0]?.id || '')
    }
    const update = () => {
      let sectionIndex = 0
      const next = headings().map((heading) => {
        if (heading.tagName === 'H3') sectionIndex += 1
        if (!heading.id) heading.id = `chapter-section-${sectionIndex}`
        return { id: heading.id, label: heading.textContent?.trim() || '' }
      }).filter(entry => entry.label)
      setEntries(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next)
      if (!hashRestored && next.length) {
        const target = next.find(entry => `#${entry.id}` === window.location.hash)
        if (target) document.getElementById(target.id)?.scrollIntoView()
        hashRestored = true
      }
      updateActive()
    }
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    })
    observer.observe(article, { childList: true, subtree: true, characterData: true })
    window.addEventListener('scroll', updateActive, { passive: true })
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActive)
    }
  }, [en])

  if (!entries.length) return null
  return <><details className="toc-mobile" onClick={event => {
    if ((event.target as HTMLElement).closest('a')) event.currentTarget.open = false
  }}>
    <summary>{en ? 'On this page' : '本页目录'}</summary>
    <ol>{entries.map((entry, index) => <li key={entry.id}>
      <a href={`#${entry.id}`}><span className="toc-side-num">{String(index + 1).padStart(2, '0')}</span>{entry.label}</a>
    </li>)}</ol>
  </details><aside className="toc-side" aria-label={en ? 'On this page' : '本页目录'}>
    <h3 className="toc-side-title">{en ? 'On this page' : '本页目录'}</h3>
    <ol>{entries.map((entry, index) => <li key={entry.id}>
      <a href={`#${entry.id}`} aria-current={entry.id === active ? 'location' : undefined} onClick={() => setActive(entry.id)}>
        <span className="toc-side-num">{String(index + 1).padStart(2, '0')}</span>{entry.label}
      </a>
    </li>)}</ol>
    <a className="toc-side-top" href="#top" onClick={event => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>{en ? 'Back to top ↑' : '返回顶部 ↑'}</a>
  </aside></>
}
