import { Callout, Section } from './ui'
import Citation from './Citation'

const redFlags = [
  '寒战、高热或全身不适明显',
  '红斑快速扩大，或出现紫癜、皮肤发黑',
  '意识改变、头晕、低血压、呼吸急促',
  '患肢突然显著肿胀、剧痛，伴发凉或颜色异常（需排除静脉血栓）',
]

const prevention = [
  {
    title: '保护皮肤',
    text: '每天检查足趾缝和小腿皮肤，保持清洁干燥；足癣（脚气）要认真治好——它是细菌进入的常见门户。蚊虫叮咬、刮伤后及时清洗消毒并观察。',
  },
  {
    title: '减少皮肤破损',
    text: '皮肤裂口、擦伤或蚊虫叮咬都可能成为细菌进入皮肤的入口；保持皮肤清洁，出现伤口后及时处理并留意变化。',
  },
  {
    title: '抗生素预防（需医生评估）',
    text: '不同指南的考虑门槛不完全相同。NICE 建议：过去 12 个月内至少两次、且曾住院治疗或接受专科指导的成人，可由专科医生共同评估是否试用预防性抗生素；若采用，青霉素 V 250 mg 每日两次，并至少每 6 个月复核。',
  },
  {
    title: '控制水肿',
    text: '淋巴水肿和其他慢性肿胀会增加蜂窝织炎风险。反复感染时，医生会一并评估水肿、静脉功能不全和湿疹等诱因。',
  },
]

export default function Erysipelas() {
  return (
    <Section
      id="erysipelas"
      title="丹毒防治"
      intro={
        <>
          丹毒（erysipelas）是皮肤表层的细菌感染。淋巴水肿会增加蜂窝织炎风险。<Citation href="https://www.skinhealthinfo.org.uk/condition/cellulitis-and-erysipelas/">BAD</Citation><Citation href="https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema">NCI</Citation>
        </>
      }
    >
      <div className="grid grid-2">
        <div className="panel">
          <h3>症状</h3>
          <ul className="signs">
            <li><strong>常见局部症状：</strong>皮肤疼痛、发热、肿胀，通常发红。</li>
            <li>
              <strong>全身症状：</strong>发热、寒战、乏力
            </li>
            <li>
              <strong>常见部位：</strong>可发生于身体多处，下肢更常见；既往感染者复发风险较高。
            </li>
          </ul>
          <Citation href="https://www.skinhealthinfo.org.uk/condition/cellulitis-and-erysipelas/">BAD 症状说明</Citation>
          <Callout kind="danger" title="出现以下症状请立即到急诊就医">
            <ul className="red-flags">
              {redFlags.map((r, i) => (
                <li key={r}>{r}{i === 3 && <> <Citation href="https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/">NHS：DVT</Citation></>}</li>
              ))}
            </ul><Citation href="https://www.nhs.uk/conditions/cellulitis/">NHS</Citation>
          </Callout>
          <div className="care-block">
            <strong>单侧腿突然肿痛需尽快就医</strong>
            <p>
              单侧腿突然肿痛时应尽快就医评估深静脉血栓（DVT）；DVT 也可能出现皮肤发红、发蓝或颜色变深。若同时出现胸痛或呼吸困难，立即呼叫当地急救电话。<Citation href="https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/">NHS：DVT</Citation>
            </p>
          </div>
        </div>

        <div className="panel">
          <h3>发作期处理</h3>
          <ol className="steps">
            <li>
              <strong>尽早就医。</strong>医生会判断是否需要抗生素治疗。<Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE</Citation>
              常用青霉素类药物，具体由医生决定；请按医嘱完成疗程，症状缓解后不要自行停药。治疗期间症状加重应及时再就医；使用抗生素 48 小时后仍无改善，也应联系医生复评。<Citation href="https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf">BLS/LSN 2025</Citation>
            </li>
            <li>
              <strong>休息并抬高患肢。</strong><Citation href="https://www.nhs.uk/conditions/cellulitis/">NHS 建议抬高患处减轻肿胀</Citation>
            </li>
            <li>
              <strong>压力治疗按疼痛和耐受情况调整。</strong>英国 NHS 建议感染好转前暂停压力袜；BLS 2025 指南建议，若穿戴会疼痛可暂时取下，待能耐受时尽早恢复。澳新 ALA 2026 文件认为急性感染期间，在可耐受且由受训人员安全实施时可考虑继续压力治疗。请联系医生或淋巴水肿治疗团队决定是否暂停及何时恢复。
              <Citation href="https://www.nhs.uk/conditions/cellulitis/">NHS 英国建议</Citation>
              <Citation href="https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf">BLS/LSN 2025（英国）</Citation>
              <Citation href="https://www.lymphoedema.org.au/public/7/files/ALA_Cellulitis_Position_Paper_2026.pdf">ALA 2026（澳新）</Citation>
            </li>
            <li>
              <strong>记录这次发作。</strong>记下日期、症状、治疗和恢复情况，供医生评估是否需要预防用药。<Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE</Citation>
            </li>
          </ol>
          <Callout kind="warn" title="反复发作">
            反复发作时，应就医评估皮肤破损、慢性水肿等风险因素；是否预防用药由医生决定。<Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE</Citation>
          </Callout>
        </div>
      </div>

      <div className="grid grid-4 mt-lg">
        {prevention.map((p) => (
          <div className="mini-card" key={p.title}>
            <h4>{p.title}</h4>
            <p>{p.text}<Citation href={p.title.includes('抗生素') ? 'https://www.nice.org.uk/guidance/NG141/chapter/recommendations' : p.title.includes('皮肤') ? 'https://www.nhs.uk/conditions/cellulitis/' : 'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema'}>{p.title.includes('抗生素') ? 'NICE' : p.title.includes('皮肤') ? 'NHS' : 'NCI'}</Citation>{p.title.includes('控制') && <Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE</Citation>}</p>
          </div>
        ))}
      </div>

      <Callout kind="info" title="用药原则">
        本页提到的抗生素方案仅用于帮助你理解「有哪些选项」，不是处方建议。
        是否启动预防、用什么药、用多久，必须由医生根据发作频率、过敏史、肝肾功能与当地耐药情况综合决定；
        长期用药者还需要定期随访评估。<Citation href="https://www.nice.org.uk/guidance/NG141/chapter/recommendations">NICE 建议</Citation>
      </Callout>
    </Section>
  )
}
