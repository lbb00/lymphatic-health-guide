import { Section } from './ui'
import SLDTutorial from './SLDTutorial'
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './treatment-evidence.css'
import './citation.css'

const source = 'https://pubmed.ncbi.nlm.nih.gov/42700942/'
const uhn = 'https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/How_to_Do_Self_Lymphatic_Massage_Lower_Body.pdf'

export default function ManualDrainage() {
  const data = [
    { group: 'Compression bandaging', value: 19.67, display: '19.67%' },
    { group: 'Bandaging + MLD', value: 22.23, display: '22.23%' },
  ]
  return <Section id="manual-drainage" title="Manual lymphatic drainage" intro={<>Manual lymphatic drainage (MLD) is performed by a trained therapist. Self lymphatic drainage (SLD) is a simplified self-care technique taught for an individual.<sup className="te-cite"><a href="https://www.nhs.uk/conditions/lymphoedema/treatment/" target="_blank" rel="noreferrer" aria-label="NHS: lymphoedema treatment">1</a></sup></>}>
    <div className="te-role-grid">
      <article><h3>Therapist-delivered · MLD</h3><p>A trained lymphoedema therapist assesses and performs MLD. Whether it is included in CDT, and which technique or route is used, depends on the condition and treatment goals.</p></article>
      <article><h3>Patient self-care · SLD</h3><p>A simplified technique taught by a therapist for use at home as part of an individual plan. The UHN tutorial below reviews one specific lower-body sequence; it is not a universal drainage route.</p><a href={uhn} target="_blank" rel="noreferrer">UHN illustrated lower-body guide<sup className="te-cite">2</sup></a></article>
    </div>
    <figure className="te-evidence" aria-labelledby="md-evidence-title-en">
      <figcaption id="md-evidence-title-en"><span>Study data · 2026</span><h3 id="chapter-section-4">Change in limb volume during intensive treatment</h3><p>Stage II–III lower-limb lymphedema; 31 extremities completed the trial</p></figcaption>
      <div className="te-chart" role="img" aria-label="At four weeks, limb volume reduction was 19.67 percent with compression bandaging and 22.23 percent with compression plus manual lymphatic drainage; the between-group difference was not statistically significant.">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 52, bottom: 8, left: 8 }}>
            <CartesianGrid horizontal={false} stroke="#dbe4e8" />
            <XAxis type="number" domain={[0, 30]} unit="%" tick={{ fill: '#637781', fontSize: 12 }} />
            <YAxis type="category" dataKey="group" width={152} tick={{ fill: '#263d49', fontSize: 12 }} />
            <Tooltip formatter={(value) => [`${value}%`, 'Volume reduction']} />
            <Bar dataKey="value" barSize={24} isAnimationActive={false}>
              {data.map((item) => <Cell key={item.group} fill={item.group.includes('MLD') ? '#537d8a' : '#9aafb5'} />)}
              <LabelList dataKey="display" position="right" fill="#263d49" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="te-chart-note">Single-blind randomized non-inferiority trial; 16 extremities per group randomized, treated five days a week for four weeks. Thirty-one completed (compression n=16; compression + MLD n=15). Volume reduction was 19.67±8.47% and 22.23±8.74%, respectively; the between-group difference was not statistically significant (p=0.466). The chart shows group means only; it does not show that adding MLD is superior to compression alone or predict an individual result.<sup className="te-cite"><a href={source} target="_blank" rel="noreferrer" aria-label="2026 randomized non-inferiority trial, PubMed">3</a></sup></p>
      <p className="te-limit">The trial was small and lasted only four weeks. It studied Stage II–III lower-limb lymphedema; findings cannot establish MLD effects for upper-limb disease, primary lymphedema, or long-term maintenance.</p>
    </figure>
    <SLDTutorial lang="en" />
  </Section>
}
