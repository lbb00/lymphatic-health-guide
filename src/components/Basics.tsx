import { Callout, Section } from './ui'
import { StageChart } from './ClinicalEvidenceCharts'
import Citation from './Citation'

const causes = [
  {
    title: '肿瘤手术 · 淋巴结清扫',
    text: '乳腺癌腋窝淋巴结手术、妇科肿瘤盆腔或腹股沟淋巴结手术，都可能影响淋巴液回流，造成肢体或其他部位肿胀。',
    sources: [{ label: 'NCI：淋巴水肿', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' }],
  },
  {
    title: '放射治疗',
    text: '放射治疗可能形成瘢痕组织，阻碍淋巴液回流。',
    sources: [{ label: 'NCI：淋巴水肿', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' }],
  },
  {
    title: '感染',
    text: '感染与淋巴水肿风险有关；淋巴水肿患者也更容易发生蜂窝织炎。淋巴丝虫病会损伤淋巴系统并导致淋巴水肿，主要见于流行地区。',
    sources: [
      { label: 'NCI：淋巴水肿', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' },
      { label: 'WHO：淋巴丝虫病', href: 'https://www.who.int/news-room/fact-sheets/detail/lymphatic-filariasis' },
    ],
  },
  {
    title: '其他因素',
    text: '风险还与肿瘤类型、部位和治疗方式有关；超重或肥胖也是风险因素。',
    sources: [{ label: 'NCI：淋巴水肿', href: 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema' }],
  },
]

export default function Basics() {
  return (
    <Section
      id="basics"
      title="认识淋巴水肿"
      intro={
        <>
          淋巴系统收集组织间液并参与免疫。淋巴液经过淋巴管和淋巴结后回到静脉：身体右上部主要经右淋巴导管，其余大部分经胸导管。
          手术、放射治疗等可能损伤淋巴通路。回流受阻时，淋巴液在组织中积聚，可引起淋巴水肿。
          <a className="clinical-inline-citation" href="https://www.ncbi.nlm.nih.gov/books/NBK513247/" target="_blank" rel="noreferrer" aria-label="淋巴系统解剖，NCBI Bookshelf">[淋巴系统解剖]</a>
          <a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer" aria-label="淋巴水肿，National Cancer Institute">[NCI]</a>
          {' '}新出现或原因不明的肿胀应就医评估。<Citation href="https://www.nhs.uk/conditions/lymphoedema/">NHS</Citation>
        </>
      }
    >
      <div className="grid grid-2">
        <div className="panel">
          <h3>病因</h3>
          <div className="cause-types">
            <div><strong>原发性</strong><p>淋巴管或淋巴结发育、结构或功能异常；可在不同年龄出现，部分与遗传有关。<a className="clinical-inline-citation" href="https://doi.org/10.3760/cma.j.cn114453-20191126-00354" target="_blank" rel="noreferrer">中国共识，2020 ↗</a></p></div>
            <div><strong>继发性</strong><p>淋巴系统后天受损或回流受阻，常见原因包括肿瘤手术、放射治疗、感染或外伤。<a className="clinical-inline-citation" href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023 ↗</a></p></div>
          </div>
          <h4 className="cause-subheading">继发性淋巴水肿的常见原因</h4>
          <div className="cause-list">
            {causes.map((c) => (
              <div className="cause" key={c.title}>
                <div>
                  <strong>{c.title}</strong>
                  <p>{c.text}</p>
                  <p className="clinical-citations">来源：{c.sources.map((source, index) => <span key={source.href}>{index > 0 && ' · '}<a className="clinical-inline-citation" href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></span>)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h3>分期</h3>
          <StageChart language="zh" />
        </div>
      </div>

      <div className="panel treatment-levels mt-lg">
        <h3>治疗选择</h3>
        <div className="grid grid-2">
          <div>
            <strong>基础治疗：综合消肿治疗（CDT）</strong>
            <p>通常分强化期与维持期，包含皮肤护理、活动锻炼、压力治疗；手法淋巴引流（MLD）按治疗方案纳入，维持期可按需使用。方案由专业团队结合病因、受累部位和表现制定。<a className="clinical-inline-citation" href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023 ↗</a> <a className="clinical-inline-citation" href="https://doi.org/10.3760/cma.j.cn114453-20191126-00354" target="_blank" rel="noreferrer">中国共识，2020 ↗</a></p>
          </div>
          <div>
            <strong>乳腺癌相关淋巴水肿的分期治疗</strong>
            <p>APTA 指南建议：乳腺癌相关淋巴水肿 I 期以个体化选配压力衣、锻炼和健康教育作为一线治疗；效果不足时可考虑 CDT。II–III 期采用 CDT 减少肢体体积，压力包扎与锻炼是关键组成。该分层不直接外推至其他病因。<a className="clinical-inline-citation" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7412854/" target="_blank" rel="noreferrer">APTA 指南，2020 ↗</a></p>
          </div>
          <div>
            <strong>辅助治疗</strong>
            <p>MLD 单独使用的消肿效果不确切；在乳腺癌相关研究中，MLD 对 CDT 缩减患肢体积的额外作用有限。间歇气压治疗等可由专业团队评估后纳入方案。<a className="clinical-inline-citation" href="https://isl.arizona.edu/sites/default/files/2024-11/THE-DIAGNOSIS-AND-TREATMENT-OF-PERIPHERAL-LYMPHEDEMA-2023-CONSENSUS-DOCUMENT-OF-THE-INTERNATIONAL-SOCIETY-OF-LYMPHOLOGY.pdf" target="_blank" rel="noreferrer">ISL 2023 ↗</a> <a className="clinical-inline-citation" href="https://doi.org/10.3760/cma.j.cn114453-20191126-00354" target="_blank" rel="noreferrer">中国共识，2020 ↗</a></p>
          </div>
          <div>
            <strong>癌症治疗后继发性淋巴水肿的维持治疗</strong>
            <p>ONS 2020 指南针对癌症治疗相关继发性淋巴水肿，有条件建议在 CDT 维持期自我管理基础上加入一种主动治疗，例如手法淋巴引流、压力泵或阻力运动；证据确定性很低，具体选择需结合患者情况评估。该建议不应外推至原发性淋巴水肿。<a className="clinical-inline-citation" href="https://congress.ons.org/system/files/journal-article-pdfs/Lymphedema_Guideline_Supplement.pdf" target="_blank" rel="noreferrer">ONS 指南补充材料 ↗</a></p>
          </div>
        </div>
      </div>

      <div className="grid grid-3 mt-lg">
        <div className="mini-card">
          <h4>肿胀的鉴别诊断</h4>
          <p>肿胀可能有不同原因。医生会结合病史、体格检查及必要检查判断是否为淋巴水肿。</p>
          <a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a>
        </div>
        <div className="mini-card">
          <h4 id="common-symptoms" data-toc>常见症状</h4>
          <p>除了肿胀，患处发沉、发紧也是常见症状。</p>
          <a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a>
        </div>
        <div className="mini-card">
          <h4>治疗目标</h4>
          <p>淋巴水肿属于慢性病程，可通过治疗减轻肿胀并改善日常功能，通常需要持续管理。</p>
          <a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a>
        </div>
      </div>

      <Callout kind="info" title="长期管理">
        淋巴水肿需要<strong>长期自我管理和定期专业随访</strong>。
        手术（LVA）是部分患者的选择之一，治疗目标是控制症状。<a className="clinical-inline-citation" href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema" target="_blank" rel="noreferrer">NCI ↗</a>
      </Callout>
    </Section>
  )
}
