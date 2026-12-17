export function sitePath(path: string, locale?: 'zh-CN' | 'en') {
  const cleanPath = path.replace(/^\//, '')
  const isAsset = /^(images|models|assets)\//.test(cleanPath) || cleanPath === 'favicon.svg'
  const en = !isAsset && (locale === 'en' || (locale === undefined && window.location.pathname.slice(import.meta.env.BASE_URL.length).startsWith('en/')))
  return import.meta.env.BASE_URL + (en ? 'en/' : '') + cleanPath
}
