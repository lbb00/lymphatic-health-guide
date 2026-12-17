import { useId, useState } from 'react'
import './AntibioticCourseGuidance.css'

type Language = 'zh' | 'en'
type Guideline = 'nice' | 'bls' | 'ala'

const links = {
  nice: 'https://www.nice.org.uk/guidance/ng141/chapter/recommendations',
  bls: 'https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf',
  ala: 'https://www.lymphoedema.org.au/public/7/files/ALA_Cellulitis_Position_Paper_2026.pdf',
}

const copy = {
  zh: {
    label: '急性蜂窝织炎／丹毒抗生素疗程：指南对照',
    tabs: { nice: 'NICE · 2019', bls: 'BLS/LSN · 2025', ala: 'ALA 立场文件 · 2026' },
    title: { nice: '成人：通常 5–7 天', bls: '淋巴水肿相关感染：14 天', ala: '成人口服：通常 5 天' },
    body: {
      nice: 'NICE 建议成人疗程为 5–7 天；临床评估认为有需要时可延长至最多 14 天。皮肤完全恢复可能需要更久；若 2–3 天内未开始好转或病情恶化，应重新评估。眼周或鼻周感染适用不同的特别建议。',
      bls: 'BLS/LSN 2025 针对淋巴水肿患者的蜂窝织炎建议给予 14 天抗生素。疗程结束后早期复发或恶化，应联系专科或微生物团队评估；少数情况可能需要更长疗程。残留皮肤变色可持续数月，单凭变色不应继续抗生素。',
      ala: 'ALA 2026 对无全身症状、口服治疗的成人建议通常 5 天后停药，即使仍有轻微炎症表现；若疗程结束时感染尚无临床改善，应延长治疗并由临床人员复评。有全身症状需静脉治疗时，改善后转口服，总疗程可至 14 天；改善明显时可更短。该文件指出，慢性水肿患者没有高质量证据支持常规延长疗程；面部／眼眶周围感染不在其范围内。',
    },
    scope: { nice: '适用范围：成人蜂窝织炎／丹毒抗菌药物处方建议。', bls: '适用范围：淋巴水肿患者的蜂窝织炎管理。', ala: '适用范围：成人淋巴水肿／慢性水肿相关蜂窝织炎。' },
    note: '疗程需由临床人员结合感染部位、严重程度、反应及并发症决定。本对照用于说明指南差异，不是个人处方；不要自行开始、停用或调整抗生素。',
    source: '查看原文 ↗',
  },
  en: {
    label: 'Acute cellulitis / erysipelas: antibiotic duration by guideline',
    tabs: { nice: 'NICE · 2019', bls: 'BLS/LSN · 2025', ala: 'ALA position paper · 2026' },
    title: { nice: 'Adults: usually 5–7 days', bls: 'Lymphoedema-related infection: 14 days', ala: 'Adults, oral treatment: usually 5 days' },
    body: {
      nice: 'NICE recommends 5–7 days for adults; extend to a maximum of 14 days only when clinical assessment indicates it. Skin may take longer to return to normal. Reassess if symptoms worsen or do not start improving within 2–3 days. Infections around the eyes or nose have separate recommendations.',
      bls: 'BLS/LSN 2025 recommends 14 days of antibiotics for cellulitis in people with lymphoedema. Early recurrence or deterioration after treatment warrants review with a specialist or microbiology team; a longer course is occasionally needed. Skin discoloration can last for months and alone is not a reason to continue antibiotics.',
      ala: 'For adults without systemic features receiving oral treatment, ALA 2026 says it is usually appropriate to stop after 5 days, even if mild inflammation remains; extend treatment if the infection has not clinically improved by the end of the course, with clinical review. For systemic features requiring intravenous therapy, switch to oral treatment after improvement; total treatment may last up to 14 days, or be shorter with substantial improvement. The paper finds insufficient high-quality evidence for routinely longer courses in chronic oedema; it does not cover facial or peri-orbital cellulitis.',
    },
    scope: { nice: 'Scope: NICE antimicrobial prescribing recommendations for cellulitis and erysipelas in adults.', bls: 'Scope: cellulitis management in people with lymphoedema.', ala: 'Scope: adult cellulitis associated with lymphoedema / chronic oedema.' },
    note: 'A clinician should determine duration based on site, severity, response, and complications. This comparison explains guideline differences; it is not an individual prescription. Do not start, stop, or change antibiotics without clinical advice.',
    source: 'View original text ↗',
  },
} satisfies Record<Language, Record<string, unknown>>

const guidelines = ['nice', 'bls', 'ala'] as const

export default function AntibioticCourseGuidance({ language }: { language: Language }) {
  const [active, setActive] = useState<Guideline>('nice')
  const id = useId()
  const text = copy[language]
  const tabId = (guideline: Guideline) => `${id}-${guideline}-tab`

  return (
    <section className="antibiotic-course" aria-label={text.label as string}>
      <div className="antibiotic-course__tabs" role="tablist" aria-label={text.label as string}>
        {guidelines.map((guideline, index) => (
          <button
            key={guideline}
            id={tabId(guideline)}
            type="button"
            role="tab"
            aria-selected={active === guideline}
            aria-controls={`${id}-${guideline}-panel`}
            tabIndex={active === guideline ? 0 : -1}
            onClick={() => setActive(guideline)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
                event.preventDefault()
                const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? guidelines.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : guidelines.length - 1)) % guidelines.length
                const next = guidelines[nextIndex]
                setActive(next)
                document.getElementById(tabId(next))?.focus()
              }
            }}
          >
            {text.tabs[guideline]}
          </button>
        ))}
      </div>
      {guidelines.map((guideline) => (
        <div key={guideline} id={`${id}-${guideline}-panel`} role="tabpanel" aria-labelledby={tabId(guideline)} tabIndex={0} hidden={active !== guideline} className="antibiotic-course__panel">
          <h4>{text.title[guideline]}</h4>
          <p>{text.body[guideline]}</p>
          <p className="antibiotic-course__scope">{text.scope[guideline]}</p>
          <a href={links[guideline]} target="_blank" rel="noreferrer">{text.source}</a>
        </div>
      ))}
      <p className="antibiotic-course__note">{text.note}</p>
    </section>
  )
}
