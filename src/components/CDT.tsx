import { sitePath } from '../sitePath'
import { Callout, Section } from './ui'
import CdtEvidence from './CdtEvidence'
import CompressionStandards from './CompressionStandards'
import './citation.css'

const components = [
  {
    num: '01',
    title: '手法淋巴引流（MLD）',
    text: 'MLD 是由专业治疗师实施的手法；治疗师也可教本人或照护者简化的自我淋巴引流（SLD），用于后续自我管理。',
    source: 'https://www.nhs.uk/conditions/lymphoedema/treatment/', sourceLabel: 'NHS：MLD 与 SLD ↗',
  },
  {
    num: '02',
    title: '压力治疗',
    text: '强化期可能采用压力包扎，维持期可按方案使用压力衣。压力包扎或压力衣与运动配合可帮助液体离开患肢、减少继续积聚。',
    source: 'https://www.nhs.uk/conditions/lymphoedema/treatment/', sourceLabel: 'NHS：压迫治疗 ↗',
  },
  {
    num: '03',
    title: '运动治疗',
    text: '肌肉活动可帮助淋巴引流。护理团队会按受累部位和个人能力制定活动计划，如温和关节活动、步行或游泳。',
    source: 'https://www.nhs.uk/conditions/lymphoedema/treatment/', sourceLabel: 'NHS：活动计划 ↗',
  },
  {
    num: '04',
    title: '皮肤护理',
    text: '日常清洁、保湿并留意足趾缝和小伤口，有助保持皮肤状态并降低感染风险；足癣等问题及时咨询医护人员。',
    source: 'https://www.hey.nhs.uk/patient-leaflet/lower-body-lymphoedema/', sourceLabel: 'NHS：下肢皮肤护理 ↗',
  },
  {
    num: '05',
    title: '自我管理与教育',
    text: '维持期可在治疗团队指导下进行自我护理，包括使用压力衣、SLD、活动和皮肤护理；定期复查并按需要调整计划。',
    source: 'https://www.nhs.uk/conditions/lymphoedema/treatment/', sourceLabel: 'NHS：维持期自我管理 ↗',
  },
]

const dailyChecklist = [
  { text: '留意新发红、热、痛、肿或发热等感染表现；怀疑感染时尽快就医', href: 'https://www.nhs.uk/conditions/lymphoedema/', source: 'NHS 感染表现 ↗' },
  { text: '按治疗师方案穿戴压力袜；有些 NHS 服务建议早晨肿胀较轻时穿上，睡前脱下（除非治疗师另有交代）', href: 'https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/', source: 'UHNM 穿戴说明 ↗' },
  { text: '按治疗团队建议检查皮肤，留意足趾缝、足跟和小腿的发红、破损或水疱', href: 'https://www.hey.nhs.uk/patient-leaflet/lower-body-lymphoedema/', source: 'NHS 下肢护理说明 ↗' },
  { text: '依照个人护理方案清洁和保湿；保湿霜未吸收前不要穿压力袜', href: 'https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/', source: 'UHNM 皮肤护理说明 ↗' },
  { text: '按治疗师教会的方案做自我引流和适合自己的温和活动', href: 'https://www.nhs.uk/conditions/lymphoedema/treatment/', source: 'NHS 治疗与自我管理 ↗' },
  { text: '休息时可按团队建议抬高患处；运动计划应根据身体部位和个人能力制定', href: 'https://www.nhs.uk/conditions/lymphoedema/treatment/', source: 'NHS 活动建议 ↗' },
  { text: '穿戴时若疼痛、麻木、刺痛或手足颜色改变，脱下压力衣并联系医生或治疗师', href: 'https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/', source: 'UHNM 压力衣安全说明 ↗' },
]

const weeklyChecklist = [
  { text: '按治疗团队建议定期测量患肢并记录变化', href: 'https://www.cht.nhs.uk/fileadmin/contentUploads/Services/Clinical/Oncology_Cancer_Services/Oncology/Gynae/UNDERSTANDING_LYMPHOEDEMA.pdf#page=79', source: 'NHS：复查与进展记录 ↗' },
  { text: '检查压力袜是否合身、有无损坏，并按制造商和治疗师建议更换', href: 'https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/', source: 'UHNM 衣物维护说明 ↗' },
  { text: '如有超重，与治疗团队讨论适合自己的体重管理方案', href: 'https://www.nhs.uk/conditions/lymphoedema/treatment/', source: 'NHS 体重管理建议 ↗' },
]

export default function CDT() {
  return (
    <Section
      id="cdt"
      title="CDT 与日常护理"
      intro={
        <>
          综合消肿治疗（CDT，Complete Decongestive Therapy）是淋巴水肿的推荐治疗之一，
          分为<strong>强化期</strong>（在专业机构进行，通常数周，密集消肿）和<strong>维持期</strong>
          （在家持续管理，帮助维持治疗效果）。<a href="https://www.nhs.uk/conditions/lymphoedema/treatment/" target="_blank" rel="noreferrer">NHS：治疗与管理</a>
        </>
      }
    >
      <div className="treatment-summary" aria-label="治疗选择">
        <h3>治疗选择</h3>
        <p><strong>基础治疗：</strong>综合消肿治疗（CDT）通常结合压力治疗、皮肤护理和运动，分为强化期与维持期。<a href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023</a></p>
        <p><strong>按评估选择：</strong>手法引流可纳入 CDT；间歇气压治疗等可按病情与可用资源考虑。不同病因与治疗阶段的证据并不相同。<a href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023</a></p>
        <p><strong>手术评估：</strong>部分患者可在影像与专业评估后讨论手术，术后护理仍需结合保守治疗。<a href="https://pubmed.ncbi.nlm.nih.gov/42805258/" target="_blank" rel="noreferrer">WSRM 2026</a></p>
      </div>
      <div className="grid grid-5">
        {components.map((c) => (
          <div className="cdt-card" key={c.num}>
            <span className="cdt-num">{c.num}</span>
            <h4>{c.title}</h4>
            <p>{c.text} <a href={c.source} target="_blank" rel="noreferrer">{c.sourceLabel}</a></p>
            {c.num === '01' && <a href={sitePath('/manual-drainage/')}>手法引流与自我护理教程 →</a>}
          </div>
        ))}
      </div>

      <CdtEvidence language="zh" />

      <div className="grid grid-2 mt-lg">
        <div className="panel">
          <h3>压力袜分级与穿戴</h3>
          <CompressionStandards language="zh" />
          <ul className="ticks">
            <li>白天穿戴与夜间是否使用按治疗师方案决定；UHNM 建议早晨穿上，睡前脱下，除非治疗师另有安排。<a href="https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/" target="_blank" rel="noreferrer">UHNM</a></li>
            <li>按制造商及治疗师建议更换；UHNM 淋巴水肿服务建议每 6 个月更换，并在 4–6 个月申请续配。<a href="https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/" target="_blank" rel="noreferrer">UHNM</a></li>
            <li>
              <strong>发生感染时联系医护人员</strong>：若患处疼痛，不要勉强穿压力衣；是否暂停、何时恢复按医生或治疗师的建议和个人耐受情况决定。<a href="https://www.cht.nhs.uk/fileadmin/contentUploads/Services/Clinical/Oncology_Cancer_Services/Oncology/Gynae/UNDERSTANDING_LYMPHOEDEMA.pdf#page=72" target="_blank" rel="noreferrer">NHS 感染期间的护理说明</a> · <a href="https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/" target="_blank" rel="noreferrer">UHNM 压力衣建议</a>
            </li>
            <li>如有下肢动脉疾病风险，先做临床评估，再决定是否使用压力袜。<a href="https://www.nice.org.uk/guidance/cg147/chapter/Recommendations" target="_blank" rel="noreferrer">NICE：使用压力袜前评估动脉疾病</a></li>
          </ul>
        </div>

        <div className="panel">
          <h3>体重、温度与感染</h3>
          <div className="care-block">
            <strong>体重管理</strong>
            <p>
              如有超重，可与治疗团队讨论适合自己的体重管理方案；对肢体水肿的影响因人而异，不能承诺一定减轻水肿。
              NHS 建议超重者寻求减重支持。<a href="https://www.nhs.uk/conditions/lymphoedema/treatment/" target="_blank" rel="noreferrer">NHS</a>一项纳入 351 名乳腺癌相关淋巴水肿患者的随机试验，未发现 12 个月时各组肢体体积差异显著；该结果不能外推到所有人或与手术作效果比较。<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6696732/" target="_blank" rel="noreferrer">WISER Survivor 随机试验</a>
            </p>
          </div>
          <div className="care-block">
            <strong>避免过热</strong>
            <p>
              过热可能使部分人的肿胀加重。避免患肢长时间接触高温；是否将热疗加入方案，先咨询治疗团队。<a href="https://www.cuh.nhs.uk/patient-information/reducing-the-risk-of-developing-lymphoedema/" target="_blank" rel="noreferrer">CUH/NHS：避免极端温度</a>
            </p>
          </div>
          <div className="care-block">
            <strong>皮肤感染时及时处理</strong>
            <p>
              若出现红、热、痛、肿或发热，尽快联系医生评估；不要在发炎或感染区域按摩。<a href="https://www.nhs.uk/conditions/lymphoedema/" target="_blank" rel="noreferrer">NHS：感染表现与就医</a> · <a href="https://www.thebls.com/public/uploads/documents/document-80231664448560.pdf" target="_blank" rel="noreferrer">BLS：感染时暂停 SLD/MLD</a>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-2 mt-lg">
        <div className="checklist">
          <h4 id="daily-care" data-toc>每日护理</h4>
          <ul>
            {dailyChecklist.map((i) => (
              <li key={i.text}>{i.text} <a href={i.href} target="_blank" rel="noreferrer">{i.source}</a></li>
            ))}
          </ul>
        </div>
        <div className="checklist">
          <h4 id="weekly-care" data-toc>每周护理</h4>
          <ul>
            {weeklyChecklist.map((i) => (
              <li key={i.text}>{i.text} {'href' in i && i.href && <a href={i.href} target="_blank" rel="noreferrer">{i.source}</a>}</li>
            ))}
          </ul>
        </div>
      </div>

      <Callout kind="tip" title="日常管理">
        长期管理包括压力治疗、活动和皮肤护理；按治疗团队的计划持续执行并定期复核。<a href="https://www.nhs.uk/conditions/lymphoedema/treatment/" target="_blank" rel="noreferrer">NHS：淋巴水肿治疗与复查</a>
      </Callout>
    </Section>
  )
}
