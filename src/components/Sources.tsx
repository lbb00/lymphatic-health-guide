import { Section } from './ui'
import { sourceDateLabel } from './sourceDates'

const sourceGroups = [
  { heading: '国际共识', sources: [
  {
    title: '国际淋巴学会（ISL）2023 年外周淋巴水肿诊断与治疗共识',
    note: '国际共识 · 2023',
    href: 'https://pubmed.ncbi.nlm.nih.gov/39207406/',
    label: 'PubMed 39207406',
  },
  {
    title: 'ISL 2023 外周淋巴水肿共识全文',
    note: '国际淋巴学会 · PDF',
    href: 'https://www.oregon.gov/oha/HPA/DSI-HERC/MembersOnly/8.4h%20ILS%202023%20tx%20lymphedema%20statement.pdf',
    label: '全文 PDF',
  },
  ] },
  { heading: '中国共识与解读', sources: [
  {
    title: '外周淋巴水肿诊疗的中国专家共识（2020）',
    note: '中国 · 专家共识',
    href: 'https://doi.org/10.3760/cma.j.cn114453-20191126-00354',
    label: '中华整形外科杂志 · DOI',
  },
  {
    title: '外周淋巴水肿分期专家共识（2026版）',
    note: '中国 · 分期 · 2026',
    href: 'https://rs.yiigle.com/cmaid/1699172',
    label: '中华整形外科杂志 · DOI 10.3760/cma.j.cn114453-20260505-00092',
  },
  {
    title: '《外周淋巴水肿分期专家共识（2026版）》解读',
    note: '湖南医聊 · 湖南省肿瘤医院团队 · 媒体文章',
    href: 'https://www.sohu.com/a/1088271751_374113',
    label: '共识解读',
  },
  {
    title: '肿瘤相关淋巴水肿临床实践指导意见：中国专家共识（2025）',
    note: '中国 · 肿瘤相关淋巴水肿 · 2025',
    href: 'https://xhyxzz.pumch.cn/article/doi/10.12290/xhyxzz.2025-0681',
    label: '协和医学杂志 · DOI',
  },
  ] },
  { heading: '美国指南与专家共识', sources: [
  {
    title: '美国静脉与血管医学学会 · 淋巴水肿诊断和治疗专家意见共识',
    note: '美国 · 2022 年专家意见共识',
    href: 'https://journals.sagepub.com/doi/pdf/10.1177/02683555211053532',
    label: '专家共识原文',
  },
  {
    title: '乳腺癌相关淋巴水肿干预：APTA 肿瘤物理治疗学会临床实践指南',
    note: '美国 · 临床实践指南 · 乳腺癌相关淋巴水肿',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7412854/',
    label: '临床指南',
  },
  {
    title: '癌症治疗相关淋巴水肿症状管理指南（2020）',
    note: '美国肿瘤护理学会（ONS）· 指南补充材料',
    href: 'https://congress.ons.org/system/files/journal-article-pdfs/Lymphedema_Guideline_Supplement.pdf',
    label: 'ONS 指南',
  },
  ] },
  { heading: '美国与国际解剖资料', sources: [
  {
    title: '美国国家癌症研究所（NCI）· 淋巴水肿',
    note: '美国 · 患者资料',
    href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema',
    label: 'NCI',
  },
  {
    title: 'NCBI Bookshelf · 淋巴结与下肢淋巴引流解剖',
    note: '解剖参考',
    href: 'https://www.ncbi.nlm.nih.gov/books/NBK557717/',
    label: 'StatPearls · NCBI Bookshelf',
  },
  {
    title: 'NCBI Bookshelf · 淋巴系统解剖',
    note: 'StatPearls · NCBI Bookshelf',
    href: 'https://www.ncbi.nlm.nih.gov/books/NBK513247/',
    label: '解剖参考',
  },
  {
    title: 'NCBI Bookshelf · 胸导管解剖',
    note: '解剖参考',
    href: 'https://www.ncbi.nlm.nih.gov/books/NBK513227/',
    label: 'StatPearls · NCBI Bookshelf',
  },
  ] },
  { heading: '国际公共卫生资料', sources: [
  {
    title: '淋巴丝虫病',
    note: '世界卫生组织（WHO）· 疾病资料',
    href: 'https://www.who.int/news-room/fact-sheets/detail/lymphatic-filariasis',
    label: 'WHO',
  },
  ] },
  { heading: '意大利及国际多学会建议', sources: [
  {
    title: '下肢静脉与淋巴疾病管理多学科建议（2026）',
    note: '意大利及国际多学会 · 下肢淋巴水肿临床实践声明',
    href: 'https://www.simcri.org/wp-content/uploads/2026/02/multy-specialty-reccomendations-for-tge-appropriate-SIMCRI-1.pdf#page=42',
    label: '原文 PDF',
  },
  ] },
  { heading: '专业医学参考', sources: [
  {
    title: '默沙东诊疗手册专业版 · 淋巴水肿',
    note: '医学专业参考 · 病因、诊断、治疗与预后',
    href: 'https://www.msdmanuals.cn/professional/cardiovascular-disorders/lymphatic-disorders/lymphedema',
    label: 'MSD 诊疗手册',
  },
  ] },
  { heading: '英国指南与患者资料', sources: [
  {
    title: 'NHS · 淋巴水肿治疗',
    note: '英国 · 患者治疗信息',
    href: 'https://www.nhs.uk/conditions/lymphoedema/treatment/',
    label: 'NHS',
  },
  {
    title: '英国皮肤科医师协会（BAD）· 蜂窝织炎与丹毒',
    note: '英国 · 患者资料',
    href: 'https://www.skinhealthinfo.org.uk/condition/cellulitis-and-erysipelas/',
    label: 'BAD Patient Hub',
  },
  {
    title: 'NHS · 蜂窝织炎',
    note: '英国 · 患者资料',
    href: 'https://www.nhs.uk/conditions/cellulitis/',
    label: 'NHS',
  },
  {
    title: 'NHS · 深静脉血栓（DVT）',
    note: '英国 · 患者资料',
    href: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
    label: 'NHS',
  },
  {
    title: 'NHS · 淋巴水肿',
    note: '英国 · 患者资料',
    href: 'https://www.nhs.uk/conditions/lymphoedema/',
    label: 'NHS',
  },
  {
    title: 'NHS CHT · 淋巴水肿患者指南',
    note: '英国 · 感染时护理与复查记录',
    href: 'https://www.cht.nhs.uk/fileadmin/contentUploads/Services/Clinical/Oncology_Cancer_Services/Oncology/Gynae/UNDERSTANDING_LYMPHOEDEMA.pdf',
    label: 'PDF',
  },
  {
    title: 'CUH/NHS · 降低淋巴水肿风险',
    note: '剑桥大学医院 · 温度与日常护理',
    href: 'https://www.cuh.nhs.uk/patient-information/reducing-the-risk-of-developing-lymphoedema/',
    label: '患者资料',
  },
  {
    title: 'HEY/NHS · 下肢淋巴水肿',
    note: '下肢皮肤护理',
    href: 'https://www.hey.nhs.uk/patient-leaflet/lower-body-lymphoedema/',
    label: '患者资料',
  },
  {
    title: 'UHNM/NHS · 压力衣与日常护理',
    note: '穿戴、维护与皮肤护理',
    href: 'https://www.uhnm.nhs.uk/hospitals-and-services/lymphoedema/patient-information/',
    label: '患者资料',
  },
  {
    title: 'NICE NG141 · 蜂窝织炎和丹毒抗菌药物处方指南',
    note: '英国 · 抗菌药物处方指南',
    href: 'https://www.nice.org.uk/guidance/NG141/chapter/recommendations',
    label: 'NICE',
  },
  {
    title: 'NICE CG147 · 外周动脉疾病诊断与管理',
    note: '英国 · 临床指南',
    href: 'https://www.nice.org.uk/guidance/cg147/chapter/Recommendations',
    label: 'NICE',
  },
  {
    title: 'BLS/LSN · 淋巴水肿相关蜂窝织炎管理指南（2025）',
    note: '英国 · 淋巴水肿相关蜂窝织炎 · 2025',
    href: 'https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf',
    label: 'British Lymphology Society / Lymphoedema Support Network · August 2025',
  },
  ] },
  { heading: '压力治疗标准', sources: [
  {
    title: 'RAL 压力袜分级 I–IV',
    note: '德国皮肤科指南 · 标准压力范围',
    href: 'https://onlinelibrary.wiley.com/doi/full/10.1111/ddg.15161',
    label: 'Wiley · DOI 10.1111/ddg.15161',
  },
  {
    title: 'NHS 压力袜目录（2026）',
    note: '英国 · 对照欧洲 RAL 与 British Standard',
    href: 'https://nwknowledgenow.nhs.uk/wp-content/uploads/2026/04/NWICB-Compression-Formulary-April-2026-V1.1.pdf',
    label: 'NHS formulary',
  },
  ] },
  { heading: '澳大利亚与新西兰指南', sources: [
  {
    title: 'ALA · 淋巴水肿/慢性水肿相关蜂窝织炎立场文件（2026）',
    note: '澳大利亚与新西兰 · 成人 · 2026',
    href: 'https://www.lymphoedema.org.au/public/7/files/ALA_Cellulitis_Position_Paper_2026.pdf',
    label: 'Australasian Lymphology Association · August 2026',
  },
  ] },
  { heading: '国际学会文件', sources: [
  {
    title: '肢体淋巴水肿评估与管理立场文件（2026）',
    note: '世界重建显微外科学会 · PMID 42805258',
    href: 'https://pubmed.ncbi.nlm.nih.gov/42805258/',
    label: '学会立场文件',
  },
  {
    title: '下肢淋巴水肿显微手术伞式综述（2026）',
    note: '美国静脉论坛与美国静脉及淋巴学会 · PMID 42208734',
    href: 'https://pubmed.ncbi.nlm.nih.gov/42208734/',
    label: '系统综述',
  },
  ] },
  { heading: '研究论文与综述', sources: [
  {
    title: 'Visconti 等 · 外周淋巴水肿 LVA 汇流点切口策略（2025）',
    note: '前瞻性研究 · 60 名患者 · PMID 40080788',
    href: 'https://doi.org/10.1097/PRS.0000000000012075',
    label: 'Plastic and Reconstructive Surgery · CC BY 4.0',
  },
  {
    title: 'Karakawa 等 · 超显微淋巴静脉吻合缝线支架技术（2021）',
    note: '技术研究 · PMCID PMC8231290',
    href: 'https://doi.org/10.3390/jcm10122595',
    label: 'Journal of Clinical Medicine · DOI 10.3390/jcm10122595',
  },
  {
    title: 'Yang 等 · LVA 术中吻合与 ICG 淋巴造影图（2021）',
    note: '回顾性队列研究 · 8 名患者，9 条既往接受 VLNT 的下肢 · Figure 1',
    href: 'https://doi.org/10.3390/jcm10143121',
    label: 'Journal of Clinical Medicine · DOI 10.3390/jcm10143121 · CC BY 4.0',
  },
  {
    title: '超显微淋巴静脉吻合基础：吻合技术综述（第一部分）',
    note: 'Gabriele 等 · 2024 · 吻合方式图解来源',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11913007/',
    label: '综述 · PMID 40104161 · DOI 10.53045/jprs.2023-0017',
  },
  {
    title: 'Koelmeyer 等 · ICG 引导下的个体化保守淋巴水肿管理',
    note: '个体化引流路径研究',
    href: 'https://doi.org/10.1089/lrb.2020.0090',
    label: 'DOI 10.1089/lrb.2020.0090',
  },
  {
    title: 'Mihara 等 · LVA 联合消肿治疗随机临床试验（2024）',
    note: '随机临床试验 · 2024',
    href: 'https://doi.org/10.1093/bjs/znad372',
    label: 'DOI 10.1093/bjs/znad372',
  },
  {
    title: 'LVA 淋巴静脉旁路：技术与患者选择',
    note: 'Baltzer 等 · 2017 · PMID 28740763',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5505824/',
    label: '临床综述',
  },
  {
    title: '下肢 LVA 系统综述',
    note: '2019 · PMCID PMC7192660',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7192660/',
    label: '系统综述',
  },
  {
    title: '下肢 LVA 结局系统综述',
    note: 'Verhey 等 · 2022 · PMID 36225843',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/',
    label: '系统综述',
  },
  {
    title: '淋巴水肿评估与治疗综述',
    note: '2022 · PMCID PMC9762993',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/',
    label: '临床综述',
  },
  {
    title: 'Suzuki 等 2019 · ICG 观察 LVA 吻合口通畅率',
    note: '吻合口通畅研究 · 2019',
    href: 'https://pubmed.ncbi.nlm.nih.gov/30442581/',
    label: 'PMID 30442581',
  },
  {
    title: '腋窝淋巴结清扫时即时淋巴重建研究',
    note: 'Buchan 等 · PMID 35370119',
    href: 'https://pubmed.ncbi.nlm.nih.gov/35370119/',
    label: '原始研究',
  },
  {
    title: 'Kang 等 2026 · 下肢 LVA 的血流动力学再评估',
    note: '下肢 LVA 研究 · 2026',
    href: 'https://doi.org/10.3390/jcm15041594',
    label: 'DOI 10.3390/jcm15041594',
  },
  {
    title: 'LVA 与保守治疗比较系统综述（2026）',
    note: 'DOI 10.1016/j.cson.2026.100147',
    href: 'https://doi.org/10.1016/j.cson.2026.100147',
    label: '系统综述',
  },
  {
    title: 'Fabi 等 2026 · 超显微 LVA 通畅率系统综述',
    note: '系统综述 · 2026',
    href: 'https://pubmed.ncbi.nlm.nih.gov/42872205/',
    label: 'PMID 42872205',
  },
  {
    title: '减重干预与乳腺癌相关淋巴水肿随机试验',
    note: 'WISER Survivor · 351 人 · PMCID PMC6696732',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6696732/',
    label: '随机试验',
  },
  {
    title: 'Duygu-Yildiz 等 · 下肢淋巴水肿强化期 MLD 随机非劣效试验（2026）',
    note: 'II–III 期下肢淋巴水肿 · 32 条患肢随机分组 · PMID 42700942',
    href: 'https://pubmed.ncbi.nlm.nih.gov/42700942/',
    label: '随机非劣效试验',
  },
  {
    title: 'De Vrieze 等 · EFforT-BCRL 多中心随机试验（2022）',
    note: '乳癌相关慢性单侧上肢淋巴水肿 · 194 人 · PMID 35428594',
    href: 'https://pubmed.ncbi.nlm.nih.gov/35428594/',
    label: '随机对照试验',
  },
  {
    title: 'Dionyssiou 等 · 乳癌相关 II 期淋巴水肿游离淋巴结移植随机试验（2016）',
    note: '继发性上肢淋巴水肿 · 36 人 · DOI 10.1007/s10549-016-3716-0',
    href: 'https://doi.org/10.1007/s10549-016-3716-0',
    label: '随机对照试验',
  },
  {
    title: 'Markkula 等 · 乳癌治疗后淋巴水肿手术干预 Cochrane 系统综述（2019）',
    note: '包含 36 人 VLNT 随机试验；证据确定性极低 · PMCID PMC6379660',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6379660/',
    label: 'Cochrane 系统综述',
  },
  {
    title: 'Almadani 等 · VLNT 联合乳房重建系统综述（2025）',
    note: '重点包括供区并发症与医源性淋巴水肿 · PMCID PMC11900231',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11900231/',
    label: '系统综述',
  },
  {
    title: 'Kappos 等 · VLNT 供区与受区选择队列研究（2026）',
    note: '单中心回顾性队列 · 161 人 · PMID 41959939',
    href: 'https://pubmed.ncbi.nlm.nih.gov/41959939/',
    label: '队列研究',
  },
  ] },
  { heading: '自我引流教学资料', sources: [
  {
    title: '下半身自我淋巴引流手册',
    note: '加拿大大学健康网络（UHN）· 患者图解',
    href: 'https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/How_to_Do_Self_Lymphatic_Massage_Lower_Body.pdf',
    label: '原版图解 PDF',
  },
  {
    title: '自我淋巴引流：手法与安全说明',
    note: '英国淋巴学会（BLS）· 患者资料',
    href: 'https://www.thebls.com/public/uploads/documents/document-80231664448560.pdf',
    label: 'BLS PDF',
  },
  {
    title: 'NHS Wales 淋巴水肿网络 · 分部位自我引流手册',
    note: '按身体部位分类的患者图解',
    href: 'https://lwcn.nhs.wales/patient-information/leaflets/',
    label: 'NHS Wales Leaflets',
  },
  {
    title: '右上肢水肿自我引流步骤',
    note: '剑桥大学医院（NHS）· 患者指南',
    href: 'https://www.cuh.nhs.uk/patient-information/simple-lymphatic-drainage-sld-for-right-arm-oedema/',
    label: 'CUH/NHS',
  },
  {
    title: '会阴/生殖器淋巴水肿指南',
    note: 'NHS Wales 淋巴水肿网络 · 患者资料',
    href: 'https://lwcn.nhs.wales/files/management-of-genital-lymphoedema-pdf/',
    label: 'NHS Wales',
  },
  {
    title: 'NHS · 下肢简易淋巴引流 4 页手册（PDF）',
    note: '下肢 SLD 步骤图解 · PDF',
    href: 'https://www.wsh.nhs.uk/CMS-Documents/Patient-leaflets/Lymphoedema/6466-1-Simple-lymphatic-drainage-legs.pdf',
    label: 'Simple Lymphatic Drainage – Legs (PDF)',
  },
  {
    title: '自我引流视频示范',
    note: '加拿大大学健康网络（UHN）',
    href: 'https://www.uhn.ca/PrincessMargaret/PatientsFamilies/Specialized_Program_Services/Pages/lymphatic_self_massage.aspx',
    label: 'UHN 官方演示',
  },
  {
    title: '上肢自我引流视频示范',
    note: 'Lymphoedema Support Network（LSN）',
    href: 'https://www.youtube.com/watch?v=kLFq5ZZYeL0',
    label: '视频',
  },
  ] },
]

export default function Sources() {
  return (
    <Section
      id="sources"
      tone="soft"
      title="指南与资料"
    >
      {sourceGroups.map((group) => <section className="source-group" key={group.heading}>
        <h3>{group.heading}</h3>
        <div className="sources">
        {group.sources.map((s) => (
          <a className="source" key={s.title} href={s.href} target="_blank" rel="noreferrer">
            <strong>{s.title}</strong>
            <span>{s.note}</span>
            <em>{s.label}</em>
            <small className="source-date">{sourceDateLabel(s.href, 'zh')}</small>
          </a>
        ))}
        </div>
      </section>)}
      <h3 className="subhead">3D 模型来源与许可</h3>
      <p>首屏模型 <a href="https://sketchfab.com/3d-models/lymphatic-system-an-overview-00d877fa9fbc44218237dbc0a4cc96e1" target="_blank" rel="noreferrer">Lymphatic System: an overview</a> 由 E-learning UMCG 改编自邓迪大学 asieben 的作品，采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a> 许可；本站使用 <a href="https://sciencepedia-eight.vercel.app/en/human-atlas?system=lymphatic" target="_blank" rel="noreferrer">Sciencepedia 转换版本</a>。</p>
      <small className="source-date">模型与转换页面：{sourceDateLabel('https://sketchfab.com/3d-models/lymphatic-system-an-overview-00d877fa9fbc44218237dbc0a4cc96e1', 'zh')}；许可文本日期未注明</small>
      <p>首屏人体轮廓取自 <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noreferrer">BodyParts3D</a> 的皮肤模型，经 <a href="https://github.com/ashemag/human-atlas/blob/main/public/ATTRIBUTION.md" target="_blank" rel="noreferrer">Human Atlas</a> 转换并提取：BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International。</p>
      <small className="source-date">许可更新：2025-02-27</small>
      <h4>图解页模型</h4>
      <div className="sources">
        <a
          className="source"
          href="https://sketchfab.com/3d-models/lymphatic-system-286b841af50143e58d4c5fcbfd41fbbe"
          target="_blank"
          rel="noreferrer"
        >
          <strong>Lymphatic System · brianj.seely</strong>
          <span>全身淋巴系统模型，Sketchfab 官方嵌入</span>
          <em>CC BY 4.0</em>
          <small className="source-date">{sourceDateLabel('https://sketchfab.com/3d-models/lymphatic-system-286b841af50143e58d4c5fcbfd41fbbe', 'zh')}</small>
        </a>
        <a
          className="source"
          href="https://sketchfab.com/3d-models/lymphatic-system-an-overview-7d152f1d196a424480c9f7269252e0cf"
          target="_blank"
          rel="noreferrer"
        >
          <strong>Lymphatic system: an overview · paolo.voci</strong>
          <span>淋巴系统总览模型，Sketchfab 官方嵌入</span>
          <em>CC BY 4.0</em>
          <small className="source-date">{sourceDateLabel('https://sketchfab.com/3d-models/lymphatic-system-an-overview-7d152f1d196a424480c9f7269252e0cf', 'zh')}</small>
        </a>
      </div>


      <footer className="footer">
        <p>淋巴水肿科普指南 · 2026</p>
      </footer>
    </Section>
  )
}
