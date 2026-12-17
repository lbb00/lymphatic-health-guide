import { Callout, Section } from './ui'
import { LvaEvidenceCharts } from './ClinicalEvidenceCharts'
import LvaAnastomosisDiagram from './LvaAnastomosisDiagram'
import Citation from './Citation'

const candidates = [
  { text: '规范保守治疗后，肿胀或其他症状仍影响生活时，可与治疗团队讨论是否评估 LVA。', label: '临床综述', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5505824/' },
  { text: '评估需确认仍有可用的功能性淋巴管，并结合影像定位；组织状态与分期也会影响术式评估。', label: '手术综述', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/' },
  { text: '若主要目标是减少反复蜂窝织炎，应单独讨论这项结局；一项下肢继发性淋巴水肿随机试验报告了 6 个月发作次数变化的组间差，但不能据此预测个人获益。', label: 'Mihara 等随机试验', href: 'https://doi.org/10.1093/bjs/znad372' },
  { text: '受体静脉状况也需评估，因为吻合后的引流依赖静脉回流；不能仅凭“早期”或单一体征判断是否适合。', label: '下肢 LVA 系统综述', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/' },
]

const riskList = [
  {
    title: '吻合口通畅与闭塞',
    text: '术后吻合口可能闭塞。长期通畅率已有研究，但数值受随访时间、影像方法和定义影响很大；不能作为个人成功率，也不等同于症状改善。',
    href: 'https://pubmed.ncbi.nlm.nih.gov/42872205/',
    source: 'Fabi 等系统综述',
  },
  {
    title: '静脉反流 / 静脉淤血',
    text: '静脉反流可能影响吻合后的引流；受体静脉的选择和反流评估由手术团队结合具体情况判断。',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/',
    source: '下肢 LVA 系统综述',
  },
  {
    title: '手术并发症',
    text: '下肢 LVA 研究报告过术后感染、淤青、淋巴管炎和吻合口失效。研究对象和报告方式不一，不能据此估算个人风险。',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/',
    source: '下肢 LVA 系统综述',
  },
]

const askDoctor = [
  '我的水肿处于哪一期？是否做过 ICG 淋巴造影分型？有没有可吻合的功能性淋巴管？',
  '您采用的是侧端、端端还是套叠式吻合？为什么？',
  '贵中心 LVA 术后 6–12 个月的真实通畅率数据是多少？随访了多少人？',
  '以我的情况，预期收益是什么（消肿、减少丹毒次数）？依据哪组人群的数据？',
  '如果吻合口闭塞，会发生什么？处理路径是什么？会不会比现在更差？',
  '我的下肢静脉条件适合做吗（静脉曲张/静脉回流障碍）？',
  '术后多久能恢复日常活动与工作？驾驶等有影响吗？',
  '术后是否仍然需要终身穿压力袜、做 CDT？如何配合？',
  '费用、医保覆盖情况？如果效果不佳，二次手术的空间有多大？',
  '如果继续保守治疗，应按什么指标、多久复评？哪些变化提示需要重新评估手术？',
]

export default function LVA() {
  return (
    <Section
      id="lva"
      title="LVA 手术"
      intro={
        <>
          淋巴管-静脉吻合（LVA，Lymphaticovenous Anastomosis）用超显微外科技术把淋巴管接到附近小静脉，为淋巴液增加一条回流通道。
          LVA 需结合保守治疗反应、影像和治疗目标评估；它不能替代长期管理。已有长期通畅数据，但研究结果差异很大，不能用作个人成功率。
          <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13661121/" target="_blank" rel="noreferrer">2026 年通畅率系统综述 ↗</a>
        </>
      }
    >
      <div className="grid grid-2">
        <div className="panel">
          <h3>手术原理与术式</h3>
          <ul className="signs">
            <li>
              <strong>超显微吻合：</strong>手术会处理约 0.3–0.8 mm 的细小淋巴管，需专门显微技术；术前影像可协助定位仍有功能的淋巴管。
              <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7192660/" target="_blank" rel="noreferrer">下肢 LVA 系统综述 ↗</a>
            </li>
            <li>
              <strong>侧端与端端：</strong>端端吻合将淋巴管的断端与小静脉的断端连接。单项 ICG 研究中，两种术式在 6 个月时的吻合口通畅比例相近；该研究不能单独决定哪种术式更适合个人。<Citation href="https://pubmed.ncbi.nlm.nih.gov/30442581/">Suzuki 等</Citation>
            </li>
            <li>
              <strong>预防性 LVA：</strong>一项乳腺癌腋窝淋巴结清扫时进行的即时淋巴重建研究中，15 人里有 12 人在再次 ICG 检查时显示线性淋巴流；系统综述将随访时间列为 18 个月。该结果是淋巴流影像表现，不等同于 12/15 吻合口通畅率，也不代表通用成功率或普遍适应证。
              <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/35370119/" target="_blank" rel="noreferrer">Buchan 等原研究 ↗</a>
              <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42872205/" target="_blank" rel="noreferrer">Fabi 等系统综述 ↗</a>
            </li>
          </ul>
          <Callout kind="info" title="手术目的">
          LVA 建立局部淋巴管到静脉的旁路，术后仍需长期观察并按需要继续保守治疗。
            <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/" target="_blank" rel="noreferrer">手术综述 ↗</a>
          </Callout>
        </div>

        <div className="panel">
          <h3>术前评估</h3>
          <ul className="candidates">
            {candidates.map((c) => (
              <li key={c.label}>{c.text} <a className="clinical-inline-citation" href={c.href} target="_blank" rel="noreferrer">{c.label} ↗</a></li>
            ))}
          </ul>
          <p className="panel-note">
            是否适合需由专业团队结合分期、组织状态、可用淋巴管与静脉情况、既往保守治疗和治疗目标综合判断。
          </p>
        </div>
      </div>

      <LvaAnastomosisDiagram language="zh" />

      <h3 className="subhead">研究数据</h3>
      <LvaEvidenceCharts language="zh" />

      <div className="panel mt-lg">
        <h3>2026 年立场文件与综述</h3>
        <p>
          WSRM 淋巴水肿工作组立场文件建议术前优化保守治疗与加压，术后定期评估并长期随访（最长 5 年）；这是立场文件，不是正式临床指南，也未规定术前必须治疗几个月。
          <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42805258/" target="_blank" rel="noreferrer">WSRM 立场文件 ↗</a>
        </p>
        <p>
          一篇为 AVF/AVLS 指南提供依据的下肢显微手术伞式综述支持在存在功能性淋巴管时评估 LVA，但纳入综述未发现随机试验，肢体体积或周径改善证据质量偏低。另一篇比较 LVA 与保守治疗的系统综述未发现肢体体积、患者报告结局或感染结局有统计学显著差异；这不等于证明 LVA 无效，结果仍受研究数量少、异质性和观察性设计限制。
          <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42208734/" target="_blank" rel="noreferrer">下肢显微手术伞式综述 ↗</a>
          <a className="clinical-inline-citation" href="https://doi.org/10.1016/j.cson.2026.100147" target="_blank" rel="noreferrer">LVA 与保守治疗比较综述 ↗</a>
        </p>
      </div>

      <div className="panel mt-lg">
        <h3>保守治疗与评估时机</h3>
        <p>
          默沙东诊疗手册专业版（2026 年 4 月更新）指出，保守治疗效果不佳时可考虑外科或显微外科治疗；同时说明这些技术尚未经过严格研究。该手册没有规定统一的先行治疗时长。
          <a className="clinical-inline-citation" href="https://www.msdmanuals.cn/professional/cardiovascular-disorders/lymphatic-disorders/lymphedema" target="_blank" rel="noreferrer">默沙东诊疗手册专业版 ↗</a>
        </p>
        <p>
          美国 AVF、AVLS 与 SVM 2022 专家意见共识未能就“保守治疗失败且 ISL 分期高于 II 期时考虑手术”这一联合命题达成共识，也没有给出统一时限。
          <a className="clinical-inline-citation" href="https://journals.sagepub.com/doi/pdf/10.1177/02683555211053532" target="_blank" rel="noreferrer">共识原文 ↗</a>
        </p>
        <p>
          意大利多学会 2026 年下肢静脉-淋巴疾病建议提出：下肢淋巴水肿应由有经验的团队先规范保守治疗至少 3 个月，再考虑手术；这是未评估证据质量的实践建议，不能直接作为上肢 LVA 的统一等待期。
          <a className="clinical-inline-citation" href="https://www.simcri.org/wp-content/uploads/2026/02/multy-specialty-reccomendations-for-tge-appropriate-SIMCRI-1.pdf#page=42" target="_blank" rel="noreferrer">下肢多学会建议原文 ↗</a>
        </p>
      </div>

      <h3 className="subhead">风险与局限</h3>
      <div className="grid grid-3">
        {riskList.map((r) => (
          <div className="mini-card mini-card--warn" key={r.title}>
            <h4>{r.title}</h4>
            <p>{r.text}</p>
            <a className="clinical-inline-citation" href={r.href} target="_blank" rel="noreferrer">{r.source} ↗</a>
          </div>
        ))}
      </div>

      <div className="panel mt-lg">
        <h3>吻合口闭塞与再次手术</h3>
        <p>
          吻合口可能未能保持通畅。若症状再次加重或检查提示闭塞，是否再次手术应由手术团队根据个人情况评估。
          <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42872205/" target="_blank" rel="noreferrer">2026 年通畅率系统综述 ↗</a>
        </p>
        <p>
          再次修复的发生率目前无法可靠估计。2022 年一篇下肢 LVA 系统综述在纳入研究中未找到手术修复的报告；这些研究多为异质性观察研究，因此“未报告”不等于风险为零，也不能代表上肢病例。
          <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/" target="_blank" rel="noreferrer">下肢 LVA 系统综述 ↗</a>
        </p>
      </div>

      <Callout kind="warn" title="手术时机">
        不能把「越早做越好」作为普遍结论。是否评估 LVA 需结合分期、保守治疗效果、可用淋巴管与受体静脉、以及手术目标讨论。
        <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5505824/" target="_blank" rel="noreferrer">临床综述 ↗</a>
      </Callout>

      <div className="panel mt-lg">
        <h3>术前咨询</h3>
        <ol className="ask-list">
          {askDoctor.map((q, i) => (
            <li key={q}>
              <span className="ask-num">{i + 1}</span>
              <span>{q}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
