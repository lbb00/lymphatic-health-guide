import './citation.css'

export default function Citation({ href, children }: { href: string; children: string }) {
  return (
    <a className="inline-citation" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
