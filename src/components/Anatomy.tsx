import { Section } from './ui'
import Anatomy3D from './Anatomy3D'

export default function Anatomy() {
  return (
    <Section id="anatomy" tone="soft" title="淋巴系统图解">
      <h3>三维淋巴系统</h3>
      <Anatomy3D />
    </Section>
  )
}
