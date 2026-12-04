import type { Metadata } from 'next'
import NeonPlayground from '../../../components/gallery/neon-sign/NeonPlayground'

export const metadata: Metadata = {
  title: 'Neon Sign — interactive playground',
  description: 'Draw a line, add a few words, and make a little light. Create custom neon signs.',
  alternates: { canonical: '/gallery/neon-sign' },
  openGraph: { url: '/gallery/neon-sign' },
}

export default function Page() { return <NeonPlayground /> }
