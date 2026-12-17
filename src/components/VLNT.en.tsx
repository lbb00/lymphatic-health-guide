import { Section } from './ui'
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './treatment-evidence.css'

const trial = 'https://doi.org/10.1007/s10549-016-3716-0'
const review = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6379660/'

export default function VLNT() {
  const data = [
    { group: 'VLNT + 6 months of care', value: 57, display: '57%' },
    { group: '6 months of care, then none', value: 18, display: '18%' },
  ]
  return <Section id="vlnt" title="Vascularized lymph node transfer (VLNT)" intro={<>VLNT transfers lymph-node tissue with its blood supply to an affected region. It is a surgical option for specialist assessment; follow-up and conservative management usually continue after surgery.<sup className="te-cite"><a href={trial} target="_blank" rel="noreferrer" aria-label="Dionyssiou et al., 2016 randomized controlled trial">1</a></sup></>}>
    <div className="te-role-grid">
      <article><h3>Procedure and assessment</h3><p>The surgical team considers the affected site, prior treatment, tissue changes, imaging, and donor and recipient sites. Current evidence does not support choosing surgery from stage alone or treating one study result as an individual forecast.</p></article>
      <article><h3>Donor-site risk</h3><p>Removing lymph nodes can impair drainage and cause lymphedema at the donor site; other complications depend on the operative site. Discuss donor selection and risk-reduction measures, such as reverse lymphatic mapping, with the surgical team.</p></article>
    </div>
    <figure className="te-evidence" aria-labelledby="vlnt-evidence-title-en">
      <figcaption id="vlnt-evidence-title-en"><span>Randomized controlled trial · 2016</span><h3>Excess limb-volume reduction at 18 months</h3><p>36 women with secondary breast-cancer-related upper-limb lymphedema, ISL Stage II; 18 per group</p></figcaption>
      <div className="te-chart" role="img" aria-label="At month 18, excess limb-volume reduction was 57 percent with VLNT plus six months of physical and compression therapy, and 18 percent in the control group that received six months of physical and compression therapy. The control group did not continue physical or compression treatment during the 12 months before final assessment.">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 44, bottom: 8, left: 8 }}>
            <CartesianGrid horizontal={false} stroke="#dbe4e8" />
            <XAxis type="number" domain={[0, 70]} unit="%" tick={{ fill: '#637781', fontSize: 12 }} />
            <YAxis type="category" dataKey="group" width={148} tick={{ fill: '#263d49', fontSize: 12 }} />
            <Tooltip formatter={(value) => [`${value}%`, 'Excess volume reduction']} />
            <Bar dataKey="value" barSize={24} isAnimationActive={false}>
              {data.map((item) => <Cell key={item.group} fill={item.group.includes('VLNT') ? '#537d8a' : '#9aafb5'} />)}
              <LabelList dataKey="display" position="right" fill="#263d49" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="te-chart-note">The groups received their assigned treatments during the first six months; the control group did not receive physical or compression treatment during the 12 months before the month-18 final assessment. Cochrane extracted excess-volume reduction of 57% versus 18%, with an estimated between-group difference of 39 percentage points (95% CI 30.63–47.37). The control group did not continue standard CDT, so this trial cannot answer how VLNT compares with ongoing standard CDT. These are study outcomes, not a cure rate or an individual probability.<sup className="te-cite"><a href={review} target="_blank" rel="noreferrer" aria-label="Cochrane systematic review and evidence rating">2</a></sup></p>
      <p className="te-limit">Certainty was rated very low, based on one small trial. Participants were women with secondary breast-cancer-related Stage II upper-limb lymphedema. Results cannot be generalized to primary or lower-limb lymphedema or used to compare other operations.</p>
    </figure>
    <section className="te-risk" aria-labelledby="vlnt-risk-title-en">
      <h3 id="vlnt-risk-title-en">Surgical risks and evidence limits</h3>
      <p>The donor site can develop lymphedema after lymph-node harvest. Risk varies with the donor site, patient selection, and risk-reduction methods. A systematic review of VLNT with breast reconstruction reported 4 cases among 772 patients (0.5%) in its results; its discussion states 0.4%, so the figures differ. This selected surgical population does not provide a general rate for all VLNT. The authors recommend reverse lymphatic mapping for non-omental donor sites.<sup className="te-cite"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11900231/" target="_blank" rel="noreferrer" aria-label="Systematic review of VLNT with breast reconstruction and donor-site complications">3</a></sup></p>
      <p>A 2026 retrospective cohort of 161 patients reported complications in 14 (8.7%), occurring in groin- and lateral-thoracic donor-site cases. The single-center design, uneven donor-site group sizes, and selection effects mean this is not a causal comparison of donor-site risks.<sup className="te-cite"><a href="https://pubmed.ncbi.nlm.nih.gov/41959939/" target="_blank" rel="noreferrer" aria-label="2026 cohort study of VLNT donor and recipient sites">4</a></sup></p>
    </section>
  </Section>
}
