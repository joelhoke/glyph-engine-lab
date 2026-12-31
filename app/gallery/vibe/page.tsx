import type { Metadata } from 'next'
import './vibe.css'
import PortfolioExperience from '../../../components/PortfolioExperience'

const description = 'Paint with moving type, change the colors and turn your own image into a field of letters.'

export const metadata: Metadata = {
  title: 'Vibe — interactive playground',
  description,
  alternates: { canonical: '/gallery/vibe' },
  openGraph: { title: 'Vibe', description, url: '/gallery/vibe', images: ['/assets/gallery/vibe.webp'] },
  twitter: { card: 'summary_large_image', title: 'Vibe', description, images: ['/assets/gallery/vibe.webp'] },
}

export default function VibePage() {
  return <PortfolioExperience vibeProject />
}
