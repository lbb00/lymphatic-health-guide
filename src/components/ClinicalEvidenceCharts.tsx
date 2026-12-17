import { useState } from 'react'
import './clinical-evidence-charts.css'
import './citation.css'
import { Bar, BarChart, ErrorBar, ReferenceLine, ResponsiveContainer, Scatter, ScatterChart, XAxis, YAxis } from 'recharts'

type Language = 'zh' | 'en'
type CitationLinkProps = { href: string; label: string; number: number }

function CitationLink({ href, label, number }: CitationLinkProps) {
  return <a className="chart-reference" href={href} target="_blank" rel="noreferrer" aria-label={label}>[{number}]</a>
}

const stageCopy = {
  zh: {
    tabs: ['ISL 2023', '中国 2026'] as const,
    note: '用于描述患肢临床表现；评估结果需结合病史和检查。',
    islTitle: 'ISL 临床分期',
    chinaTitle: '中国临床分期',
    islStages: [
      ['0 期', '潜伏期', '尚无可见肿胀，但淋巴运输受损；症状可能尚未出现。'],
      ['I 期', '早期肿胀', '抬高患肢可减轻肿胀；组织按压可能出现凹陷。'],
      ['II 期', '持续性肿胀', '抬高通常不能使肿胀完全消退；早期可能有凹陷，随后组织可逐渐纤维化。'],
      ['III 期', '淋巴水肿性象皮肿', '肢体明显增大，可出现皮肤增厚及组织改变。'],
    ],
    chinaStages: [
      ['0 期', '潜伏期 / 亚临床期', '可有沉重、酸胀等感觉但无可见肿胀；体积差异＜5%。影像可无异常。'],
      ['I 期', '可逆性水肿期', '间歇性凹陷性水肿，平卧或抬高后消退；皮肤柔软无纤维化；体积差异 5%–＜10%。'],
      ['II 期', '持续性水肿期', '抬高后不能完全消退，组织增生、皮肤增厚，质地中度坚实；凹陷逐渐消失；体积差异 10%–＜20%。'],
      ['III 期', '纤维硬化期', '非凹陷性肿胀，纤维化与脂肪沉积明显，可有角化、色素沉着或感染；体积差异 20%–＜40%。'],
      ['IV 期', '终末象皮肿期', '象皮样肥大畸形，皮肤革样或疣状改变，常伴慢性溃疡、渗液和反复重症感染；活动受限、功能严重障碍；体积差异≥40%。'],
    ],
    noteLabel: '分期范围',
    china2026: '体积差异以健侧肢体或术前、治疗前基线为参照。判期依据相应临床症状体征和（或）该期任一影像指标；不一致时综合评估，以反映病情的较高分期为准。影像征象与节段划分见共识原文。',
  },
  en: {
    tabs: ['ISL 2023', 'China 2026'] as const,
    note: 'These systems describe clinical findings in the affected limb; assessment also considers history and tests.',
    islTitle: 'ISL clinical stages',
    chinaTitle: 'Chinese clinical stages',
    islStages: [
      ['Stage 0', 'Latent', 'No visible swelling yet, although lymph transport is impaired; symptoms may not have appeared.'],
      ['Stage I', 'Early swelling', 'Elevation can reduce swelling; pitting may occur when the tissue is pressed.'],
      ['Stage II', 'Persistent swelling', 'Elevation usually does not fully reduce swelling. Pitting may occur early, followed by gradual tissue fibrosis.'],
      ['Stage III', 'Lymphostatic elephantiasis', 'The limb is markedly enlarged, with possible skin thickening and tissue changes.'],
    ],
    chinaStages: [
      ['Stage 0', 'Latent / subclinical', 'Heaviness or aching may occur without visible swelling; limb volume difference <5%. Imaging may be normal.'],
      ['Stage I', 'Reversible edema', 'Intermittent pitting edema resolves with recumbency or elevation; soft skin without fibrosis; volume difference 5% to <10%.'],
      ['Stage II', 'Persistent edema', 'Elevation no longer fully resolves swelling. Tissue thickening and moderate firmness develop as pitting fades; volume difference 10% to <20%.'],
      ['Stage III', 'Fibrosclerotic', 'Non-pitting swelling with marked fibrosis and fat deposition; skin changes or recurrent infection may occur; volume difference 20% to <40%.'],
      ['Stage IV', 'End-stage elephantiasis', 'Marked elephantiasic enlargement and deformity with leathery or verrucous skin, commonly accompanied by chronic ulcers, drainage and recurrent severe infections; movement is restricted with severe functional impairment; volume difference ≥40%.'],
    ],
    noteLabel: 'Scope',
    china2026: 'Volume differences are compared with the unaffected limb or the preoperative/pretreatment baseline. Staging uses corresponding clinical signs and symptoms and/or any one imaging criterion for that stage. When findings differ, the higher stage that reflects disease severity is used after overall assessment. Imaging patterns and segment definitions are in the consensus.',
  },
} as const

export function StageChart({ language }: { language: Language }) {
  const copy = stageCopy[language]
  const isChinese = language === 'zh'
  const [system, setSystem] = useState<'isl' | 'china'>('isl')
  const stages = system === 'isl' ? copy.islStages : copy.chinaStages
  const source = system === 'isl'
    ? { href: 'https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf', label: 'ISL 2023 Consensus Document', number: 1 }
    : { href: 'https://rs.yiigle.com/cmaid/1699172', label: 'Chinese Expert Consensus on Peripheral Lymphedema Staging, 2026', number: 2 }
  return (
    <figure className="clinical-chart stage-chart" aria-labelledby={`stage-chart-title-${language}`}>
      <header className="chart-heading">
        <figcaption id={`stage-chart-title-${language}`} className="clinical-chart__title">
          {system === 'isl' ? copy.islTitle : copy.chinaTitle} <CitationLink number={source.number} href={source.href} label={source.label} />
        </figcaption>
      </header>
      <div className="stage-chart__tabs" role="group" aria-label={isChinese ? '选择分期体系' : 'Choose a staging system'}>
        {copy.tabs.map((tab, index) => {
          const selected = (index === 0) === (system === 'isl')
          return <button key={tab} type="button" aria-pressed={selected} onClick={() => setSystem(index === 0 ? 'isl' : 'china')}>{tab}</button>
        })}
      </div>
      <div>
      <ol className="stage-chart__list">
        {stages.map(([stage, name, description]) => (
          <li className="stage-chart__item" key={stage}>
            <span className="stage-chart__number">{stage}</span>
            <div className="stage-chart__description"><strong>{name}</strong>{description && <p>{description}</p>}</div>
          </li>
        ))}
      </ol>
      <div className="chart-footnote">
        <p><span className="chart-footnote__label">{copy.noteLabel}</span>{copy.note}</p>
        {system === 'china' && <p>{copy.china2026}</p>}
      </div>
      </div>
    </figure>
  )
}

const lvaCopy = {
  zh: {
    title: 'LVA 研究结果',
    kicker: '证据图表',
    anastomosis: '吻合口通畅率 · 术后 6 个月',
    anastomosisNote: 'Suzuki 等：18 名继发性上肢淋巴水肿患者，67 个吻合口。分母为吻合口数。',
    sideToEnd: '侧端',
    endToEnd: '端端',
    range: '治疗性 LVA 吻合口通畅率 · 文献报告范围',
    short: '短期 ≤12 个月',
    long: '长期 >12 个月',
    rangeNote: 'Fabi 等纳入 13 项研究（12 项观察性研究、1 项随机试验），共 1089 人。研究人群、评估方法和定义不同；范围不是置信区间、时间趋势或个人成功概率。偏倚风险严重。',
    mihara: '蜂窝织炎发作变化 · 随机试验',
    miharaDetail: 'Mihara 等：下肢继发性淋巴水肿，FAS n=225，比较 LVA+CDT 与 CDT。6 个月发作次数变化的组间差 −0.35 次（95% CI −0.62 至 −0.09）。存在改选治疗和结局缺失；FAS 与 PPS 分析不同，需谨慎解读。',
    estimate: '组间差',
    zero: '0',
    zeroNote: '0 表示无组间差异',
    xTitle: '组间差（次 / 6 个月）',
    kang: 'Kang 等综述提及部分研究报告 2 年闭塞率 64%；不是通用发生率。',
    direction: '各图对应不同研究与问题，不应横向比较治疗优劣。',
    source: '来源',
  },
  en: {
    title: 'LVA study findings',
    kicker: 'EVIDENCE FIGURES',
    anastomosis: 'Anastomosis patency · 6 months after surgery',
    anastomosisNote: 'Suzuki et al.: 18 patients with secondary upper-limb lymphedema; 67 anastomoses. Denominator is anastomoses.',
    sideToEnd: 'Side-to-end',
    endToEnd: 'End-to-end',
    range: 'Therapeutic LVA patency · reported literature ranges',
    short: 'Short term ≤12 months',
    long: 'Long term >12 months',
    rangeNote: 'Fabi et al. included 13 studies (12 observational and 1 randomized trial), totaling 1,089 people. Populations, assessment methods, and definitions varied; these ranges are not confidence intervals, a time trend, or an individual probability. Risk of bias was serious.',
    mihara: 'Change in cellulitis episodes · randomized trial',
    miharaDetail: 'Mihara et al.: secondary lower-limb lymphedema, FAS n=225, comparing LVA + CDT with CDT. The between-group difference in change over 6 months was −0.35 episodes (95% CI −0.62 to −0.09). Treatment switching and missing outcomes occurred; FAS and PPS analyses differed, so interpret cautiously.',
    estimate: 'Difference',
    zero: '0',
    zeroNote: '0 represents no between-group difference',
    xTitle: 'Between-group difference (episodes / 6 months)',
    kang: 'Kang et al. cite 64% occlusion at 2 years in some studies; this is not a general event rate.',
    direction: 'Each figure represents a different study and question; do not compare them as treatment rankings.',
    source: 'Source',
  },
} as const

function DotPlot({ language, copy }: { language: Language; copy: typeof lvaCopy[Language] }) {
  const plot = (value: number, open = false) => (
    <div className="dot-plot__track" aria-hidden="true">
      <ResponsiveContainer width="100%" height={24}>
        <ScatterChart accessibilityLayer={false} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
          <XAxis type="number" dataKey="percent" domain={[0, 100]} hide />
          <YAxis type="number" dataKey="row" domain={[0, 1]} hide width={0} />
          <Scatter data={[{ percent: value, row: 0.5 }]} shape="circle" fill={open ? '#fff' : '#175f7c'} stroke="#175f7c" strokeWidth={2} isAnimationActive={false} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
  return (
    <section className="evidence-chart-section" aria-labelledby={`lva-anastomosis-${language}`}>
      <div className="evidence-chart__heading">
        <span className="evidence-chart__index">01</span>
        <div><h4 id={`lva-anastomosis-${language}`}>{copy.anastomosis}</h4><p>{copy.anastomosisNote}</p></div>
      </div>
      <div className="dot-plot" role="img" aria-label={language === 'zh' ? `${copy.sideToEnd}：44 个中 14 个，32%；${copy.endToEnd}：23 个中 8 个，35%。` : `${copy.sideToEnd}: 14 of 44, 32%; ${copy.endToEnd}: 8 of 23, 35%.`}>
        <div className="dot-plot__axis"><div className="dot-plot__axis-line"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div></div>
        <div className="dot-plot__row"><span>{copy.sideToEnd}</span>{plot(32)}<strong>14/44 <small>· 32%</small></strong></div>
        <div className="dot-plot__row"><span>{copy.endToEnd}</span>{plot(35, true)}<strong>8/23 <small>· 35%</small></strong></div>
      </div>
      <p className="chart-source">{copy.source} <CitationLink number={1} href="https://pubmed.ncbi.nlm.nih.gov/30442581/" label="Suzuki et al., 2019, PMID 30442581" /> <span>Suzuki et al., 2019</span></p>
    </section>
  )
}

function RangePlot({ language, copy }: { language: Language; copy: typeof lvaCopy[Language] }) {
  const interval = (start: number, end: number) => (
    <span className="range-chart__track">
      <span className="range-chart__chart" aria-hidden="true">
        <ResponsiveContainer width="100%" height={13}>
          <BarChart accessibilityLayer={false} data={[{ label: '', start, width: end - start }]} layout="vertical" margin={{ top: 0, right: 0, bottom: 0, left: 0 }} barCategoryGap="0%">
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis type="category" dataKey="label" width={0} hide />
            <Bar dataKey="start" stackId="range" fill="transparent" stroke="none" isAnimationActive={false} />
            <Bar dataKey="width" stackId="range" fill="#175f7c" stroke="none" barSize={7} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </span>
    </span>
  )
  return (
    <section className="evidence-chart-section" aria-labelledby={`lva-range-${language}`}>
      <div className="evidence-chart__heading">
        <span className="evidence-chart__index">02</span>
        <div><h4 id={`lva-range-${language}`}>{copy.range}</h4></div>
      </div>
      <div className="range-chart" role="img" aria-label={language === 'zh' ? `${copy.short}：32% 至 93%；${copy.long}：36% 至 97%。` : `${copy.short}: 32 to 93 percent. ${copy.long}: 36 to 97 percent.`}>
        <div className="range-chart__axis"><div className="range-chart__axis-line"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div></div>
        <div className="range-chart__row"><span>{copy.short}</span>{interval(32, 93)}<strong>32–93%</strong></div>
        <div className="range-chart__row"><span>{copy.long}</span>{interval(36, 97)}<strong>36–97%</strong></div>
      </div>
      <p className="chart-note">{copy.rangeNote}</p>
      <p className="chart-source">{copy.source} <CitationLink number={2} href="https://pubmed.ncbi.nlm.nih.gov/42872205/" label="Fabi et al., 2026 systematic review, PMID 42872205" /> <span>Fabi et al., 2026</span></p>
    </section>
  )
}

function ForestPlot({ language, copy }: { language: Language; copy: typeof lvaCopy[Language] }) {
  const plotData = [{ estimate: -0.35, row: 0, interval: [0.27, 0.26] }]
  return (
    <section className="evidence-chart-section" aria-labelledby={`lva-rct-${language}`}>
      <div className="evidence-chart__heading">
        <span className="evidence-chart__index">03</span>
        <div><h4 id={`lva-rct-${language}`}>{copy.mihara}</h4><p>{copy.miharaDetail}</p></div>
      </div>
      <div className="forest-plot" role="img" aria-label={language === 'zh' ? '点估计 −0.35，95% 置信区间 −0.62 至 −0.09；置信区间未跨越无差异线。' : 'Point estimate −0.35, 95% confidence interval −0.62 to −0.09; the interval does not cross the no-difference line.'}>
        <div className="forest-plot__axis"><span>−0.8</span><span>−0.4</span><span>{copy.zero}</span><span>+0.4</span></div>
        <div className="forest-plot__track" aria-hidden="true">
          <ResponsiveContainer width="100%" height={27}>
            <ScatterChart accessibilityLayer={false} data={plotData} margin={{ top: 1, right: 0, bottom: 1, left: 0 }}>
              <XAxis type="number" dataKey="estimate" domain={[-0.8, 0.4]} hide />
              <YAxis type="number" dataKey="row" domain={[-1, 1]} hide width={0} />
              <ReferenceLine x={0} stroke="#53636d" strokeDasharray="3 3" className="forest-plot__zero" />
              <Scatter data={plotData} shape="diamond" fill="#fff" stroke="#14364d" strokeWidth={2} isAnimationActive={false}>
                <ErrorBar dataKey="interval" direction="x" width={5} stroke="#175f7c" strokeWidth={2} isAnimationActive={false} />
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="forest-plot__labels"><span>−0.62</span><strong>{copy.estimate} −0.35</strong><span>−0.09</span></div>
        <p className="forest-plot__caption">{copy.xTitle} · 95% CI · {copy.zeroNote}</p>
      </div>
      <p className="chart-source">{copy.source} <CitationLink number={3} href="https://doi.org/10.1093/bjs/znad372" label="Mihara et al., randomized trial, DOI 10.1093/bjs/znad372" /> <span>Mihara et al., randomized trial</span></p>
    </section>
  )
}

export function LvaEvidenceCharts({ language }: { language: Language }) {
  const copy = lvaCopy[language]
  return (
    <div className="clinical-chart-stack">
      <figure className="clinical-chart lva-chart" aria-labelledby={`lva-chart-title-${language}`}>
        <header className="chart-heading">
          <span className="chart-kicker">{copy.kicker}</span>
          <figcaption id={`lva-chart-title-${language}`} className="clinical-chart__title">{copy.title}</figcaption>
        </header>
        <DotPlot language={language} copy={copy}/>
        <RangePlot language={language} copy={copy}/>
        <ForestPlot language={language} copy={copy}/>
        <p className="chart-note chart-note--last"><CitationLink number={4} href="https://doi.org/10.3390/jcm15041594" label="Kang et al., 2026 review, DOI 10.3390/jcm15041594" /> {copy.kang}</p>
        <p className="chart-footnote__label">{copy.direction}</p>
      </figure>
    </div>
  )
}
