import type { Metadata } from 'next'
import KaleidoscopePlayground from '../../../components/gallery/kaleidoscope/KaleidoscopePlayground'
import { PROJECT_PREVIEWS } from '../../../content/projectPreviews'

const url = '/gallery/kaleidoscope'
const title = 'Kaleidoscope — interactive playground'
const description = 'Turn the barrel, change the mirror angle, and watch colored glass form new patterns in four animated studies.'
const preview = PROJECT_PREVIEWS[url]
const images = [{ url: preview.darkPoster ?? preview.poster, width: 960, height: 720, alt: 'Pink, violet and blue glass radiating from the center of Amber Bloom' }]

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Page() { return <KaleidoscopePlayground /> }
