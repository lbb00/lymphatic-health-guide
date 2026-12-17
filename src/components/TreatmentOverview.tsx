import { sitePath } from '../sitePath'
import { Section } from './ui'
import { useLocale } from '../i18n'
import Citation from './Citation'
import './treatment-overview.css'

export default function TreatmentOverview() {
  const en = useLocale().locale === 'en'
  return <Section id="treatments" title={en ? 'Treatment overview' : '治疗综述'}>
    <h3>{en ? 'Treatment pathways' : '治疗路径'}</h3>
    <p className="treatment-tree-note">{en ? 'For reference only; not medical advice.' : '仅供参考，不作为医疗咨询。'}</p>
    <ol className="treatment-tree">
      <li><strong>{en ? 'Assessment' : '诊断与评估'}</strong><p>{en ? 'Identify the cause, affected area, symptoms and tissue changes; investigate other causes of swelling.' : '明确病因、受累部位、症状和组织变化，排查其他肿胀原因。'}<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></p></li>
      <li><strong>{en ? 'Conservative care' : '保守治疗'}</strong><p>{en ? 'Compression, skin care and exercise form the foundation. A specialist may include manual drainage as part of complete decongestive therapy (CDT).' : '以压力治疗、皮肤护理和运动为基础，专业团队可将手法引流纳入综合消肿治疗（CDT）。'}<Citation href="https://pubmed.ncbi.nlm.nih.gov/39207406/">ISL 2023</Citation></p><div className="treatment-tree__links"><a href={sitePath('/cdt/')}>CDT →</a><a href={sitePath('/manual-drainage/')}>{en ? 'Manual drainage →' : '手法引流 →'}</a></div></li>
      <li><strong>{en ? 'Surgical assessment' : '手术评估'}</strong><p>{en ? 'Review response, infection history and goals. Imaging, usable lymphatic vessels and venous conditions inform a discussion of surgery.' : '复诊时评估消肿效果，回顾感染史和治疗目标。医生会结合影像检查、可用的淋巴管和静脉情况，评估手术是否合适。'}<Citation href="https://pubmed.ncbi.nlm.nih.gov/42805258/">WSRM 2026</Citation></p><div className="treatment-tree__links"><a href={sitePath('/lva/')}>{en ? 'Lymphaticovenous anastomosis (LVA) →' : 'LVA 手术（淋巴管静脉吻合） →'}</a><a href={sitePath('/vlnt/')}>{en ? 'Vascularized lymph node transfer (VLNT) →' : 'VLNT 手术（血管化淋巴结移植） →'}</a></div></li>
    </ol>
    <p className="treatment-tree-foot">{en ? 'A stage alone does not determine the operation. Continue the care plan agreed with your team.' : '分期本身不能决定术式；治疗方案由专业团队结合个人情况制定。'}</p>
  </Section>
}
