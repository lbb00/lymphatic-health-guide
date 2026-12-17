import { sitePath } from '../sitePath'
import './lva-anastomosis-diagram.css'

type Language = 'zh' | 'en'

const copy = {
  zh: {
    heading: '两种吻合方式示意',
    label: '解剖示意 · 非手术照片',
    sideEnd: '侧端吻合',
    sideDetail: '淋巴管侧壁开窗，接至静脉断端；淋巴管保持连续。',
    endEnd: '端端吻合',
    endDetail: '来液侧淋巴管断端，直接接至静脉断端。',
    lymph: '淋巴管',
    lymphIn: '来液侧',
    vein: '静脉',
    join: '吻合口',
    flow: '引流方向',
    sideTitle: '侧端吻合：淋巴管侧壁接静脉断端',
    sideDesc: '淋巴管保持连续；图中箭头表示目标引流方向。',
    endTitle: '端端吻合：淋巴管与静脉的断端相接',
    endDesc: '图中示来液侧淋巴管断端接入静脉；箭头表示目标引流方向。',
    refs: '术式定义来源：',
    photoHeading: '论文中的术中图像',
    photoNote: '病例图像仅作示例，不能据此判断整体疗效。',
    yangTitle: '端侧吻合与术后 ICG 图像',
    photoAlt: 'Yang 等人 2021 年论文图 1 原图，包含两个面板：A 为显微镜下端侧淋巴管-静脉吻合术中近景，图内保留 Distal 方向标记；B 为对应的 ICG 淋巴造影图像。',
    photoCaptionA: 'A：端侧淋巴管-静脉吻合，淋巴管断端接在静脉侧壁；“端侧”与上方的“侧端”构型不同。',
    photoCaptionB: 'B：ICG 淋巴造影，显示 ICG 从淋巴管进入受体静脉。',
    photoCredit: 'Yang 等，2021，Figure 1，《Lower Limb Lymphedema Patients Can Still Benefit from Supermicrosurgical Lymphaticovenous Anastomosis (LVA) after Vascularized Lymph Node Flap Transfer (VLNT) as Delayed Lymphatic Reconstruction—A Retrospective Cohort Study》，J. Clin. Med. 10(14), 3121。',
    original: '论文原文',
    license: 'CC BY 4.0 许可',
    viscontiTitle: '汇合点后的端端吻合',
    viscontiAlt: 'Visconti 等人 2025 年论文图 2 原图，四个面板：上排为汇合点分离的术中荧光图和白光图；下排为汇合点后单支淋巴管与受者静脉吻合的术中荧光图和白光图。',
    viscontiCaption: '左上、右上：汇合点分离的荧光与白光视图；左下、右下：汇合点后单支淋巴管与受者静脉吻合的荧光与白光视图。该研究的 LVA 均采用端端吻合。',
    viscontiCredit: 'Visconti G, Hayashi A, Hong JP. “The Confluence Point: A New Incision Strategy for Lymphaticovenular Anastomosis in Peripheral Lymphedema.” Plast Reconstr Surg. 2025;156(3):420e. Fig. 2.',
    karakawaTitle: '术中荧光通畅性评估',
    karakawaAlt: 'Karakawa 等人 2021 年论文图 4 原图，三个术中红外荧光面板依次显示闭塞、渗漏和良好通畅；黄色箭头指淋巴管，蓝色箭头指静脉。',
    karakawaCaption: 'A–C：红外荧光下的术中通畅性评估示例，依次为闭塞、渗漏和良好通畅；黄箭头指淋巴管，蓝箭头指静脉。',
    karakawaCredit: 'Karakawa R, Yoshimatsu H, Kamiya K, Fuse Y, Yano T. “Supermicrosurgical Suture-Stent Technique for A Lymphaticovenular Bypass.” J. Clin. Med. 2021;10(12):2595. Fig. 4.',
  },
  en: {
    heading: 'Two anastomosis configurations',
    label: 'Anatomical schematic · not an operative photograph',
    sideEnd: 'Side-to-end',
    sideDetail: 'The lymphatic sidewall is opened and joined to a cut end of a vein; the lymphatic remains continuous.',
    endEnd: 'End-to-end',
    endDetail: 'The incoming lymphatic cut end is directly joined to a cut end of a vein.',
    lymph: 'Lymphatic vessel',
    lymphIn: 'Incoming lymph',
    vein: 'Vein',
    join: 'Anastomosis',
    flow: 'Flow direction',
    sideTitle: 'Side-to-end: lymphatic sidewall to a cut end of vein',
    sideDesc: 'The lymphatic remains continuous; arrows show the intended drainage direction.',
    endTitle: 'End-to-end: the cut ends of two vessels are joined',
    endDesc: 'The incoming lymphatic end is shown joined to the vein; arrows show the intended drainage direction.',
    refs: 'Technique sources: ',
    photoHeading: 'Published operative images',
    photoNote: 'These are illustrative case images; they do not establish overall treatment efficacy.',
    yangTitle: 'End-to-side anastomosis and postoperative ICG image',
    photoAlt: 'Original Figure 1 from Yang et al. 2021, with two panels: A, a magnified intraoperative view of an end-to-side lymphaticovenous anastomosis, retaining the in-image distal orientation marker; B, the corresponding ICG lymphography image.',
    photoCaptionA: 'A: End-to-side lymphaticovenous anastomosis, with the cut lymphatic end joined to the vein sidewall. This differs from the side-to-end configuration above.',
    photoCaptionB: 'B: ICG lymphography showing ICG entering the recipient vein from the lymphatic vessel.',
    photoCredit: 'Yang et al., 2021, Figure 1, “Lower Limb Lymphedema Patients Can Still Benefit from Supermicrosurgical Lymphaticovenous Anastomosis (LVA) after Vascularized Lymph Node Flap Transfer (VLNT) as Delayed Lymphatic Reconstruction—A Retrospective Cohort Study,” J. Clin. Med. 10(14), 3121.',
    original: 'Original article',
    license: 'CC BY 4.0 license',
    viscontiTitle: 'End-to-end anastomosis after a lymphatic confluence',
    viscontiAlt: 'Original Figure 2 from Visconti et al. 2025, with four panels: the upper row shows intraoperative fluorescence and white-light views of confluence dissection; the lower row shows fluorescence and white-light views of anastomosis between the single lymphatic channel after the confluence and the recipient vein.',
    viscontiCaption: 'Upper left and upper right: fluorescence and white-light views of confluence dissection. Lower left and lower right: fluorescence and white-light views of anastomosis between the single lymphatic channel after the confluence and the recipient vein. All LVAs in the study used an end-to-end configuration.',
    viscontiCredit: 'Visconti G, Hayashi A, Hong JP. “The Confluence Point: A New Incision Strategy for Lymphaticovenular Anastomosis in Peripheral Lymphedema.” Plast Reconstr Surg. 2025;156(3):420e. Fig. 2.',
    karakawaTitle: 'Intraoperative fluorescence assessment of patency',
    karakawaAlt: 'Original Figure 4 from Karakawa et al. 2021, with three intraoperative infrared fluorescence panels showing occlusion, leakage, and good patency, respectively; yellow arrows indicate the lymphatic vessel and blue arrows indicate the vein.',
    karakawaCaption: 'A–C: examples of intraoperative patency assessment under infrared fluorescence, showing occlusion, leakage, and good patency, respectively. Yellow arrows indicate the lymphatic vessel; blue arrows indicate the vein.',
    karakawaCredit: 'Karakawa R, Yoshimatsu H, Kamiya K, Fuse Y, Yano T. “Supermicrosurgical Suture-Stent Technique for A Lymphaticovenular Bypass.” J. Clin. Med. 2021;10(12):2595. Fig. 4.',
  },
} as const

function Diagram({ language, mode }: { language: Language; mode: 'side-end' | 'end-end' }) {
  const text = copy[language]
  const id = `${language}-${mode}`
  const sideEnd = mode === 'side-end'
  return (
    <article className="lva-technique">
      <h4>{sideEnd ? text.sideEnd : text.endEnd}</h4>
      <p className="lva-technique__detail">{sideEnd ? text.sideDetail : text.endDetail}</p>
      <svg className="lva-technique__svg" viewBox="0 0 360 210" role="img" aria-labelledby={`lva-title-${id} lva-desc-${id}`}>
        <title id={`lva-title-${id}`}>{sideEnd ? text.sideTitle : text.endTitle}</title>
        <desc id={`lva-desc-${id}`}>{sideEnd ? text.sideDesc : text.endDesc}</desc>
        <defs>
          <marker id={`lymph-arrow-${id}`} markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0 0 L8 4 L0 8 Z" className="lva-technique__lymph-arrow" />
          </marker>
          <marker id={`vein-arrow-${id}`} markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0 0 L8 4 L0 8 Z" className="lva-technique__vein-arrow" />
          </marker>
        </defs>

        {sideEnd ? <>
          <path className="lva-technique__lymphatic" d="M24 124 H336" />
          <path className="lva-technique__vein" d="M184 28 V116" />
          <path className="lva-technique__flow lva-technique__flow--lymph" d="M48 124 H146" markerEnd={`url(#lymph-arrow-${id})`} />
          <path className="lva-technique__flow lva-technique__flow--vein" d="M184 100 V48" markerEnd={`url(#vein-arrow-${id})`} />
          <circle className="lva-technique__junction" cx="184" cy="124" r="8" />
          <path className="lva-technique__leader" d="M184 133 L208 151 H334" />
          <text className="lva-technique__label" x="208" y="169">{text.join}</text>
          <text className="lva-technique__label" x="20" y="39">{text.vein}</text>
          <path className="lva-technique__leader" d="M53 42 L171 67" />
          <text className="lva-technique__label" x="20" y="186">{text.lymph}</text>
          <text className="lva-technique__minor" x="20" y="202">{text.lymphIn}</text>
          <text className="lva-technique__label" x="249" y="88">{text.flow}</text>
        </> : <>
          <path className="lva-technique__lymphatic" d="M24 142 H154" />
          <path className="lva-technique__vein" d="M154 142 L288 40" />
          <path className="lva-technique__flow lva-technique__flow--lymph" d="M44 142 H132" markerEnd={`url(#lymph-arrow-${id})`} />
          <path className="lva-technique__flow lva-technique__flow--vein" d="M186 118 L252 68" markerEnd={`url(#vein-arrow-${id})`} />
          <circle className="lva-technique__junction" cx="154" cy="142" r="8" />
          <path className="lva-technique__leader" d="M154 151 L176 174 H327" />
          <text className="lva-technique__label" x="178" y="192">{text.join}</text>
          <text className="lva-technique__label" x="20" y="39">{text.lymphIn}</text>
          <path className="lva-technique__leader" d="M113 43 L145 126" />
          <text className="lva-technique__label" x="241" y="33">{text.vein}</text>
          <path className="lva-technique__leader" d="M265 37 L242 57" />
          <text className="lva-technique__label" x="22" y="184">{text.lymph}</text>
          <text className="lva-technique__label" x="255" y="95">{text.flow}</text>
        </>}
      </svg>
    </article>
  )
}

export default function LvaAnastomosisDiagram({ language }: { language: Language }) {
  const text = copy[language]
  return (
    <section className="lva-anastomosis" aria-labelledby={`lva-anastomosis-heading-${language}`}>
      <header className="lva-anastomosis__header">
        <div>
          <span className="lva-anastomosis__eyebrow">{text.label}</span>
          <h3 id={`lva-anastomosis-heading-${language}`}>{text.heading}</h3>
        </div>
      </header>
      <div className="lva-anastomosis__grid">
        <Diagram language={language} mode="side-end" />
        <Diagram language={language} mode="end-end" />
      </div>
      <p className="lva-anastomosis__sources">
        {text.refs}
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/" target="_blank" rel="noreferrer" aria-label="Approach to Lymphedema Management, Figure 18">[1]</a>{' '}
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11913007/" target="_blank" rel="noreferrer" aria-label="Fundamentals for Supermicrosurgical Lymphaticovenular Anastomosis, Figure 2">[2]</a>
      </p>
      <section className="lva-operative-gallery" aria-label={text.photoHeading}>
        <h4 className="lva-operative-gallery__heading">{text.photoHeading}</h4>
        <p className="lva-operative-gallery__note">{text.photoNote}</p>
        <figure className="lva-operative-figure">
          <h5>{text.yangTitle}</h5>
          <img src={sitePath('/images/yang-2021-lva-figure1.png')} alt={text.photoAlt} loading="lazy" />
          <figcaption>
            <p>{text.photoCaptionA}</p>
            <p>{text.photoCaptionB}</p>
            <p className="lva-operative-figure__credit">
              {text.photoCredit}{' '}
              <a href="https://doi.org/10.3390/jcm10143121" target="_blank" rel="noreferrer">{text.original}</a>{' · '}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">{text.license}</a>
            </p>
          </figcaption>
        </figure>
        <figure className="lva-operative-figure">
          <h5>{text.viscontiTitle}</h5>
          <img src={sitePath('/images/visconti-2025-lva-fig2.jpg')} alt={text.viscontiAlt} loading="lazy" />
          <figcaption>
            <p>{text.viscontiCaption}</p>
            <p className="lva-operative-figure__credit">
              {text.viscontiCredit}{' '}
              <a href="https://doi.org/10.1097/PRS.0000000000012075" target="_blank" rel="noreferrer">{text.original}</a>{' · '}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">{text.license}</a>
            </p>
          </figcaption>
        </figure>
        <figure className="lva-operative-figure">
          <h5>{text.karakawaTitle}</h5>
          <img src={sitePath('/images/karakawa-2021-lva-fig4.png')} alt={text.karakawaAlt} loading="lazy" />
          <figcaption>
            <p>{text.karakawaCaption}</p>
            <p className="lva-operative-figure__credit">
              {text.karakawaCredit}{' '}
              <a href="https://doi.org/10.3390/jcm10122595" target="_blank" rel="noreferrer">{text.original}</a>{' · '}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">{text.license}</a>
            </p>
          </figcaption>
        </figure>
      </section>
    </section>
  )
}
