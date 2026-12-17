import { sitePath } from '../sitePath'
import Citation from './Citation'

const directory = [
  {
    num: '01',
    title: '认识淋巴水肿',
    href: '/basics/#basics',
    desc: '定义、病因与分期。',
  },
  {
    num: '02',
    title: '淋巴系统图解',
    href: '/anatomy/#anatomy',
    desc: '查看三维淋巴系统模型。',
  },
  {
    num: '03',
    title: '治疗手段',
    href: '/treatments/',
    desc: '治疗路径、综合消肿治疗、手法引流及手术。',
  },
  {
    num: '04',
    title: '丹毒识别与预防',
    href: '/erysipelas/#erysipelas',
    desc: '识别症状，了解治疗与预防。',
  },
  {
    num: '05',
    title: '资料与声明',
    href: '/sources/#sources',
    desc: '指南、研究与 3D 模型来源。',
  },
]

export default function Overview() {
  return (
    <header className="page-head">
      <div className="container">
        <h2 className="overview-title">疾病概览</h2>
        <p className="page-meta">
          内容依据 <a href="https://pubmed.ncbi.nlm.nih.gov/39207406/" target="_blank" rel="noreferrer">ISL 2023</a>、
          <a href="https://xhyxzz.pumch.cn/article/doi/10.12290/xhyxzz.2025-0681" target="_blank" rel="noreferrer">肿瘤相关淋巴水肿 2025 共识</a> 和
          <a href="https://rs.yiigle.com/cmaid/1699172" target="_blank" rel="noreferrer">外周淋巴水肿分期 2026 共识</a>。
        </p>

        <div className="lede-grid">
          <div className="lede-text">
            <p className="lede">淋巴水肿是淋巴液回流受阻、积聚在组织中引起的慢性肿胀。</p>

            <div className="keyfacts">
              <h3>要点速览</h3>
              <dl>
                <dt>本质</dt>
                <dd>淋巴回流通道受损，淋巴液淤积于肢体（多为单侧）。<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></dd>
                <dt>常见人群</dt>
                <dd>乳腺癌腋窝淋巴结清扫后（上肢）；妇科肿瘤盆腔或腹股沟淋巴结清扫或放疗后（下肢）。<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></dd>
                <dt>基础治疗</dt>
                <dd>综合消肿治疗（CDT）通常结合压力治疗、运动和皮肤护理；手法引流可根据个人方案配合使用。<Citation href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf">ISL 2023</Citation></dd>
                <dt>手术选项</dt>
                <dd>LVA（淋巴管-静脉吻合）是部分患者可讨论的手术选择。<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation></dd>
                <dt>最需警惕</dt>
                <dd>淋巴水肿会增加蜂窝织炎风险。<Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation> 突发单侧肿痛应尽快就医，排查深静脉血栓。<Citation href="https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/">NHS：DVT</Citation></dd>
              </dl>
            </div>
          </div>

        </div>

        <nav className="toc-index" aria-label="内容导航">
          <h2 className="toc-index-title">内容导航</h2>
          <ol>
            {directory.map((d) => (
              <li key={d.num}>
                <a href={sitePath(d.href)}>
                  <span className="toc-index-num">{d.num}</span>
                  <span className="toc-index-body">
                    <strong>{d.title}</strong>
                    <span>{d.desc}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  )
}
