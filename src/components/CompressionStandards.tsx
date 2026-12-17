import { useId, useState } from 'react'
import './CompressionStandards.css'

type Language = 'zh' | 'en'
type Standard = 'ral' | 'british'

const source = 'https://nwknowledgenow.nhs.uk/wp-content/uploads/2026/04/NWICB-Compression-Formulary-April-2026-V1.1.pdf'
const ralSource = 'https://onlinelibrary.wiley.com/doi/10.1111/ddg.15161'

const classes: Record<Standard, { className: string; pressure: string }[]> = {
  ral: [
    { className: '1', pressure: '18–21' },
    { className: '2', pressure: '23–32' },
    { className: '3', pressure: '34–46' },
    { className: '4', pressure: '≥ 49' },
  ],
  british: [
    { className: '1', pressure: '14–17' },
    { className: '2', pressure: '18–24' },
    { className: '3', pressure: '25–35' },
  ],
}

const copy = {
  zh: {
    tabs: { ral: '欧洲标准（RAL）', british: '英国标准（BS 6612）' },
    class: '级别', pressure: '踝部压力（mmHg）',
    notes: {
      ral: 'RAL（德国 RAL GZ 387）分为 4 级。NHS Norfolk & Waveney ICB 2026 配方手册在基层目录中列出 1–3 级；所列适用范围包括原发性或继发性淋巴水肿／慢性水肿。',
      british: 'NHS Norfolk & Waveney ICB 2026 配方手册：英国标准圆编织压力袜适用于无水肿或仅有轻微水肿、肢体形态无明显变形者；不作为淋巴水肿压力袜的直接替代。',
    },
    caution: '两套标准的级别编号不能直接换算。压力袜须由专业人员评估、测量和选配；不要按表自行选级。',
    source: 'NHS Norfolk & Waveney ICB 配方手册 · 2026 ↗',
    ralSource: 'Wiley · 德国 RAL 分级 ↗',
  },
  en: {
    tabs: { ral: 'European standard (RAL)', british: 'British Standard (BS 6612)' },
    class: 'Class', pressure: 'Ankle pressure (mmHg)',
    notes: {
      ral: 'RAL (German RAL GZ 387) has four classes. The NHS Norfolk & Waveney ICB 2026 formulary lists classes 1–3 in its primary-care formulary; its stated indications include primary or secondary lymphoedema / chronic oedema.',
      british: 'NHS Norfolk & Waveney ICB 2026 formulary: British Standard circular-knit hosiery is for people with no or minimal oedema and no significant limb distortion; it is not a direct substitute for lymphoedema hosiery.',
    },
    caution: 'Class numbers do not convert directly between standards. A qualified professional should assess, measure, and select the garment; do not choose a class from this table.',
    source: 'NHS Norfolk & Waveney ICB formulary · 2026 ↗',
    ralSource: 'Wiley · German RAL classes ↗',
  },
} satisfies Record<Language, Record<string, unknown>>

export default function CompressionStandards({ language }: { language: Language }) {
  const [active, setActive] = useState<Standard>('ral')
  const id = useId()
  const text = copy[language]
  const tabId = (standard: Standard) => `${id}-${standard}-tab`

  return (
    <div className="compression-standards">
      <div className="compression-standards__tabs" role="tablist" aria-label={language === 'zh' ? '压力袜分级标准' : 'Compression hosiery standards'}>
        {(['ral', 'british'] as const).map((standard) => (
          <button
            key={standard}
            id={tabId(standard)}
            type="button"
            role="tab"
            aria-selected={active === standard}
            aria-controls={`${id}-${standard}-panel`}
            tabIndex={active === standard ? 0 : -1}
            onClick={() => setActive(standard)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault()
                const next = standard === 'ral' ? 'british' : 'ral'
                setActive(next)
                document.getElementById(tabId(next))?.focus()
              }
            }}
          >
            {text.tabs[standard]}
          </button>
        ))}
      </div>
      {(['ral', 'british'] as const).map((standard) => (
        <div
          key={standard}
          className="compression-standards__panel"
          id={`${id}-${standard}-panel`}
          role="tabpanel"
          aria-labelledby={tabId(standard)}
          tabIndex={0}
          hidden={active !== standard}
        >
          <p>{text.notes[standard]}</p>
          <table className="table">
            <thead><tr><th>{text.class}</th><th>{text.pressure}</th></tr></thead>
            <tbody>{classes[standard].map((item) => <tr key={item.className}><td><strong>{item.className}</strong></td><td>{item.pressure}</td></tr>)}</tbody>
          </table>
          <p className="compression-standards__caution">{text.caution}</p>
          {standard === 'ral' ? (
            <>
              <a href={ralSource} target="_blank" rel="noreferrer">{text.ralSource}</a>
              {' · '}
              <a href={`${source}#page=8`} target="_blank" rel="noreferrer">{text.source}</a>
            </>
          ) : (
            <a href={`${source}#page=7`} target="_blank" rel="noreferrer">{text.source}</a>
          )}
        </div>
      ))}
    </div>
  )
}
