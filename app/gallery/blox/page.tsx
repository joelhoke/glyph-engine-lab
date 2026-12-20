import type { Metadata } from 'next'
import BloxPlayground from '../../../components/gallery/blox/BloxPlayground'
import { PROJECT_PREVIEWS } from '../../../content/projectPreviews'

const url = '/gallery/blox'
const title = 'Blox — interactive playground'
const description = 'Paint translucent blocks, draw frames and layer soft washes of color on a grid. Try a new palette or take your painting into the full Blox studio.'
const images = [{ url: PROJECT_PREVIEWS[url].poster, width: 960, height: 720, alt: 'First Light, a Blox painting of overlapping blue, pink and violet squares' }]

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Page() { return <BloxPlayground /> }
