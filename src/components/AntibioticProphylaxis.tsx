import { useId, useState } from 'react'

const options = [
  { id: 'nice', labelZh: 'NICE · 英格兰 · 2019 指南', labelEn: 'NICE · England · 2019 guideline', href: 'https://www.nice.org.uk/guidance/ng141/chapter/recommendations', zh: <><p><b>考虑门槛：</b>成人过去 12 个月至少 2 次蜂窝织炎/丹毒，且每次曾在医院接受治疗或接受专科指导；由专科医生与患者共同决定是否试用，不常规提供。</p><p><b>方案：</b>青霉素 V（phenoxymethylpenicillin）250 mg 口服，每日 2 次。青霉素过敏时，NICE 表 3 列出红霉素 250 mg 口服，每日 2 次。尽可能参考近期微生物学结果，预防用药尽量避免与急性感染治疗用药相同。</p><p><b>复核与停药：</b>至少每 6 个月复核疗效、是否继续及耐药风险；若复发，先治疗急性感染，再停止或更换预防药。</p></>, en: <><p><b>Consideration threshold:</b> Adults with at least 2 episodes in the previous 12 months, each treated in hospital or under specialist advice. A specialist and the person may agree a trial; prophylaxis is not routinely offered.</p><p><b>Regimen:</b> oral phenoxymethylpenicillin (penicillin V) 250 mg twice daily. NICE table 3 lists oral erythromycin 250 mg twice daily for penicillin allergy. Use recent microbiology results where possible and avoid using the same antibiotic for acute treatment and prophylaxis.</p><p><b>Review and stopping:</b> Review at least every 6 months for benefit, continuation and resistance. If cellulitis recurs, treat the acute episode first, then stop or change prophylaxis.</p></> },
  { id: 'bls', labelZh: 'BLS / LSN · 英国 · 2025 专业指南', labelEn: 'BLS / LSN · UK · 2025 professional guideline', href: 'https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf', zh: <><p><b>考虑门槛：</b>每年至少 2 次发作；先确认是真正的细菌性蜂窝织炎，排除静脉炎症等类似情况，并处理足癣、皮肤破损和水肿等可逆因素。由淋巴水肿专科服务或微生物专家共同决定。</p><p><b>成人方案：</b>儿童剂量需按儿科处方资料另行评估。青霉素 V 250 mg 口服，每 12 小时 1 次；BMI ≥33 时指南建议 500 mg，每 12 小时 1 次。青霉素过敏时可考虑多西环素 100 mg 口服，每日 1 次；不耐受时克拉霉素 250 mg 口服，每日 1 次。妊娠期不使用多西环素或克拉霉素；指南表格列出红霉素 250 mg 口服、每 12 小时 1 次作为妊娠期备选。多西环素需注意防晒；处方者应核对药物相互作用，尤其是大环内酯类药物。会阴/生殖器感染有单独建议。</p><p><b>疗程与复核：</b>成功预防 1 年后考虑停药；若风险因素仍明显，可再用 1 年。若第二年没有再次发作，建议停药。停药后复发且风险持续时，可能需要长期甚至终身预防，但至少每年复核，风险改善后再次考虑停药。</p></>, en: <><p><b>Consideration threshold:</b> At least 2 attacks per year. Confirm these were bacterial cellulitis, not mimics such as venous inflammation, and address reversible risks such as athlete’s foot, skin breaks and swelling. Decide with a lymphoedema specialist service or microbiologist.</p><p><b>Adult regimen:</b> Children need separate paediatric prescribing assessment. Oral penicillin V 250 mg every 12 hours; 500 mg every 12 hours if BMI ≥33. For penicillin allergy, oral doxycycline 100 mg once daily may be used; oral clarithromycin 250 mg once daily if doxycycline is not tolerated. Doxycycline and clarithromycin should not be used in pregnancy; the guideline table lists oral erythromycin 250 mg every 12 hours as a pregnancy alternative. Sun protection is advised with doxycycline, and prescribers should check drug interactions, particularly with macrolides. Anogenital cellulitis has separate advice.</p><p><b>Duration and review:</b> After 1 successful year, consider stopping. If important risk factors remain, consider a further year. Stop after that second year if no further episodes occurred. Relapse after stopping with persistent risks may lead to long-term or lifelong prophylaxis; review at least annually and reconsider stopping if risks improve.</p></> },
  { id: 'ala', labelZh: 'ALA · 澳新 · 2026 成人立场文件', labelEn: 'ALA · Australasia · 2026 adult position paper', href: 'https://www.lymphoedema.org.au/public/7/files/ALA_Cellulitis_Position_Paper_2026.pdf#page=5', zh: <><p><b>适用范围：</b>澳新淋巴学会 2026 成人立场文件，面向淋巴水肿或慢性水肿成人。</p><p><b>考虑门槛：</b>每年至少 2 次彼此独立的蜂窝织炎发作，并已落实其他预防措施；经共同决策评估发作严重度、并发症风险、基础疾病管理及耐药风险。</p><p><b>方案与复核：</b>青霉素 V 250 mg 口服，每 12 小时 1 次；每 6 个月复核。该文件没有规定预防用药的固定总疗程。</p></>, en: <><p><b>Scope:</b> Australasian Lymphology Association 2026 adult position paper for people with lymphoedema or chronic oedema.</p><p><b>Consideration threshold:</b> At least 2 separate episodes per year after other prevention strategies have been implemented. Shared decision-making should consider episode severity, complication risk, underlying conditions and antimicrobial resistance.</p><p><b>Regimen and review:</b> oral phenoxymethylpenicillin 250 mg every 12 hours; review every 6 months. The paper does not specify a fixed total duration of prophylaxis.</p></> },
]

export default function AntibioticProphylaxis({ lang = 'zh' }: { lang?: 'zh' | 'en' }) {
  const [active, setActive] = useState('nice')
  const tabListId = useId()
  const en = lang === 'en'
  const current = options.find(option => option.id === active)!
  return <section className="panel" aria-labelledby="prophylaxis-title">
    <h3 id="prophylaxis-title">{en ? 'Preventive antibiotics' : '抗生素预防'}</h3>
    <div className="tabs" role="tablist" aria-label={en ? 'Guideline recommendations' : '指南建议'}>
      {options.map((option, index) => <button key={option.id} className={active === option.id ? 'tab tab--active' : 'tab'} type="button" role="tab" id={`${tabListId}-tab-${option.id}`} aria-selected={active === option.id} aria-controls={`${tabListId}-panel`} tabIndex={active === option.id ? 0 : -1} onClick={() => setActive(option.id)} onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        const next = options[(index + direction + options.length) % options.length]
        setActive(next.id)
        document.getElementById(`${tabListId}-tab-${next.id}`)?.focus()
      }}>{en ? option.labelEn : option.labelZh}</button>)}
    </div>
    <div id={`${tabListId}-panel`} role="tabpanel" tabIndex={0} aria-labelledby={`${tabListId}-tab-${current.id}`}>
      {en ? current.en : current.zh}
      <a href={current.href} target="_blank" rel="noreferrer">{en ? 'Open original recommendation ↗' : '查看原文 ↗'}</a>
    </div>
    <p>{en ? 'These are different regional recommendations for clinician-led decisions, not a prescription. Do not start, stop or change preventive antibiotics without your clinician.' : '这些是不同地区的医生决策建议，不是处方。请勿自行开始、停用或更改预防用抗生素。'}</p>
  </section>
}
