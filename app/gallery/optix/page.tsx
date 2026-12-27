import type { Metadata } from 'next'
import OptixPlayground from '../../../components/gallery/optix/OptixPlayground'
import { PROJECT_PREVIEWS } from '../../../content/projectPreviews'

const url = '/gallery/optix'
const title = 'Optix — interactive playground'
const description = 'Find a bird in a field of moving grain. Change the subject, stir the colors, and pause to watch the shape disappear.'
const images = [{ url: PROJECT_PREVIEWS[url].poster, width: 960, height: 720, alt: 'A bird in flight picked out in coral, gold and violet grain' }]

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Page() { return <OptixPlayground /> }
