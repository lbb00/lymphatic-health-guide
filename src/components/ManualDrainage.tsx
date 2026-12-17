import { Section } from './ui'
import SLDTutorial from './SLDTutorial'
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './treatment-evidence.css'
import './citation.css'

const source = 'https://pubmed.ncbi.nlm.nih.gov/42700942/'
const uhn = 'https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/How_to_Do_Self_Lymphatic_Massage_Lower_Body.pdf'

export default function ManualDrainage() {
  const data = [
    { group: '压迫绷带', value: 19.67, display: '19.67%' },
    { group: '压迫绷带 + MLD', value: 22.23, display: '22.23%' },
  ]
  return <Section id="manual-drainage" title="手法引流" intro={<>手法淋巴引流（MLD）由受训治疗师实施；自我淋巴引流（SLD）是治疗师按个人情况教会的简化自我护理。<sup className="te-cite"><a href="https://www.nhs.uk/conditions/lymphoedema/treatment/" target="_blank" rel="noreferrer" aria-label="NHS：淋巴水肿治疗">1</a></sup></>}>
    <div className="te-role-grid">
      <article><h3>治疗师实施 · MLD</h3><p>由受训淋巴水肿治疗师评估和操作；是否加入 CDT、采用何种手法及路线，需按病情和治疗目标决定。</p></article>
      <article><h3>患者自我护理 · SLD</h3><p>治疗师示教后，在家按个人方案进行的简化动作。以下 UHN 教程是特定下肢流程的复习材料，不是通用引流路线。</p><a href={uhn} target="_blank" rel="noreferrer">UHN 下半身图解手册<sup className="te-cite">2</sup></a></article>
    </div>
    <figure className="te-evidence" aria-labelledby="md-evidence-title">
      <figcaption id="md-evidence-title"><span>研究数据 · 2026</span><h3 id="chapter-section-4">强化期患肢体积变化</h3><p>下肢 II–III 期；随机分组后完成研究的 31 条患肢</p></figcaption>
      <div className="te-chart" role="img" aria-label="4周后，压迫绷带组体积降低19.67%，压迫绷带加手法引流组降低22.23%；组间差异不显著。">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 52, bottom: 8, left: 8 }}>
            <CartesianGrid horizontal={false} stroke="#dbe4e8" />
            <XAxis type="number" domain={[0, 30]} unit="%" tick={{ fill: '#637781', fontSize: 12 }} />
            <YAxis type="category" dataKey="group" width={126} tick={{ fill: '#263d49', fontSize: 12 }} />
            <Tooltip formatter={(value) => [`${value}%`, '体积降低']} />
            <Bar dataKey="value" barSize={24} isAnimationActive={false}>
              {data.map((item) => <Cell key={item.group} fill={item.group.includes('MLD') ? '#537d8a' : '#9aafb5'} />)}
              <LabelList dataKey="display" position="right" fill="#263d49" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="te-chart-note">单盲随机非劣效试验；两组各随机 16 条患肢，5 天/周、共 4 周。31 条完成（压迫组 16，压迫 + MLD 组 15）。两组体积降低分别为 19.67±8.47% 与 22.23±8.74%，组间差异无统计学意义（p=0.466）。此图仅呈现两组均值，不能说明加用 MLD 优于单用压迫，也不能预测个人效果。<sup className="te-cite"><a href={source} target="_blank" rel="noreferrer" aria-label="2026 随机非劣效试验，PubMed">3</a></sup></p>
      <p className="te-limit">研究规模小、随访仅 4 周，且对象为 II–III 期下肢淋巴水肿；不能据此推断上肢、原发性水肿或长期维持期的 MLD 效果。</p>
    </figure>
    <SLDTutorial lang="zh" />
  </Section>
}
