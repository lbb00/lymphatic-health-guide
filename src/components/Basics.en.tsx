import type { ReactNode } from 'react'
import { Section } from './ui'
import { StageChart } from './ClinicalEvidenceCharts'
import Citation from './Citation'

const causes = [
  { title: 'Cancer surgery and lymph node removal', text: 'Surgery involving lymph nodes in the armpit, pelvis, or groin can disrupt lymph drainage and lead to swelling.', sources: [{ label: 'NCI: Lymphedema', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' }] },
  { title: 'Radiation therapy', text: 'Radiation can cause scar tissue that blocks the flow of lymph fluid.', sources: [{ label: 'NCI: Lymphedema', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' }] },
  { title: 'Infection', text: 'Infection is associated with lymphedema risk. People with lymphedema are also at greater risk of cellulitis. Lymphatic filariasis can damage the lymphatic system and cause lymphedema, mainly in areas where it is endemic.', sources: [{ label: 'NCI: Lymphedema', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' }, { label: 'WHO: Lymphatic filariasis', href: 'https://www.who.int/news-room/fact-sheets/detail/lymphatic-filariasis' }] },
  { title: 'Other factors', text: 'Risk also varies with cancer type, location, and treatment. Being overweight or having obesity is another risk factor.', sources: [{ label: 'NCI: Lymphedema', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' }] },
]

function Callout({ title, children }: { title: string; children: ReactNode }) {
  return <div className="callout callout--info"><div className="callout-head"><span className="callout-badge">Key point</span><strong>{title}</strong></div><div className="callout-body">{children}</div></div>
}

export default function BasicsEnglish() {
  return (
    <Section id="basics" title="About lymphedema" intro={<>The lymphatic system collects fluid from tissues and supports immune function. After passing through lymphatic vessels and nodes, lymph returns to the veins: mainly through the right lymphatic duct from the upper right part of the body, and through the thoracic duct from most of the rest of the body. If surgery or radiation disrupts lymph flow, fluid can build up and cause swelling. <a className="clinical-inline-citation" href="https://www.ncbi.nlm.nih.gov/books/NBK513247/" target="_blank" rel="noreferrer" aria-label="Lymphatic system anatomy, NCBI Bookshelf">[Anatomy]</a> <a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer" aria-label="Lymphedema, National Cancer Institute">[NCI]</a> New or unexplained swelling should be assessed by a clinician.<Citation href="https://www.nhs.uk/conditions/lymphoedema/">NHS</Citation></>}>
      <div className="grid grid-2">
        <div className="panel"><h3>Causes</h3>
          <div className="cause-types">
            <div><strong>Primary</strong><p>Abnormal development, structure, or function of lymphatic vessels or nodes. It can appear at different ages and is sometimes inherited. <a className="clinical-inline-citation" href="https://doi.org/10.3760/cma.j.cn114453-20191126-00354" target="_blank" rel="noreferrer">Chinese consensus, 2020 ↗</a></p></div>
            <div><strong>Secondary</strong><p>Acquired lymphatic damage or impaired drainage, commonly after cancer surgery, radiation, infection, or injury. <a className="clinical-inline-citation" href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023 ↗</a></p></div>
          </div>
          <h4 className="cause-subheading">Common causes of secondary lymphedema</h4>
          <div className="cause-list">{causes.map(c => <div className="cause" key={c.title}><div><strong>{c.title}</strong><p>{c.text}</p><p className="clinical-citations">Sources: {c.sources.map((source,index)=><span key={source.href}>{index>0 && ' · '}<a className="clinical-inline-citation" href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></span>)}</p></div></div>)}</div>
        </div>
        <div className="panel"><h3>Stages</h3><StageChart language="en" /></div>
      </div>
      <div className="panel treatment-levels mt-lg"><h3>Treatment options</h3><div className="grid grid-2">
        <div><strong>Complete decongestive therapy (CDT)</strong><p>Care commonly has an intensive and a maintenance phase. It includes skin care, physical activity, and compression; manual lymphatic drainage (MLD) is included as indicated by the care plan and may be used as needed during maintenance. A specialist team tailors care to the cause, affected area, and findings. <a className="clinical-inline-citation" href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023 ↗</a> <a className="clinical-inline-citation" href="https://doi.org/10.3760/cma.j.cn114453-20191126-00354" target="_blank" rel="noreferrer">Chinese consensus, 2020 ↗</a></p></div>
        <div><strong>Breast cancer-related lymphedema by ISL stage</strong><p>For Stage I breast cancer-related lymphedema, the APTA guideline recommends an individually fitted compression garment, exercise, and education as first-line treatment; CDT may be considered if this is unsuccessful. For Stages II–III, it recommends CDT to reduce limb volume, with compression bandaging and exercise as key components. This guidance should not be assumed to apply to other causes. <a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7412854/" target="_blank" rel="noreferrer">APTA guideline, 2020 ↗</a></p></div>
        <div><strong>Additional therapies</strong><p>MLD alone has no established decongestive effect; in breast cancer-related studies, its additional effect on limb volume reduction alongside CDT is limited. Intermittent pneumatic compression and other options may be considered by the specialist team. <a className="clinical-inline-citation" href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023 ↗</a> <a className="clinical-inline-citation" href="https://doi.org/10.3760/cma.j.cn114453-20191126-00354" target="_blank" rel="noreferrer">Chinese consensus, 2020 ↗</a></p></div>
        <div><strong>Maintenance therapy for secondary lymphedema after cancer treatment</strong><p>For cancer-related secondary lymphedema, the ONS 2020 guideline conditionally suggests adding one active treatment to Phase II CDT self-management, such as manual lymphatic drainage, a compression pump, or resistance exercise. Evidence certainty is very low; options should be selected after patient-specific assessment. This recommendation should not be assumed to apply to primary lymphedema. <a className="clinical-inline-citation" href="https://congress.ons.org/system/files/journal-article-pdfs/Lymphedema_Guideline_Supplement.pdf" target="_blank" rel="noreferrer">ONS guideline supplement ↗</a></p></div>
      </div></div>
      <div className="grid grid-3 mt-lg">
        <div className="mini-card"><h4>Assessment of swelling</h4><p>Swelling can have different causes. A clinician may use medical history, examination, and tests to assess whether it is lymphedema.</p><a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a></div>
        <div className="mini-card"><h4 id="common-symptoms" data-toc>Common symptoms</h4><p>Lymphedema is swelling caused by lymph fluid buildup, not an infection that spreads between people. Heaviness and tightness are recognized symptoms.</p><a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a></div>
        <div className="mini-card"><h4>Treatment goals</h4><p>Lymphedema is a chronic condition. Treatment can relieve swelling and improve daily function, and usually requires ongoing management.</p><a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a></div>
      </div>
      <Callout title="Long-term care"><>Treatment, including surgery for selected people, aims to manage symptoms. Ongoing self-care and regular specialist follow-up remain important. <a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a></></Callout>
    </Section>
  )
}
