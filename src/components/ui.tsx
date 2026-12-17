import type { ReactNode } from 'react'
import { useLocale } from '../i18n'

export function Section(props: {
  id: string
  title: string
  intro?: ReactNode
  children: ReactNode
  tone?: 'plain' | 'soft'
}) {
  const { id, title, intro, children, tone = 'plain' } = props
  return (
    <section id={id} className={`section section--${tone}`}>
      <div className="container">
        <header className="section-head">
          <h2>{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

type CalloutKind = 'info' | 'warn' | 'danger' | 'tip'

const calloutLabel: Record<CalloutKind, string> = {
  info: '要点',
  warn: '注意',
  danger: '警示信号',
  tip: '实用建议',
}

export function Callout(props: { kind: CalloutKind; title?: string; children: ReactNode }) {
  const { kind, title, children } = props
  const en = useLocale().locale === 'en'
  const label = en ? { info: 'Key point', warn: 'Caution', danger: 'Warning signs', tip: 'Practical tip' }[kind] : calloutLabel[kind]
  return (
    <div className={`callout callout--${kind}`}>
      <div className="callout-head">
        <span className="callout-badge">{label}</span>
        {title && <strong>{title}</strong>}
      </div>
      <div className="callout-body">{children}</div>
    </div>
  )
}
