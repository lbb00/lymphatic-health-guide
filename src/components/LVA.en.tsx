import { Callout, Section } from './ui'
import { LvaEvidenceCharts } from './ClinicalEvidenceCharts'
import LvaAnastomosisDiagram from './LvaAnastomosisDiagram'

const candidates = [
  { text: 'LVA may be discussed when swelling or other symptoms continue to affect daily life despite appropriate conservative treatment.', label: 'Clinical review', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5505824/' },
  { text: 'Assessment should confirm usable functional lymphatic vessels and use imaging to help map them. Tissue changes and stage also inform the surgical assessment.', label: 'Surgical review', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/' },
  { text: 'If reducing recurrent cellulitis is the main goal, discuss that outcome separately. One randomized trial in secondary lower-limb lymphedema reported a between-group difference in the change in cellulitis episodes over six months; it cannot predict an individual result.', label: 'Mihara et al. randomized trial', href: 'https://doi.org/10.1093/bjs/znad372' },
  { text: 'The recipient vein also needs assessment because drainage after anastomosis depends on venous outflow; “early stage” or one clinical sign alone cannot determine suitability.', label: 'Lower-limb LVA systematic review', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/' },
]

const riskList = [
  { title: 'Anastomosis patency and closure', text: 'An anastomosis may close after surgery. Long-term patency has been studied, but estimates vary widely with follow-up, imaging methods, and definitions; they are not an individual success rate or a measure of symptom improvement.', href: 'https://pubmed.ncbi.nlm.nih.gov/42872205/', source: 'Fabi et al. systematic review' },
  { title: 'Recipient vein and reflux', text: 'Venous reflux has been reported and may affect drainage after anastomosis. The surgical team assesses the recipient vein and reflux in context.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/', source: 'Lower-limb LVA systematic review' },
  { title: 'Surgical complications', text: 'Lower-limb LVA studies have reported postoperative infection, bruising, lymphangitis, and anastomosis failure. Studies vary in population and reporting, so these data cannot estimate individual risk.', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/', source: 'Lower-limb LVA systematic review' },
]

const askDoctor = [
  'What stage is my lymphedema? Have I had ICG lymphography? Are there functional lymphatic vessels suitable for anastomosis?',
  'Do you perform side-to-end, end-to-end, or intussusception anastomosis? Why?',
  'What are your center’s actual LVA patency rates at 6–12 months, and how many people were followed?',
  'What benefit might I expect in my case, such as less swelling or fewer erysipelas episodes? Which patient data support that estimate?',
  'What happens if the anastomosis closes? What would the next steps be? Could my condition become worse than it is now?',
  'Are my leg veins suitable for surgery, given any varicose veins or impaired venous return?',
  'When could I return to daily activities, work, and driving?',
  'Will I still need lifelong compression garments and CDT? How should they be combined with surgery?',
  'What are the costs and insurance coverage? If the result is poor, could I have a second operation?',
  'If we continue conservative treatment, which measures should be reviewed and when? What changes should prompt another surgical assessment?',
]

export default function LVA() {
  return (
    <Section id="lva" title="LVA surgery" intro={<>Lymphaticovenous anastomosis (LVA) uses supermicrosurgery to connect a lymphatic vessel to a nearby small vein, creating another route for lymph flow. Assessment considers response to conservative care, imaging, and treatment goals; surgery does not replace ongoing management. Long-term patency data exist, but results vary widely and cannot predict an individual outcome. <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13661121/" target="_blank" rel="noreferrer">2026 patency systematic review ↗</a></>}>
      <div className="grid grid-2">
        <div className="panel"><h3>Surgical techniques</h3><ul className="signs">
          <li><strong>Supermicrosurgical anastomosis:</strong> A systematic review describes the small lymphatic vessels used in LVA as roughly 0.3–0.8 mm in diameter. The procedure requires specialized microsurgical techniques; imaging can help locate functional channels. <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7192660/" target="_blank" rel="noreferrer">Lower-limb LVA systematic review ↗</a></li>
          <li><strong>Side-to-end and end-to-end:</strong> End-to-end anastomosis connects the cut end of a lymphatic vessel to the cut end of a small vein. In one ICG study, six-month patency was similar for the two techniques; this study alone cannot determine which is best for an individual. <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/30442581/" target="_blank" rel="noreferrer">Suzuki et al. ↗</a></li>
          <li><strong>Prophylactic LVA:</strong> In a study of immediate lymphatic reconstruction during axillary node dissection for breast cancer, repeat ICG showed linear lymphatic flow in 12 of 15 patients. A systematic review lists the follow-up as 18 months. This is an imaging finding about lymphatic flow, not a 12/15 anastomosis patency rate, a general success rate, or a universal indication. <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/35370119/" target="_blank" rel="noreferrer">Buchan et al. original study ↗</a> <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42872205/" target="_blank" rel="noreferrer">Fabi et al. systematic review ↗</a></li>
        </ul><Callout kind="info" title="Surgical goal">LVA creates a local bypass from a lymphatic vessel to a vein. Long-term follow-up and conservative care may still be needed after surgery. <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/" target="_blank" rel="noreferrer">Surgical review ↗</a></Callout></div>
        <div className="panel"><h3>Preoperative assessment</h3><ul className="candidates">{candidates.map(c => <li key={c.label}>{c.text} <a className="clinical-inline-citation" href={c.href} target="_blank" rel="noreferrer">{c.label} ↗</a></li>)}</ul><p className="panel-note">Suitability is assessed from the disease stage, tissue, available lymphatic vessels and veins, prior conservative treatment, and treatment goals.</p></div>
      </div>
      <LvaAnastomosisDiagram language="en" />
      <h3 className="subhead">Research data</h3><LvaEvidenceCharts language="en" />
      <div className="panel mt-lg"><h3>Position paper and review (2026)</h3>
        <p>The WSRM lymphedema task force position paper recommends optimizing conservative treatment and compression before surgery, followed by regular assessment and long-term follow-up (up to 5 years). It is a position paper, not a formal clinical practice guideline, and does not specify a required preoperative treatment duration. <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42805258/" target="_blank" rel="noreferrer">WSRM position paper ↗</a></p>
        <p>An umbrella review supporting forthcoming AVF/AVLS guidance supports assessing LVA when functional lymphatic channels are present, but found no randomized trials among the included reviews and rated limb-volume or circumference evidence as low to very low quality. A separate systematic review comparing LVA with conservative therapy found no statistically significant differences in limb volume, patient-reported outcomes, or infection outcomes. This does not prove LVA is ineffective; the evidence remains limited by few studies, heterogeneity, and observational designs. <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42208734/" target="_blank" rel="noreferrer">Lower-limb microsurgery umbrella review ↗</a> <a className="clinical-inline-citation" href="https://doi.org/10.1016/j.cson.2026.100147" target="_blank" rel="noreferrer">LVA versus conservative therapy review ↗</a></p>
      </div>
      <div className="panel mt-lg"><h3>Conservative treatment and timing</h3>
        <p>The MSD Manual Professional Edition (last updated April 2026) says surgery, including microsurgical techniques, may be considered when conservative treatment is not effective; it also notes that these procedures have not been rigorously studied. It does not set a standard waiting period. <a className="clinical-inline-citation" href="https://www.msdmanuals.cn/professional/cardiovascular-disorders/lymphatic-disorders/lymphedema" target="_blank" rel="noreferrer">MSD Manual Professional Edition ↗</a></p>
        <p>The 2022 AVF, AVLS, and SVM expert opinion consensus did not reach consensus on the combined statement that surgery should be considered when conservative treatment has failed and ISL stage is above II; it gave no standard duration. <a className="clinical-inline-citation" href="https://journals.sagepub.com/doi/pdf/10.1177/02683555211053532" target="_blank" rel="noreferrer">Original consensus ↗</a></p>
        <p>For lower-limb lymphedema, 2026 Italian multi-society recommendations advise at least 3 months of conservative treatment by an experienced team before considering surgery. This is a good-practice statement based on unassessed evidence quality; it should not be used as a universal waiting period for upper-limb LVA. <a className="clinical-inline-citation" href="https://www.simcri.org/wp-content/uploads/2026/02/multy-specialty-reccomendations-for-tge-appropriate-SIMCRI-1.pdf#page=42" target="_blank" rel="noreferrer">Lower-limb recommendations ↗</a></p>
      </div>
      <h3 className="subhead">Risks and limitations</h3><div className="grid grid-3">{riskList.map(r => <div className="mini-card mini-card--warn" key={r.title}><h4>{r.title}</h4><p>{r.text}</p><a className="clinical-inline-citation" href={r.href} target="_blank" rel="noreferrer">{r.source} ↗</a></div>)}</div>
      <div className="panel mt-lg"><h3>Anastomosis closure and repeat surgery</h3>
        <p>An anastomosis may not remain open. If symptoms worsen again or imaging suggests closure, the surgical team should assess whether another operation is appropriate for the individual. <a className="clinical-inline-citation" href="https://pubmed.ncbi.nlm.nih.gov/42872205/" target="_blank" rel="noreferrer">2026 patency systematic review ↗</a></p>
        <p>The rate of repeat repair cannot be reliably estimated. A 2022 systematic review of lower-limb LVA found no reports of surgical revision in its included studies; these were heterogeneous observational studies, so “not reported” does not mean there is no risk, and the findings do not establish a rate for upper-limb cases. <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/" target="_blank" rel="noreferrer">Lower-limb LVA systematic review ↗</a></p>
      </div>
      <Callout kind="warn" title="Timing">“Earlier is always better” should not be treated as a general rule. Whether to assess LVA depends on stage, response to conservative treatment, available lymphatic vessels and recipient veins, and the treatment goal. <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5505824/" target="_blank" rel="noreferrer">Clinical review ↗</a></Callout>
      <div className="panel mt-lg"><h3>Questions to ask your doctor</h3><ol className="ask-list">{askDoctor.map((q,i)=><li key={q}><span className="ask-num">{i+1}</span><span>{q}</span></li>)}</ol></div>
    </Section>
  )
}
