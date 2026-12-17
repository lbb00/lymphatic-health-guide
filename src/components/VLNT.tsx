import { Section } from './ui'
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './treatment-evidence.css'

const trial = 'https://doi.org/10.1007/s10549-016-3716-0'
const review = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6379660/'

export default function VLNT() {
  const data = [
    { group: 'VLNT + 6 个月治疗', value: 57, display: '57%' },
    { group: '6 个月治疗后停治', value: 18, display: '18%' },
  ]
  return <Section id="vlnt" title="血管化淋巴结移植（VLNT）" intro={<>VLNT 将带血供的淋巴结组织移植至受累区域。它是经专科评估后讨论的手术选择，术后通常仍需持续随访与保守管理。<sup className="te-cite"><a href={trial} target="_blank" rel="noreferrer" aria-label="Dionyssiou 等，2016 随机对照试验">1</a></sup></>}>
    <div className="te-role-grid">
      <article><h3>术式与评估</h3><p>手术团队结合水肿部位、既往治疗、组织改变、影像，以及取淋巴结和移植部位的条件进行评估。现有资料不足以仅凭分期决定是否手术，也不能把单一研究结果当作个人预期。</p></article>
      <article><h3>供区风险</h3><p>取淋巴结可能损伤供区的淋巴回流，引起新的淋巴水肿；还需讨论手术部位相关并发症。供区选择和反向淋巴显影等风险控制方法应由手术团队说明。</p></article>
    </div>
    <figure className="te-evidence" aria-labelledby="vlnt-evidence-title">
      <figcaption id="vlnt-evidence-title"><span>随机对照试验 · 2016</span><h3>18 个月时过量肢体体积缩减</h3><p>乳癌相关继发性上肢淋巴水肿，ISL II 期女性，共 36 人，每组 18 人</p></figcaption>
      <div className="te-chart" role="img" aria-label="第18个月过量肢体体积缩减率：VLNT加6个月物理治疗和压力治疗组57%；仅接受6个月物理治疗和压力治疗的对照组18%。对照组在末次评估前12个月未继续物理或压力治疗。">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 44, bottom: 8, left: 8 }}>
            <CartesianGrid horizontal={false} stroke="#dbe4e8" />
            <XAxis type="number" domain={[0, 70]} unit="%" tick={{ fill: '#637781', fontSize: 12 }} />
            <YAxis type="category" dataKey="group" width={148} tick={{ fill: '#263d49', fontSize: 12 }} />
            <Tooltip formatter={(value) => [`${value}%`, '过量体积缩减率']} />
            <Bar dataKey="value" barSize={24} isAnimationActive={false}>
              {data.map((item) => <Cell key={item.group} fill={item.group.includes('VLNT') ? '#537d8a' : '#9aafb5'} />)}
              <LabelList dataKey="display" position="right" fill="#263d49" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="te-chart-note">两组在前 6 个月接受各自分组治疗；对照组在第 18 个月末次评估前的 12 个月未接受物理或压力治疗。Cochrane 提取的过量体积缩减率为 57% 对 18%，估计组间差 39 个百分点（95% CI 30.63–47.37）。对照组没有持续接受标准 CDT，因此这项试验不能回答 VLNT 与持续标准 CDT 相比的效果。图中显示的是试验指标，不是“治愈率”或个人成功概率。<sup className="te-cite"><a href={review} target="_blank" rel="noreferrer" aria-label="Cochrane 系统综述，结果与证据评定">2</a></sup></p>
      <p className="te-limit">证据确定性极低，来自单个小型试验；人群仅为乳癌相关继发性上肢 II 期水肿女性。不能外推至原发性或下肢淋巴水肿，也不能据此比较其他手术。</p>
    </figure>
    <section className="te-risk" aria-labelledby="vlnt-risk-title">
      <h3 id="vlnt-risk-title">手术风险与证据边界</h3>
      <p>取淋巴结的供区本身可能发生淋巴水肿；发生率受供区、病例选择和风险控制方法影响。乳房重建合并 VLNT 的系统综述在结果中报告 772 人中有 4 人发生供区淋巴水肿（0.5%）；讨论部分写为 0.4%，两处数字不一致。这是特定手术人群，不能当作所有 VLNT 的通用发生率；该综述建议非大网膜供区使用反向淋巴显影。<sup className="te-cite"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11900231/" target="_blank" rel="noreferrer" aria-label="VLNT 与乳房重建系统综述，供区并发症">3</a></sup></p>
      <p>2026 年 161 例回顾性队列中报告 14 例并发症（8.7%），并发症见于腹股沟及侧胸供区。该单中心回顾性结果受供区病例数不均及选择影响，不代表各供区的因果风险比较。<sup className="te-cite"><a href="https://pubmed.ncbi.nlm.nih.gov/41959939/" target="_blank" rel="noreferrer" aria-label="2026 VLNT 供区及受区队列研究">4</a></sup></p>
    </section>
  </Section>
}
