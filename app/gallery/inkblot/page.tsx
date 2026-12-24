import type { Metadata } from 'next'
import InkblotPlayground from '../../../components/gallery/inkblot/InkblotPlayground'
import { PROJECT_PREVIEWS } from '../../../content/projectPreviews'

const url = '/gallery/inkblot'
const title = 'Inkblot — interactive playground'
const description = 'Drop ink on paper and fold it to make a mirrored print. Try a different palette, layer wet ink over dry marks, or open the full studio to save your print.'
const images = [{ url: PROJECT_PREVIEWS[url].poster, width: 960, height: 720, alt: 'Summer Storm, a mirrored ink print with a cobalt center and wings of gold, pink and orange' }]

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Page() { return <InkblotPlayground /> }
