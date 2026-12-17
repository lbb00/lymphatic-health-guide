import type { ReactNode } from 'react'
import { Section } from './ui'
import Citation from './Citation'
import AntibioticProphylaxis from './AntibioticProphylaxis'
import AcuteCompressionGuidance from './AcuteCompressionGuidance'
import AntibioticCourseGuidance from './AntibioticCourseGuidance'

const redFlags = [
  'Shaking chills, a high fever, or feeling very unwell',
  'Redness spreading quickly, or purple or black patches on the skin',
  'Confusion, dizziness, low blood pressure, or rapid breathing',
  'Sudden, marked swelling and severe pain in the affected limb, with coldness or unusual color (a blood clot must be ruled out)',
]
const prevention = [
  { title: 'Protect the skin barrier', text: 'Check the skin between the toes and on the lower legs every day; keep it clean and dry. Treat athlete’s foot carefully, since it is a common entry point for bacteria. Clean and disinfect bites and scratches promptly, then watch for changes.' },
  { title: 'Protect the skin', text: 'Cracks, cuts, and insect bites can let bacteria enter the skin. Keep skin clean, care for breaks promptly, and watch for changes.' },
  { title: 'Manage swelling', text: 'Lymphedema and other chronic swelling increase cellulitis risk. If infections recur, a clinician can assess swelling, venous insufficiency, eczema, and other risk factors.' },
]
function Callout({ kind, title, children }: { kind: 'danger' | 'warn' | 'info'; title: string; children: ReactNode }) { const label = kind === 'danger' ? 'Urgent' : kind === 'warn' ? 'Caution' : 'Key point'; return <div className={`callout callout--${kind}`}><div className="callout-head"><span className="callout-badge">{label}</span><strong>{title}</strong></div><div className="callout-body">{children}</div></div> }

export default function ErysipelasEnglish() {
  return <Section id="erysipelas" title="Erysipelas" intro={<>Erysipelas is a bacterial infection of the surface layers of the skin. Lymphedema increases the risk of cellulitis.<Citation href="https://www.skinhealthinfo.org.uk/condition/cellulitis-and-erysipelas/">BAD</Citation><Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></>}>
    <div className="grid grid-2">
      <div className="panel"><h3>Symptoms</h3><ul className="signs"><li><strong>Common local symptoms:</strong> painful, hot, swollen skin that may look red, purple, or darker.</li><li><strong>Whole-body symptoms:</strong> fever, chills, or feeling unwell.</li><li><strong>Common site:</strong> erysipelas often affects the legs or face; a previous episode increases risk.</li></ul><Citation href="https://www.skinhealthinfo.org.uk/condition/cellulitis-and-erysipelas/">BAD</Citation>
        <Callout kind="danger" title="Seek emergency care immediately if any of these occur"><ul className="red-flags">{redFlags.map((r, i) => <li key={r}>{r}{i === 3 && <> <Citation href="https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/">NHS: DVT</Citation></>}</li>)}</ul><Citation href="https://www.nhs.uk/conditions/cellulitis/">NHS</Citation></Callout>
        <div className="care-block"><strong>Sudden one-sided swelling and pain needs assessment</strong><p>Seek prompt medical assessment for possible deep vein thrombosis (DVT). DVT can also cause red, blue, or darkened skin. If swelling and pain occur with chest pain or breathlessness, call your local emergency number immediately.<Citation href="https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/">NHS: DVT</Citation></p></div>
      </div>
      <div className="panel"><h3>Care during an episode</h3><ol className="steps"><li><strong>Seek care early; do not wait for it to go away on its own.</strong> A clinician can decide whether antibiotics are needed. Finish the prescribed course.<Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE</Citation> Seek medical care promptly if symptoms worsen; contact your clinician for reassessment if there is no improvement after 48 hours of antibiotics.<Citation href="https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf">BLS/LSN 2025</Citation><AntibioticCourseGuidance language="en" /></li><li><strong>Rest and raise the affected limb.</strong> Raising it can reduce swelling.<Citation href="https://www.nhs.uk/conditions/cellulitis/">NHS</Citation></li><li><strong>Compression</strong><AcuteCompressionGuidance language="en" /></li><li><strong>Record the episode.</strong> Note the date, symptoms, treatment, and recovery to help your clinician assess whether prevention should be considered.<Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE</Citation></li></ol>
        <Callout kind="warn" title="If infections recur"><>Ask a clinician to assess skin breaks, chronic swelling, and other risk factors. Whether preventive antibiotics are appropriate depends on individual circumstances.<Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE</Citation></></Callout>
      </div>
    </div>
    <div className="grid grid-3 mt-lg">{prevention.map(p => <div className="mini-card" key={p.title}><h4>{p.title}</h4><p>{p.text}<Citation href={p.title.startsWith('Antibiotic') || p.title.startsWith('Manage') ? 'https://www.nice.org.uk/guidance/NG141/chapter/recommendations' : 'https://www.nhs.uk/conditions/cellulitis/'}>{p.title.startsWith('Antibiotic') || p.title.startsWith('Manage') ? 'NICE' : 'NHS'}</Citation>{p.title.startsWith('Manage') && <Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation>}</p></div>)}</div>
    <AntibioticProphylaxis lang="en" />
  </Section>
}
