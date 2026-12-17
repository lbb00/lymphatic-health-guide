import { Section } from './ui'
import { sourceDateLabel } from './sourceDates'

const groups = [
  { title: 'International consensus', sources: [
    ['ISL consensus on peripheral lymphedema (2023)', 'International Society of Lymphology', 'https://pubmed.ncbi.nlm.nih.gov/39207406/'],
    ['ISL consensus full text (2023)', 'International Society of Lymphology · PDF', 'https://www.oregon.gov/oha/HPA/DSI-HERC/MembersOnly/8.4h%20ILS%202023%20tx%20lymphedema%20statement.pdf'],
  ] },
  { title: 'China: consensus and interpretations', sources: [
    ['Chinese expert consensus on the diagnosis and treatment of peripheral lymphedema (2020)', 'China · expert consensus', 'https://doi.org/10.3760/cma.j.cn114453-20191126-00354'],
    ['Expert consensus on peripheral lymphedema staging (2026)', 'Chinese Journal of Plastic Surgery · DOI 10.3760/cma.j.cn114453-20260505-00092', 'https://rs.yiigle.com/cmaid/1699172'],
    ['Interpretation of the 2026 Chinese consensus on peripheral lymphedema staging', 'Consensus interpretation · Hunan Health Talk · Hunan Cancer Hospital lymphedema team · media article', 'https://www.sohu.com/a/1088271751_374113'],
    ['Clinical practice guidance on cancer-related lymphedema (2025)', 'Peking Union Medical College Journal', 'https://xhyxzz.pumch.cn/article/doi/10.12290/xhyxzz.2025-0681'],
  ] },
  { title: 'United States guidelines and expert consensus', sources: [
    ['AVF / AVLS / SVM expert consensus on lymphedema diagnosis and treatment (2022)', 'United States · expert opinion consensus', 'https://journals.sagepub.com/doi/pdf/10.1177/02683555211053532'],
    ['Interventions for breast cancer-related lymphedema: APTA clinical practice guideline', 'United States · guideline specific to breast cancer-related lymphedema', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7412854/'],
    ['ONS guideline for cancer treatment-related lymphedema symptom management (2020)', 'Oncology Nursing Society · guideline supplement', 'https://congress.ons.org/system/files/journal-article-pdfs/Lymphedema_Guideline_Supplement.pdf'],
  ] },
  { title: 'United States and anatomy references', sources: [
    ['Lymphedema', 'National Cancer Institute · patient information', 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema'],
    ['Lymph node and lower-limb lymphatic anatomy', 'StatPearls · NCBI Bookshelf', 'https://www.ncbi.nlm.nih.gov/books/NBK557717/'],
    ['Thoracic duct anatomy', 'StatPearls · NCBI Bookshelf', 'https://www.ncbi.nlm.nih.gov/books/NBK513227/'],
    ['Lymphatic system anatomy', 'StatPearls · NCBI Bookshelf', 'https://www.ncbi.nlm.nih.gov/books/NBK513247/'],
  ] },
  { title: 'International public-health information', sources: [
    ['Lymphatic filariasis', 'World Health Organization · fact sheet', 'https://www.who.int/news-room/fact-sheets/detail/lymphatic-filariasis'],
  ] },
  { title: 'Italy and international multisociety recommendations', sources: [
    ['Recommendations for lower-limb vein-lymphatic disorders (2026)', 'Italian and international societies · lower-limb good practice statement', 'https://www.simcri.org/wp-content/uploads/2026/02/multy-specialty-reccomendations-for-tge-appropriate-SIMCRI-1.pdf#page=42'],
  ] },
  { title: 'Medical references', sources: [
    ['MSD Manual Professional: Lymphedema', 'Professional medical reference · Chinese edition', 'https://www.msdmanuals.cn/professional/cardiovascular-disorders/lymphatic-disorders/lymphedema'],
  ] },
  { title: 'United Kingdom', sources: [
    ['Lymphoedema treatment', 'NHS · patient information', 'https://www.nhs.uk/conditions/lymphoedema/treatment/'],
    ['Cellulitis and erysipelas', 'British Association of Dermatologists · patient information', 'https://www.skinhealthinfo.org.uk/condition/cellulitis-and-erysipelas/'],
    ['Cellulitis', 'NHS · patient information', 'https://www.nhs.uk/conditions/cellulitis/'],
    ['Deep vein thrombosis (DVT)', 'NHS · patient information', 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/'],
    ['Lymphoedema', 'NHS · patient information', 'https://www.nhs.uk/conditions/lymphoedema/'],
    ['Understanding lymphoedema', 'NHS CHT · infection care and follow-up records', 'https://www.cht.nhs.uk/fileadmin/contentUploads/Services/Clinical/Oncology_Cancer_Services/Oncology/Gynae/UNDERSTANDING_LYMPHOEDEMA.pdf'],
    ['Reducing the risk of lymphoedema', 'Cambridge University Hospitals · patient information', 'https://www.cuh.nhs.uk/patient-information/reducing-the-risk-of-developing-lymphoedema/'],
    ['Lower-body lymphoedema', 'Hull University Teaching Hospitals · skin care', 'https://www.hey.nhs.uk/patient-leaflet/lower-body-lymphoedema/'],
    ['Compression garments and daily care', 'University Hospitals of North Midlands · patient information', 'https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/'],
    ['NG141: Cellulitis and erysipelas antimicrobial prescribing', 'NICE · guideline', 'https://www.nice.org.uk/guidance/NG141/chapter/recommendations'],
    ['CG147: Peripheral arterial disease diagnosis and management', 'NICE · guideline', 'https://www.nice.org.uk/guidance/cg147/chapter/Recommendations'],
    ['Cellulitis in lymphoedema (2025)', 'British Lymphology Society / Lymphoedema Support Network · professional guidance', 'https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf'],
  ] },
  { title: 'Compression standards', sources: [
    ['RAL compression stocking classes I–IV', 'German dermatology guideline · pressure ranges', 'https://onlinelibrary.wiley.com/doi/full/10.1111/ddg.15161'],
    ['Compression formulary (2026)', 'NHS · European RAL and British Standard comparison', 'https://nwknowledgenow.nhs.uk/wp-content/uploads/2026/04/NWICB-Compression-Formulary-April-2026-V1.1.pdf'],
  ] },
  { title: 'Australia and New Zealand', sources: [
    ['Management of cellulitis in lymphoedema/chronic oedema (2026)', 'Australasian Lymphology Association · adult position paper', 'https://www.lymphoedema.org.au/public/7/files/ALA_Cellulitis_Position_Paper_2026.pdf'],
  ] },
  { title: 'International society papers', sources: [
    ['Assessment and management of extremity lymphedema (2026)', 'World Society for Reconstructive Microsurgery · position paper · PMID 42805258', 'https://pubmed.ncbi.nlm.nih.gov/42805258/'],
    ['Microsurgical treatment of lower-limb lymphedema (2026)', 'American Venous Forum / American Vein and Lymphatic Society · umbrella review · PMID 42208734', 'https://pubmed.ncbi.nlm.nih.gov/42208734/'],
  ] },
  { title: 'Research papers and reviews', sources: [
    ['The confluence point: a new incision strategy for peripheral lymphedema (2025)', 'Visconti et al. · prospective study · PMID 40080788 · CC BY 4.0', 'https://doi.org/10.1097/PRS.0000000000012075'],
    ['Supermicrosurgical suture-stent technique for a lymphaticovenular bypass (2021)', 'Karakawa et al. · PMCID PMC8231290', 'https://doi.org/10.3390/jcm10122595'],
    ['Intraoperative LVA and ICG lymphography (2021)', 'Yang et al. · retrospective cohort: 8 patients, 9 lower limbs after VLNT · Figure 1 · CC BY 4.0', 'https://doi.org/10.3390/jcm10143121'],
    ['Fundamentals for supermicrosurgical lymphaticovenular anastomosis: Part 1', 'Gabriele et al. · 2024 · review and source for anastomosis diagrams · PMID 40104161', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11913007/'],
    ['ICG-guided personalized conservative management', 'Koelmeyer et al. · DOI 10.1089/lrb.2020.0090', 'https://doi.org/10.1089/lrb.2020.0090'],
    ['LVA with decongestive therapy: randomized trial (2024)', 'Mihara et al. · DOI 10.1093/bjs/znad372', 'https://doi.org/10.1093/bjs/znad372'],
    ['Lymphaticovenous bypass: adaptations and lessons learned', 'Baltzer et al. · 2017 · PMID 28740763', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5505824/'],
    ['LVA for lower-extremity lymphedema', 'Systematic review · 2019 · PMCID PMC7192660', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7192660/'],
    ['Lower-extremity LVA outcomes', 'Verhey et al. · 2022 · PMID 36225843', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/'],
    ['Lymphedema assessment and treatment review', '2022 · PMCID PMC9762993', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/'],
    ['ICG assessment of LVA patency (2019)', 'Suzuki et al. · PMID 30442581', 'https://pubmed.ncbi.nlm.nih.gov/30442581/'],
    ['Immediate lymphatic reconstruction after axillary dissection', 'Buchan et al. · PMID 35370119', 'https://pubmed.ncbi.nlm.nih.gov/35370119/'],
    ['Lower-limb LVA hemodynamics (2026)', 'Kang et al. · DOI 10.3390/jcm15041594', 'https://doi.org/10.3390/jcm15041594'],
    ['LVA patency systematic review (2026)', 'Fabi et al. · PMID 42872205', 'https://pubmed.ncbi.nlm.nih.gov/42872205/'],
    ['LVA versus conservative therapy systematic review (2026)', 'DOI 10.1016/j.cson.2026.100147', 'https://doi.org/10.1016/j.cson.2026.100147'],
    ['Weight-loss interventions for breast-cancer-related lymphedema', 'WISER Survivor randomized trial · 351 participants · PMCID PMC6696732', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6696732/'],
    ['Duygu-Yildiz et al. · randomized non-inferiority trial of intensive-phase MLD for lower-limb lymphedema (2026)', 'Stage II–III lower-limb lymphedema · 32 extremities randomized · PMID 42700942', 'https://pubmed.ncbi.nlm.nih.gov/42700942/'],
    ['De Vrieze et al. · EFforT-BCRL multicentre randomized trial (2022)', 'Chronic unilateral breast-cancer-related upper-limb lymphedema · 194 participants · PMID 35428594', 'https://pubmed.ncbi.nlm.nih.gov/35428594/'],
    ['Dionyssiou et al. · randomized trial of free lymph node transfer for Stage II breast-cancer-related lymphedema (2016)', 'Secondary upper-limb lymphedema · 36 participants · DOI 10.1007/s10549-016-3716-0', 'https://doi.org/10.1007/s10549-016-3716-0'],
    ['Markkula et al. · Cochrane review of surgical interventions for lymphedema after breast cancer treatment (2019)', 'Includes a 36-participant VLNT trial; very-low-certainty evidence · PMCID PMC6379660', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6379660/'],
    ['Almadani et al. · systematic review of VLNT with breast reconstruction (2025)', 'Includes donor-site complications and iatrogenic lymphedema · PMCID PMC11900231', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11900231/'],
    ['Kappos et al. · cohort study of VLNT donor- and recipient-site selection (2026)', 'Single-center retrospective cohort · 161 participants · PMID 41959939', 'https://pubmed.ncbi.nlm.nih.gov/41959939/'],
  ] },
  { title: 'Self-drainage materials', sources: [
    ['Lower-body self-lymphatic drainage guide', 'University Health Network · illustrated patient PDF', 'https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/How_to_Do_Self_Lymphatic_Massage_Lower_Body.pdf'],
    ['Self lymphatic drainage: technique and safety', 'British Lymphology Society · patient PDF', 'https://www.thebls.com/public/uploads/documents/document-80231664448560.pdf'],
    ['Self-lymphatic drainage leaflets by body area', 'Lymphoedema Network Wales · NHS Wales', 'https://lwcn.nhs.wales/patient-information/leaflets/'],
    ['Simple lymphatic drainage for the legs', 'NHS · illustrated PDF', 'https://www.wsh.nhs.uk/CMS-Documents/Patient-leaflets/Lymphoedema/6466-1-Simple-lymphatic-drainage-legs.pdf'],
    ['Simple lymphatic drainage for right-arm oedema', 'Cambridge University Hospitals · NHS patient guide', 'https://www.cuh.nhs.uk/patient-information/simple-lymphatic-drainage-sld-for-right-arm-oedema/'],
    ['Genital lymphoedema patient guide', 'Lymphoedema Network Wales · NHS Wales', 'https://lwcn.nhs.wales/files/management-of-genital-lymphoedema-pdf/'],
    ['Self lymphatic massage demonstrations', 'University Health Network · videos', 'https://www.uhn.ca/PrincessMargaret/PatientsFamilies/Specialized_Program_Services/Pages/lymphatic_self_massage.aspx'],
    ['Arm self-drainage demonstration', 'Lymphoedema Support Network (LSN) · video', 'https://www.youtube.com/watch?v=kLFq5ZZYeL0'],
  ] },
]

export default function Sources() {
  return <Section id="sources" tone="soft" title="Guidelines and sources">
    {groups.map(group => <section className="source-group" key={group.title}>
      <h3>{group.title}</h3>
      <div className="sources">{group.sources.map(([title, note, href]) => <a className="source" key={href} href={href} target="_blank" rel="noreferrer"><strong>{title}</strong><span>{note}</span><em>View reference ↗</em><small className="source-date">{sourceDateLabel(href, 'en')}</small></a>)}</div>
    </section>)}

    <h3 className="subhead">3D model credits and licenses</h3>
    <p>The home-page model, <a href="https://sketchfab.com/3d-models/lymphatic-system-an-overview-00d877fa9fbc44218237dbc0a4cc96e1" target="_blank" rel="noreferrer">Lymphatic System: an overview</a>, was adapted by E-learning UMCG from asieben’s University of Dundee work under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a>. This site uses the <a href="https://sciencepedia-eight.vercel.app/en/human-atlas?system=lymphatic" target="_blank" rel="noreferrer">Sciencepedia conversion</a>.</p>
    <small className="source-date">Model and conversion page: {sourceDateLabel('https://sketchfab.com/3d-models/lymphatic-system-an-overview-00d877fa9fbc44218237dbc0a4cc96e1', 'en')}; license date not stated</small>
    <p>The home-page body outline uses the <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noreferrer">BodyParts3D</a> skin model, extracted from the <a href="https://github.com/ashemag/human-atlas/blob/main/public/ATTRIBUTION.md" target="_blank" rel="noreferrer">Human Atlas</a> conversion: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.</p>
    <small className="source-date">License updated: 2025-02-27</small>
    <h4>Anatomy-page models</h4>
    <div className="sources">
      <a className="source" href="https://sketchfab.com/3d-models/lymphatic-system-286b841af50143e58d4c5fcbfd41fbbe" target="_blank" rel="noreferrer"><strong>Lymphatic System · brianj.seely</strong><span>Sketchfab model embedded in the anatomy section</span><em>CC BY 4.0</em><small className="source-date">{sourceDateLabel('https://sketchfab.com/3d-models/lymphatic-system-286b841af50143e58d4c5fcbfd41fbbe', 'en')}</small></a>
      <a className="source" href="https://sketchfab.com/3d-models/lymphatic-system-an-overview-7d152f1d196a424480c9f7269252e0cf" target="_blank" rel="noreferrer"><strong>Lymphatic system: an overview · paolo.voci</strong><span>Sketchfab model embedded in the anatomy section</span><em>CC BY 4.0</em><small className="source-date">{sourceDateLabel('https://sketchfab.com/3d-models/lymphatic-system-an-overview-7d152f1d196a424480c9f7269252e0cf', 'en')}</small></a>
    </div>
    <footer className="footer"><p>Lymphedema guide · 2026</p></footer>
  </Section>
}
