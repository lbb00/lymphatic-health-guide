import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './treatment-evidence.css'

type Language = 'zh' | 'en'

const source = 'https://pubmed.ncbi.nlm.nih.gov/35428594/'

const copy = {
  zh: {
    kicker: '多中心随机对照试验 · 2022',
    title: '3 周后，三组消肿幅度相近',
    population: '乳癌治疗后慢性单侧上肢淋巴水肿',
    shared: '三组都接受教育、皮肤护理、加压和运动。3 周后，患肢超额体积比例均下降约 5 个百分点；研究未发现手法引流在这些治疗基础上带来有临床意义的额外改善。',
    groups: [
      { name: '透视引导手法引流', value: 5.3, label: '5.3', randomized: '随机 n=65', completed: '3 周 n=63' },
      { name: '传统手法引流', value: 5.2, label: '5.2', randomized: '随机 n=64', completed: '3 周 n=63' },
      { name: '模拟手法引流', value: 5.4, label: '5.4', randomized: '随机 n=65', completed: '3 周 n=64' },
    ],
    axis: '超额体积比例下降（百分点）',
    reduction: '超额体积比例下降',
    detailLabel: '查看组间差异与研究范围',
    detail: '图中“百分点”指患肢超额体积相对健侧体积比例的变化，并非整条手臂体积下降比例。透视引导与传统手法引流相差 0.0 个百分点（95% CI −2.0 至 2.1）；与模拟手法引流相差 −0.2 个百分点（95% CI −2.1 至 1.8）。194 人随机分组，三组分别为 65、64、65 人；3 周数据分别有 63、63、64 人。研究对象为乳癌治疗后 I–IIb 期慢性单侧上肢淋巴水肿，结果不能直接用于原发性、下肢或其他病因的淋巴水肿。',
    source: 'De Vrieze 等，EFforT-BCRL 原始试验',
    sourceLabel: 'PubMed 摘要与原文 ↗',
  },
  en: {
    kicker: 'Multicentre randomized trial · 2022',
    title: 'All three groups improved by a similar amount',
    population: 'Chronic unilateral breast-cancer-related upper-limb lymphedema',
    shared: 'All groups received education, skin care, compression, and exercise. After 3 weeks, excess-volume percentage fell by about 5 percentage points in each group. MLD added no clinically important benefit to this shared treatment.',
    groups: [
      { name: 'Fluoroscopy-guided MLD', value: 5.3, label: '5.3', randomized: 'Randomized n=65', completed: 'Week 3 n=63' },
      { name: 'Traditional MLD', value: 5.2, label: '5.2', randomized: 'Randomized n=64', completed: 'Week 3 n=63' },
      { name: 'Placebo MLD', value: 5.4, label: '5.4', randomized: 'Randomized n=65', completed: 'Week 3 n=64' },
    ],
    axis: 'Decrease in excess-volume percentage (percentage points)',
    reduction: 'Decrease in excess-volume percentage',
    detailLabel: 'Between-group differences and study population',
    detail: '“Percentage points” refers to the change in excess arm volume relative to the unaffected arm, not the percentage reduction in total arm volume. Fluoroscopy-guided versus traditional MLD: 0.0 points (95% CI −2.0 to 2.1); versus placebo MLD: −0.2 points (95% CI −2.1 to 1.8). The 194 participants were randomized into groups of 65, 64, and 65; week-3 data were available for 63, 63, and 64. The trial studied chronic unilateral upper-limb lymphedema after breast-cancer treatment (stages I–IIb); findings may not apply to primary, lower-limb, or other-cause lymphedema.',
    source: 'De Vrieze et al., EFforT-BCRL trial',
    sourceLabel: 'PubMed abstract and original article ↗',
  },
} as const

export default function CdtEvidence({ language }: { language: Language }) {
  const text = copy[language]
  const isEn = language === 'en'
  const data: Array<{ name: string; value: number; label: string }> = text.groups.map((group) => ({ ...group }))
  return (
    <figure className="te-evidence cdt-evidence" aria-labelledby={`cdt-evidence-title-${language}`}>
      <figcaption id={`cdt-evidence-title-${language}`}>
        <span>{text.kicker}</span>
        <h3>{text.title}</h3>
        <p>{text.population}</p>
      </figcaption>
      <p className="cdt-evidence__shared">{text.shared}<sup className="te-cite"><a href={source} target="_blank" rel="noreferrer" aria-label={isEn ? 'EFforT-BCRL trial, PubMed' : 'EFforT-BCRL 试验，PubMed'}>1</a></sup></p>
      <p className="cdt-evidence__axis-label">{text.axis}</p>
      <div className="te-chart cdt-evidence__chart" role="img" aria-label={isEn
        ? 'At week 3, excess-volume percentage decreased by 5.3 percentage points with fluoroscopy-guided MLD, 5.2 with traditional MLD, and 5.4 with placebo MLD. Randomized group sizes were 65, 64, and 65.'
        : '第 3 周时，透视引导 MLD 组超额体积比例下降 5.3 个百分点，传统 MLD 组下降 5.2 个百分点，模拟 MLD 组下降 5.4 个百分点。随机人数分别为 65、64、65 人。'}>
        <ResponsiveContainer width="100%" height={224}>
          <BarChart data={data} layout="vertical" margin={{ top: 6, right: 54, bottom: 8, left: 12 }}>
            <CartesianGrid horizontal={false} stroke="#dbe4e8" />
            <XAxis type="number" domain={[0, 7]} tick={{ fill: '#637781', fontSize: 12 }} />
            <YAxis type="category" dataKey="name" width={isEn ? 182 : 172} tick={{ fill: '#263d49', fontSize: 11 }} />
            <Tooltip formatter={(value) => [`${value}${isEn ? ' percentage points' : ' 个百分点'}`, text.reduction]} />
            <Bar dataKey="value" barSize={24} isAnimationActive={false}>
              {data.map((item, index) => <Cell key={item.name} fill={['#537d8a', '#7896a0', '#9aafb5'][index]} />)}
              <LabelList dataKey="label" position="right" fill="#263d49" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <details className="cdt-evidence__details">
        <summary>{text.detailLabel}</summary>
        <p>{text.detail}</p>
      </details>
      <p className="cdt-evidence__source">{text.source}: <a href={source} target="_blank" rel="noreferrer">{text.sourceLabel}</a></p>
    </figure>
  )
}
