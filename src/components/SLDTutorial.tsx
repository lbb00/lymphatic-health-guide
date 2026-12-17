import './SLDTutorial.css'

const uhnPdf = 'https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/How_to_Do_Self_Lymphatic_Massage_Lower_Body.pdf'
const blsPdf = 'https://www.thebls.com/public/uploads/documents/document-80231664448560.pdf'
const nhsRightArm = 'https://www.cuh.nhs.uk/patient-information/simple-lymphatic-drainage-sld-for-right-arm-oedema/'
const lsnArmVideo = 'https://www.youtube.com/watch?v=kLFq5ZZYeL0'
const uhnDemonstrations = 'https://www.uhn.ca/PrincessMargaret/PatientsFamilies/Specialized_Program_Services/Pages/lymphatic_self_massage.aspx'
const genitalLymphoedemaGuide = 'https://lwcn.nhs.wales/files/management-of-genital-lymphoedema-pdf/'

const zhSteps = [
  ['01', '腹式呼吸', '手放腹部，吸气时腹部鼓起，缓慢呼气回落；每次呼吸间稍作休息，避免头晕。原手册：5 次。'],
  ['02', '前颈', '食指、中指平放锁骨上方，轻牵皮肤向下、向内后松开；手指始终留在锁骨上方。原手册：15 次。'],
  ['03', '侧颈', '手掌放耳下颈侧，轻牵皮肤向后、向下后松开。原手册：10–15 次。'],
  ['04', '后颈', '手掌放后发际线下、脊柱两侧，轻牵向脊柱再向下后松开。原手册：10–15 次。'],
  ['05', '腋下', '手臂稍抬并有支撑，手掌贴近腋下，轻牵皮肤向上、向内后松开。原手册：10–15 次。'],
  ['06', '髋部与体侧', '从髋外侧分段轻牵皮肤向上至腋下后松开。按原图示方向；原手册：10–15 次。'],
  ['07', '大腿', '一次处理一侧腿。从大腿上部内侧和后侧开始，轻牵向外侧、向髋部后松开；逐段向膝部移动。到膝外侧后，再轻牵向上至腋下。每段 10–15 次。'],
  ['08', '膝后', '双手放膝后，轻柔向上滚动皮肤后松开。原手册：10–15 次。'],
  ['09', '小腿', '一手在小腿前、一手在后；从膝下逐段移向脚踝，每段轻牵向膝部/大腿方向后松开。每段 10–15 次。'],
  ['10', '脚踝与足部', '延续小腿动作，沿足部向上轻牵皮肤后松开。'],
  ['11', '脚趾肿胀时', '仅在脚趾肿胀时：拇指、食指轻放趾根，轻轻向足部方向推动；原手册写“经常”重复，次数按治疗师指导。'],
]

const enSteps = [
  ['01', 'Abdominal breathing', 'Rest your hands on your abdomen. Let it rise as you breathe in and fall with a slow exhale. Pause briefly between breaths to avoid dizziness. UHN guide: 5 breaths.'],
  ['02', 'Front of the neck', 'Place your index and middle fingers flat above the collarbones. Gently stretch the skin down and inward, then release; keep your fingers above the collarbones throughout. UHN guide: 15 repetitions.'],
  ['03', 'Side of the neck', 'Place your hand below the ear on the side of the neck. Gently stretch the skin back and down, then release. UHN guide: 10–15 repetitions.'],
  ['04', 'Back of the neck', 'Place your hands below the hairline, on either side of the spine. Gently stretch toward the spine and then down; release. UHN guide: 10–15 repetitions.'],
  ['05', 'Armpit', 'Support a slightly raised arm. Place your hand near the armpit; gently stretch the skin up and inward, then release. UHN guide: 10–15 repetitions.'],
  ['06', 'Hip and side of the body', 'Work in sections from the outer hip, gently stretching the skin upward toward the armpit, then release. Follow the guide’s route; 10–15 repetitions.'],
  ['07', 'Thigh', 'Work on one leg at a time. Begin high on the inner and back thigh. Gently stretch outward toward the hip, release, then move section by section toward the knee. At the outer knee, gently stretch upward toward the armpit. 10–15 repetitions per section.'],
  ['08', 'Behind the knee', 'Place both hands behind the knee. Use a gentle upward rolling skin movement, then release. UHN guide: 10–15 repetitions.'],
  ['09', 'Lower leg', 'Place one hand at the front and one at the back. Move section by section from below the knee toward the ankle; gently stretch toward the knee/upper leg, then release. 10–15 per section.'],
  ['10', 'Ankle and foot', 'Continue the lower-leg movement, gently stretching the skin upward along the foot, then release.'],
  ['11', 'If the toes are swollen', 'Only if the toes are swollen: rest thumb and finger at the base of a toe and gently push toward the foot. The guide says to repeat often; follow your therapist for how often.'],
]

export default function SLDTutorial({ lang = 'zh' }: { lang?: 'zh' | 'en' }) {
  const en = lang === 'en'
  const steps = en ? enSteps : zhSteps
  return (
    <section className="sld-tutorial" aria-labelledby="sld-title">
      <div className="sld-heading">
        <div>
          <p className="sld-kicker">{en ? 'SELF-MANAGEMENT · LOWER BODY' : '自我管理 · 下半身'}</p>
          <h3 id="sld-title">{en ? 'Self lymphatic drainage (SLD)' : '下肢自我淋巴引流（SLD）'}</h3>
          <p className="sld-lead">{en ? 'A review of one UHN lower-body routine.' : '以下步骤供复习 UHN 的一套下半身引流流程。'}</p>
        </div>
        <div className="sld-heading-links">
          <a className="sld-source-link" href={uhnPdf} target="_blank" rel="noreferrer">{en ? 'Illustrations from UHN’s lower-body guide ↗' : '图源：UHN 下半身引流手册 ↗'}</a>
          <a className="sld-source-link" href={uhnDemonstrations} target="_blank" rel="noreferrer">{en ? 'Watch official UHN demonstrations ↗' : '观看 UHN 官方演示 ↗'}</a>
        </div>
      </div>

      <div className="sld-boundary">
        <strong>{en ? 'Who this route is for' : '适用范围'}</strong>
        <p>{en ? <>UHN designed this lower-body routine for people with lower-body lymphedema after pelvic/groin lymph-node removal or radiation. Use it only after a lymphedema therapist has assessed and taught you this route. Surgery and individual drainage pathways differ; do not infer a route for yourself from this page. <a href={uhnPdf} target="_blank" rel="noreferrer">UHN guide</a></> : <>UHN 这套下半身流程针对盆腔/腹股沟淋巴结切除或放疗后的下肢淋巴水肿。须先由淋巴水肿治疗师评估并亲自示教，再用于复习。手术范围和个人回流路线不同；不要据此自行推定引流方向。<a href={uhnPdf} target="_blank" rel="noreferrer">UHN 原手册</a></>}</p>
      </div>

      <p className="sld-side-note">{en ? <>Do not start or continue SLD if you develop an acute infection or suspect an untreated blood clot. Seek medical assessment. <a href="#sld-safety">Safety precautions</a></> : <>出现急性感染或疑似尚未治疗的血栓时，不要开始或继续自我引流，应就医评估。<a href="#sld-safety">查看安全提醒</a></>}</p>

      <div className="sld-roles">
        <div><span className="sld-role-mark">MLD</span><p>{en ? <><b>Manual lymphatic drainage</b> is a specialist treatment performed by a trained therapist.</> : <><b>MLD 手法淋巴引流</b>由受训治疗师实施，是专业治疗。</>}</p></div>
        <div><span className="sld-role-mark">SLD</span><p>{en ? <><b>Self lymphatic drainage</b> is a simpler self-care technique taught for an individual.</> : <><b>SLD 自我淋巴引流</b>是治疗师按个人情况教会的简化自我护理。</>}</p></div>
      </div>

      <div className="sld-howto">
        <div className="sld-howto-head"><span>{en ? 'Movement rhythm' : '动作节奏'}</span><span>{en ? 'Stretch gently · release' : '轻牵皮肤 · 松开'}</span></div>
        <div className="sld-movement" aria-label={en ? 'Movement rhythm: place, gently stretch skin, release' : '动作节奏：放手、轻牵皮肤、松开'}>
          <div><i>01</i><strong>{en ? 'Place' : '放手'}</strong><small>{en ? 'Flat, relaxed hand' : '手掌放平、放松'}</small></div>
          <span className="sld-arrow" aria-hidden="true">→</span>
          <div><i>02</i><strong>{en ? 'Stretch skin' : '轻牵皮肤'}</strong><small>{en ? 'Move the skin gently' : '轻柔移动皮肤'}</small></div>
          <span className="sld-arrow" aria-hidden="true">→</span>
          <div><i>03</i><strong>{en ? 'Release' : '松开'}</strong><small>{en ? 'Let the skin return' : '让皮肤自然回落'}</small></div>
        </div>
        <p className="sld-pressure-note">{en ? <>Use a light touch: the skin moves, but is not rubbed, pressed deeply, or left red. Stop if uncomfortable. <a href={blsPdf} target="_blank" rel="noreferrer">BLS technique and safety guidance</a></> : <>力度轻到只牵动皮肤，不揉搓、不深压，做完不应留下发红；不适时停止。<a href={blsPdf} target="_blank" rel="noreferrer">BLS 手法与安全说明</a></>}</p>
      </div>

      <ol className="sld-steps">
        {steps.map(([num, title, text]) => <li key={num}>
          <span className="sld-step-num">{num}</span>
          <div className="sld-step-copy"><h4>{title}</h4><p>{text}</p></div>
          <figure className="sld-step-figure">
            <a href={`${uhnPdf}#page=${[4, 4, 5, 5, 6, 6, 7, 8, 8, 9, 9][Number(num) - 1]}`} target="_blank" rel="noreferrer">{en ? 'View illustration in UHN guide ↗' : '查看 UHN 手册原图 ↗'}</a>
          </figure>
        </li>)}
      </ol>
      <p className="sld-side-note">{en ? <>If both sides were treated, UHN says to complete steps 5–11 on one side, then repeat them on the other. Your therapist should confirm the route for your surgery. <a href={uhnPdf} target="_blank" rel="noreferrer">UHN guide</a></> : <>若下半身两侧都接受过治疗，UHN 手册要求先完成一侧第 5–11 步，再做另一侧；具体路线应由治疗师结合手术情况确认。<a href={uhnPdf} target="_blank" rel="noreferrer">UHN 原手册</a></>}</p>

      <div className="sld-cautions" id="sld-safety">
        <h4>{en ? 'Safety precautions' : '安全提醒'}</h4>
        <p>{en ? <>If you have a significant medical condition or are unsure whether SLD is appropriate, check with your lymphoedema therapist or doctor before starting. This is not a complete list of contraindications. <a href={blsPdf} target="_blank" rel="noreferrer">BLS contraindications and cautions</a></> : <>如有重要基础疾病，或不确定是否适合 SLD，请先咨询淋巴水肿治疗师或医生。以下不是完整的禁忌清单。<a href={blsPdf} target="_blank" rel="noreferrer">BLS 禁忌与注意事项</a></>}</p>
        <ul>{en ? <>
          <li>New or unexplained swelling needs assessment before starting a massage routine. <a href="https://www.nhs.uk/conditions/lymphoedema/">NHS: lymphoedema</a></li>
          <li>Do not do SLD during acute skin infection/cellulitis or erysipelas, fever, or feeling unwell. Seek prompt care. <a href={blsPdf} target="_blank" rel="noreferrer">BLS contraindications</a></li>
          <li>Do not proceed with suspected untreated DVT or pulmonary embolism. Seek urgent medical assessment. <a href={blsPdf} target="_blank" rel="noreferrer">BLS guidance</a></li>
          <li>BLS lists severe uncontrolled heart failure, superior vena cava obstruction, unstable hypertension, kidney failure, and liver cirrhosis (especially with ascites) as contraindications. Do not start SLD; ask your doctor or lymphoedema therapist whether it is safe for you. <a href={blsPdf} target="_blank" rel="noreferrer">BLS guidance</a></li>
          <li>During active cancer treatment or after recent radiotherapy, follow your oncology/lymphoedema team’s individual advice. <a href={blsPdf} target="_blank" rel="noreferrer">BLS guidance on active cancer</a></li>
        </> : <>
          <li>新出现或原因不明的肿胀，先就医评估，再考虑按摩。<a href="https://www.nhs.uk/conditions/lymphoedema/" target="_blank" rel="noreferrer">NHS：淋巴水肿</a></li>
          <li>急性皮肤感染/蜂窝织炎、丹毒、发热或全身不适时不要做 SLD，并尽快就医。<a href={blsPdf} target="_blank" rel="noreferrer">BLS 禁忌说明</a></li>
          <li>疑似尚未治疗的深静脉血栓或肺栓塞时不要操作，及时寻求医疗评估。<a href={blsPdf} target="_blank" rel="noreferrer">BLS 说明</a></li>
          <li>BLS 将严重且未控制的心衰、上腔静脉阻塞、不稳定高血压、肾衰及肝硬化（尤其伴腹水）列为禁忌。不要自行开始 SLD；先向医生或淋巴水肿治疗师确认是否适合。<a href={blsPdf} target="_blank" rel="noreferrer">BLS 说明</a></li>
          <li>正在接受癌症治疗或近期接受放疗，按肿瘤/淋巴水肿治疗团队的个体建议执行。<a href={blsPdf} target="_blank" rel="noreferrer">BLS 关于活动期肿瘤的说明</a></li>
        </>}</ul>
      </div>

      <div className="sld-other-routes">
        <strong>{en ? 'Different limb, different taught route' : '不同部位，路线不同'}</strong>
        <p>{en ? <>This separate <b>right-arm</b> pathway must not be combined with or substituted for the UHN lower-body sequence. <a href={nhsRightArm} target="_blank" rel="noreferrer">CUH/NHS right-arm steps</a></> : <>以下是另一套<b>右上肢</b>路线，不能与 UHN 下肢步骤混用或替代。<a href={nhsRightArm} target="_blank" rel="noreferrer">CUH/NHS 右上肢步骤</a></>}</p>
        <p>{en ? <>The Lymphoedema Support Network (LSN) also provides a separate <a href={lsnArmVideo} target="_blank" rel="noreferrer">LSN arm demonstration ↗</a>. Follow the route taught by your therapist.</> : <>淋巴水肿支持网络（LSN）另有<a href={lsnArmVideo} target="_blank" rel="noreferrer">LSN 上肢引流演示 ↗</a>；请遵循治疗师教会的路线。</>}</p>
        <p>{en ? <>For <b>genital oedema</b>, this separate <a href={genitalLymphoedemaGuide} target="_blank" rel="noreferrer">NHS Wales illustrated guide</a> includes its own SLD steps. Ask your therapist to teach the route for your condition; do not use the lower-body route above as a substitute.</> : <>针对<b>会阴/生殖器水肿</b>，请看这份独立的<a href={genitalLymphoedemaGuide} target="_blank" rel="noreferrer">NHS Wales 图解指南</a>。先请治疗师根据病情示教相应路线；不要套用上面的下肢路线。</>}</p>
      </div>
      <p className="sld-citation">{en ? <>Sources: <a href={uhnPdf} target="_blank" rel="noreferrer">University Health Network (UHN), lower-body SLD guide</a>; <a href={genitalLymphoedemaGuide} target="_blank" rel="noreferrer">NHS Wales, genital lymphoedema guide</a>; <a href={blsPdf} target="_blank" rel="noreferrer">British Lymphology Society (BLS), Self Lymphatic Drainage</a>.</> : <>资料来源：<a href={uhnPdf} target="_blank" rel="noreferrer">加拿大大学健康网络（UHN）下半身 SLD 手册</a>；<a href={genitalLymphoedemaGuide} target="_blank" rel="noreferrer">NHS Wales 会阴淋巴水肿手册</a>；<a href={blsPdf} target="_blank" rel="noreferrer">英国淋巴学会（BLS）自我引流说明</a>。</>}</p>
    </section>
  )
}
