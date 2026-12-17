type SourceDate =
  | { kind: 'published' | 'updated' | 'approved' | 'reviewed' | 'reviewDue' | 'issued'; date: string }
  | { kind: 'publishedUpdated'; published: string; updated: string }
  | { kind: 'custom'; zh: string; en: string }
  | { kind: 'notStated' }

// Dates are taken from the cited page or its publication record. A missing date
// means the source does not state one clearly enough to cite here.
const dates: Record<string, SourceDate> = {
  'https://journals.sagepub.com/doi/pdf/10.1177/02683555211053532': { kind: 'published', date: '2022-03-08' },
  'https://www.simcri.org/wp-content/uploads/2026/02/multy-specialty-reccomendations-for-tge-appropriate-SIMCRI-1.pdf#page=42': { kind: 'published', date: '2026-02' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC13661121/': { kind: 'published', date: '2026-10-14' },
  'https://www.msdmanuals.cn/professional/cardiovascular-disorders/lymphatic-disorders/lymphedema': { kind: 'custom', zh: '复审: 2026-03 · 更新: 2026-04', en: 'Reviewed: 2026-03 · Updated: 2026-04' },
  'https://pubmed.ncbi.nlm.nih.gov/39207406/': { kind: 'published', date: '2023' },
  'https://www.oregon.gov/oha/HPA/DSI-HERC/MembersOnly/8.4h%20ILS%202023%20tx%20lymphedema%20statement.pdf': { kind: 'published', date: '2023' },
  'https://rs.yiigle.com/cmaid/1699172': { kind: 'published', date: '2026-09-25' },
  'https://xhyxzz.pumch.cn/article/doi/10.12290/xhyxzz.2025-0681': { kind: 'published', date: '2025-10-16' },
  'https://doi.org/10.3760/cma.j.cn114453-20191126-00354': { kind: 'published', date: '2020-04-25' },
  'https://www.sohu.com/a/1088271751_374113': { kind: 'published', date: '2026-10-15' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7412854/': { kind: 'published', date: '2020-07' },
  'https://congress.ons.org/system/files/journal-article-pdfs/Lymphedema_Guideline_Supplement.pdf': { kind: 'published', date: '2020' },
  'https://www.cancer.gov/about-cancer/treatment/side-effects/lymphedema': { kind: 'updated', date: '2024-03-06' },
  'https://www.ncbi.nlm.nih.gov/books/NBK557717/': { kind: 'updated', date: '2026-06-08' },
  'https://www.ncbi.nlm.nih.gov/books/NBK513247/': { kind: 'updated', date: '2023-03-06' },
  'https://www.ncbi.nlm.nih.gov/books/NBK513227/': { kind: 'updated', date: '2023-07-24' },
  'https://www.who.int/news-room/fact-sheets/detail/lymphatic-filariasis': { kind: 'updated', date: '2024-11-21' },
  'https://www.nhs.uk/conditions/lymphoedema/treatment/': { kind: 'reviewed', date: '2023-03-29' },
  'https://www.skinhealthinfo.org.uk/condition/cellulitis-and-erysipelas/': { kind: 'updated', date: '2026-04' },
  'https://www.nhs.uk/conditions/cellulitis/': { kind: 'reviewed', date: '2024-04-18' },
  'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/': { kind: 'reviewed', date: '2026-04-30' },
  'https://www.nhs.uk/conditions/lymphoedema/': { kind: 'reviewed', date: '2023-03-29' },
  'https://www.cuh.nhs.uk/patient-information/reducing-the-risk-of-developing-lymphoedema/': { kind: 'approved', date: '2024-09-16' },
  'https://www.hey.nhs.uk/patient-leaflet/lower-body-lymphoedema/': { kind: 'publishedUpdated', published: '2019-09-30', updated: '2026-10-31' },
  'https://www.nice.org.uk/guidance/NG141/chapter/recommendations': { kind: 'published', date: '2019-09-27' },
  'https://www.nice.org.uk/guidance/cg147/chapter/Recommendations': { kind: 'publishedUpdated', published: '2012-08-08', updated: '2020-12-11' },
  'https://www.lymphoedema.org/wp-content/uploads/2025/09/management_cellulitis.pdf': { kind: 'published', date: '2025-08' },
  'https://nwknowledgenow.nhs.uk/wp-content/uploads/2026/04/NWICB-Compression-Formulary-April-2026-V1.1.pdf': { kind: 'issued', date: '2026-04' },
  'https://www.lymphoedema.org.au/public/7/files/ALA_Cellulitis_Position_Paper_2026.pdf': { kind: 'issued', date: '2026-08' },
  'https://pubmed.ncbi.nlm.nih.gov/42805258/': { kind: 'published', date: '2026-10-08' },
  'https://pubmed.ncbi.nlm.nih.gov/42208734/': { kind: 'published', date: '2026-09' },
  'https://doi.org/10.1097/PRS.0000000000012075': { kind: 'published', date: '2025-03-07' },
  'https://doi.org/10.3390/jcm10122595': { kind: 'published', date: '2021-06-11' },
  'https://doi.org/10.3390/jcm10143121': { kind: 'published', date: '2021-07-15' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC11913007/': { kind: 'published', date: '2024-04-27' },
  'https://doi.org/10.1089/lrb.2020.0090': { kind: 'published', date: '2021-02-24' },
  'https://doi.org/10.1093/bjs/znad372': { kind: 'published', date: '2023-11-24' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC5505824/': { kind: 'published', date: '2017-06' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7192660/': { kind: 'published', date: '2020-03' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC9542573/': { kind: 'published', date: '2022-10' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC9762993/': { kind: 'published', date: '2022' },
  'https://pubmed.ncbi.nlm.nih.gov/30442581/': { kind: 'published', date: '2019-01' },
  'https://pubmed.ncbi.nlm.nih.gov/35370119/': { kind: 'published', date: '2022-07' },
  'https://doi.org/10.3390/jcm15041594': { kind: 'published', date: '2026-02-18' },
  'https://doi.org/10.1016/j.cson.2026.100147': { kind: 'published', date: '2026-10' },
  'https://pubmed.ncbi.nlm.nih.gov/42872205/': { kind: 'published', date: '2026-10' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC6696732/': { kind: 'published', date: '2019-11-01' },
  'https://pubmed.ncbi.nlm.nih.gov/42700942/': { kind: 'published', date: '2026-09-05' },
  'https://pubmed.ncbi.nlm.nih.gov/35428594/': { kind: 'published', date: '2022-04-12' },
  'https://doi.org/10.1007/s10549-016-3716-0': { kind: 'published', date: '2016-02-19' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC6379660/': { kind: 'published', date: '2019-02-19' },
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC11900231/': { kind: 'published', date: '2025-03-03' },
  'https://pubmed.ncbi.nlm.nih.gov/41959939/': { kind: 'published', date: '2026-04-08' },
  'https://www.uhn.ca/PatientsFamilies/Health_Information/Health_Topics/Documents/How_to_Do_Self_Lymphatic_Massage_Lower_Body.pdf': { kind: 'updated', date: '2024-11' },
  'https://www.wsh.nhs.uk/CMS-Documents/Patient-leaflets/Lymphoedema/6466-1-Simple-lymphatic-drainage-legs.pdf': { kind: 'custom', zh: '发布: 2019-09-10 · 原文标注复审日期: 2022-09-10', en: 'Issued: 2019-09-10 · Source labels this “Review date”: 2022-09-10' },
  'https://www.cuh.nhs.uk/patient-information/simple-lymphatic-drainage-sld-for-right-arm-oedema/': { kind: 'approved', date: '2026-12-01' },
}

export function sourceDateLabel(href: string, locale: 'zh' | 'en') {
  const sourceDate = dates[href] ?? { kind: 'notStated' as const }
  if (sourceDate.kind === 'notStated') return locale === 'zh' ? '日期未注明' : 'Date not stated'
  if (sourceDate.kind === 'custom') return sourceDate[locale]
  if (sourceDate.kind === 'publishedUpdated') {
    return locale === 'zh'
      ? `发布: ${sourceDate.published} · 更新: ${sourceDate.updated}`
      : `Published: ${sourceDate.published} · Updated: ${sourceDate.updated}`
  }

  const labels = locale === 'zh'
    ? { published: '发布', updated: '更新', approved: '批准', reviewed: '最近复审', reviewDue: '下次复审', issued: '发布' }
    : { published: 'Published', updated: 'Updated', approved: 'Approved', reviewed: 'Last reviewed', reviewDue: 'Next review due', issued: 'Issued' }
  return `${labels[sourceDate.kind]}: ${sourceDate.date}`
}
