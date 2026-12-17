import { sitePath } from '../sitePath'
import Citation from './Citation'

const directory = [
  ['01', 'About lymphedema', '/basics/#basics', 'Definition, causes and stages.'],
  ['02', 'The lymphatic system', '/anatomy/#anatomy', 'Explore 3D models of the lymphatic system.'],
  ['03', 'Treatments', '/treatments/', 'Treatment pathways, CDT, manual drainage and surgery.'],
  ['04', 'Recognizing and preventing infection', '/erysipelas/#erysipelas', 'Symptoms, treatment and prevention of cellulitis and erysipelas.'],
  ['05', 'Guidelines and sources', '/sources/#sources', 'Guidelines, research and 3D model credits.'],
]
export default function OverviewEn() {
  return <header className="page-head"><div className="container">
    <h2 className="overview-title">Overview</h2>
    <p className="page-meta">Based on <a href="https://pubmed.ncbi.nlm.nih.gov/39207406/" target="_blank" rel="noreferrer">ISL 2023</a>, <a href="https://xhyxzz.pumch.cn/article/doi/10.12290/xhyxzz.2025-0681" target="_blank" rel="noreferrer">2025 cancer-related lymphedema consensus</a>, and the <a href="https://rs.yiigle.com/cmaid/1699172" target="_blank" rel="noreferrer">2026 peripheral lymphedema staging consensus</a>.</p>
    <div className="lede-grid"><div className="lede-text">
      <p className="lede">Lymphedema is chronic swelling caused by a buildup of lymph fluid when drainage is impaired.<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></p>
      <div className="keyfacts"><h3>At a glance</h3><dl>
        <dt>What happens</dt><dd>Damage to lymphatic drainage pathways causes fluid to collect in a limb, often on one side.<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></dd>
        <dt>Who is affected</dt><dd>It can affect an arm after axillary lymph node removal for breast cancer, or a leg after pelvic or groin lymph node removal or radiation therapy.<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></dd>
        <dt>Foundation care</dt><dd>Complete decongestive therapy (CDT) usually combines compression, exercise and skin care; manual drainage may be included in an individual care plan.<Citation href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf">ISL 2023</Citation></dd>
        <dt>Surgery</dt><dd>Lymphaticovenous anastomosis (LVA) connects lymph vessels to a vein to create another route for lymph. It is a surgical option for some patients to discuss with their care team.<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></dd>
        <dt>Watch for</dt><dd>Lymphedema raises the risk of cellulitis.<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation> Sudden swelling and pain in one limb needs prompt assessment for deep vein thrombosis.<Citation href="https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/">NHS: DVT</Citation></dd>
      </dl></div>
    </div></div>
    <nav className="toc-index" aria-label="Guide contents"><h2 className="toc-index-title">Guide contents</h2><ol>{directory.map(([num,title,href,desc]) => <li key={num}><a href={sitePath(href)}><span className="toc-index-num">{num}</span><span className="toc-index-body"><strong>{title}</strong><span>{desc}</span></span></a></li>)}</ol></nav>
  </div></header>
}
