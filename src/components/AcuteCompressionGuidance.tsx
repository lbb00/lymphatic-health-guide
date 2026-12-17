import { useId, useState } from 'react'
import './AcuteCompressionGuidance.css'

type Language = 'zh' | 'en'
type Source = 'nhs' | 'bls' | 'ala'

const hrefs = {
  nhs: 'https://www.nhs.uk/conditions/cellulitis/',
  bls: 'https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf',
  ala: 'https://ilymphs.com.au/wp-content/uploads/2026/08/ALA_Cellulitis_Position_Paper_2026.pdf#page=5',
}

const content = {
  zh: {
    label: '急性感染期间的压力治疗建议',
    tabs: { nhs: 'NHS 英国', bls: 'BLS / LSN 2025', ala: 'ALA 澳新 2026' },
    titles: { nhs: '英国 NHS · 患者资料', bls: '英国淋巴学会 / 淋巴水肿支持网络 · 专业指南', ala: '澳新淋巴学会 · 成人立场文件' },
    text: {
      nhs: '患有蜂窝织炎时，暂时不要穿压力袜，待感染好转后再恢复。NHS 面向公众的资料没有给出按小时或天计算的统一恢复时点。',
      bls: '适用于淋巴水肿患者的专业指南：如果常用压力衣造成疼痛，应取下；待患处舒适、能够耐受时尽快重新穿上。感染后肢体可能更肿，必要时复核压力衣是否合身。',
      ala: '适用于成人淋巴水肿或慢性水肿患者：急性感染期间可考虑继续压力治疗，前提是患者能够耐受，并由受过训练的人员安全实施。若因疼痛、肿胀加重或皮肤破损而暂停，待能耐受且原压力衣仍合身时尽早恢复；感染后肿胀加重应转介淋巴水肿治疗师复核。文件注明相关证据仍有限。',
    },
    links: { nhs: '查看 NHS 患者资料 ↗', bls: '查看 BLS / LSN 指南 ↗', ala: '查看 ALA 原文（第 5 页）↗' },
    boundary: '是否继续或暂停应结合疼痛、肿胀、皮肤情况和压力衣是否合身，由医生或淋巴水肿治疗团队评估。急性感染需及时就医治疗。',
  },
  en: {
    label: 'Compression during acute infection',
    tabs: { nhs: 'NHS UK', bls: 'BLS / LSN 2025', ala: 'ALA Australasia 2026' },
    titles: { nhs: 'NHS UK · Patient information', bls: 'British Lymphology Society / Lymphoedema Support Network · Professional guideline', ala: 'Australasian Lymphology Association · Adult position paper' },
    text: {
      nhs: 'When you have cellulitis, do not wear compression stockings until you are better. The NHS public information does not set a single restart time in hours or days.',
      bls: 'Professional guidance for people with lymphoedema: remove the usual garment if it causes pain. Replace it as soon as the affected area is comfortable enough to tolerate it. Swelling may increase after an episode, so the garment fit may need review.',
      ala: 'For adults with lymphoedema or chronic oedema: compression during acute cellulitis can be considered if tolerated and safely applied by trained staff. If paused because of pain, increased swelling or skin breakdown, reintroduce it as soon as it is tolerated and the usual garment still fits safely. Refer for garment review if swelling worsens after infection. The paper notes that evidence is limited.',
    },
    links: { nhs: 'NHS patient information ↗', bls: 'BLS / LSN guideline ↗', ala: 'ALA original paper (page 5) ↗' },
    boundary: 'Whether to continue or pause depends on pain, swelling, skin condition and garment fit. A clinician or lymphoedema team should assess the individual situation. Seek timely care for acute infection.',
  },
} satisfies Record<Language, { label: string; tabs: Record<Source, string>; titles: Record<Source, string>; text: Record<Source, string>; links: Record<Source, string>; boundary: string }>

export default function AcuteCompressionGuidance({ language }: { language: Language }) {
  const [active, setActive] = useState<Source>('nhs')
  const id = useId()
  const copy = content[language]
  const sources: Source[] = ['nhs', 'bls', 'ala']
  const tabId = (source: Source) => `${id}-${source}-tab`

  return (
    <section className="acute-compression" aria-label={copy.label}>
      <div className="acute-compression__tabs" role="tablist" aria-label={copy.label}>
        {sources.map((source, index) => <button key={source} id={tabId(source)} type="button" role="tab" aria-selected={active === source} aria-controls={`${id}-${source}-panel`} tabIndex={active === source ? 0 : -1} onClick={() => setActive(source)} onKeyDown={event => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
          event.preventDefault()
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + (event.key === 'ArrowRight' ? 1 : 2)) % 3
          const selected = sources[next]
          setActive(selected)
          document.getElementById(tabId(selected))?.focus()
        }}>{copy.tabs[source]}</button>)}
      </div>
      {sources.map(source => <div key={source} id={`${id}-${source}-panel`} role="tabpanel" aria-labelledby={tabId(source)} tabIndex={0} hidden={active !== source} className="acute-compression__panel">
        <h4>{copy.titles[source]}</h4>
        <p>{copy.text[source]}</p>
        <a href={hrefs[source]} target="_blank" rel="noreferrer">{copy.links[source]}</a>
      </div>)}
      <p className="acute-compression__boundary">{copy.boundary}</p>
    </section>
  )
}
