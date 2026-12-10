import type { Metadata } from 'next'
import TunnelPlayground from '../../../components/gallery/tunneltecture/TunnelPlayground'

export const metadata: Metadata = {
  title: 'Tunneltecture — interactive playground',
  description: 'Build a limestone passage from cut panels and explore it in 3D.',
  alternates: { canonical: '/gallery/tunneltecture' },
  openGraph: { url: '/gallery/tunneltecture' },
}

export default function Page() {
  return <TunnelPlayground />
}
