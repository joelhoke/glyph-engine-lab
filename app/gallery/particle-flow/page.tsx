import type { Metadata } from 'next'
import FlowPlayground from '../../../components/gallery/particle-flow/FlowPlayground'

export const metadata: Metadata = {
  title: 'Particle Flow — interactive playground',
  description: 'Attract or repel particles with your pointer and watch their motion stir a rippling mesh gradient.',
  alternates: { canonical: '/gallery/particle-flow' },
  openGraph: { url: '/gallery/particle-flow' },
}

export default function Page() { return <FlowPlayground /> }
