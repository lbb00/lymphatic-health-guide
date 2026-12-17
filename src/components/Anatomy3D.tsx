import { useState } from 'react'
import { useLocale } from '../i18n'
import { useReducedMotion } from '../hooks/useReducedMotion'

const openModels = [
  {
    uid: '286b841af50143e58d4c5fcbfd41fbbe',
    name: 'Lymphatic System',
    author: 'brianj.seely',
    url: 'https://sketchfab.com/3d-models/lymphatic-system-286b841af50143e58d4c5fcbfd41fbbe',
  },
  {
    uid: '7d152f1d196a424480c9f7269252e0cf',
    name: 'Lymphatic system: an overview',
    author: 'paolo.voci',
    url: 'https://sketchfab.com/3d-models/lymphatic-system-an-overview-7d152f1d196a424480c9f7269252e0cf',
  },
]

export default function Anatomy3D() {
  const [tab, setTab] = useState(0)
  const en = useLocale().locale === 'en'
  const reducedMotion = useReducedMotion()
  const model = openModels[tab]

  return <figure className="viewer3d">
    <div className="viewer3d-tabs" role="tablist" aria-label={en ? 'Choose a 3D model' : '3D 模型切换'}>
      {openModels.map((item, index) => <button
        key={item.uid}
        type="button"
        role="tab"
        aria-selected={tab === index}
        className={tab === index ? 'tab tab--active' : 'tab'}
        onClick={() => setTab(index)}
      >{en ? `Open model ${index + 1}` : `开放模型 ${index + 1}`}</button>)}
    </div>
    <div className="viewer3d-canvas viewer3d-canvas--embed">
      <iframe
        key={model.uid}
        src={`https://sketchfab.com/models/${model.uid}/embed?autospin=${reducedMotion ? '0' : '0.4'}&autostart=1&preload=1&ui_infos=0&ui_theme=light&dnt=1`}
        title={en ? `${model.name} (Sketchfab 3D model)` : `${model.name}（Sketchfab 3D 模型）`}
        allow="autoplay; fullscreen; xr-spatial-tracking"
        allowFullScreen
        loading="lazy"
      />
    </div>
    <div className="viewer3d-info">
      <p><strong>{model.name}</strong><span>{en ? `By ${model.author} · CC BY 4.0 · Sketchfab` : `作者 ${model.author} · 许可 CC BY 4.0 · 来自 Sketchfab。`}</span></p>
      <a className="viewer3d-link" href={model.url} target="_blank" rel="noreferrer">{en ? 'Open on Sketchfab · full credits →' : '在 Sketchfab 打开模型与署名 →'}</a>
    </div>
    <figcaption className="viewer3d-caption">{en ? 'Models appear in the official Sketchfab viewer with credit to their creators under CC BY.' : '开放模型通过 Sketchfab 官方播放器展示，按 CC BY 许可署名。'}</figcaption>
  </figure>
}
