import type { Metadata } from 'next'
import { PETTYSHETTY } from '../../../content/galleryHighlights'
import { galleryProjectItem } from '../../../components/gallery/galleryCatalog'
import GameCover from './GameCover'

export const metadata: Metadata = {
  title: PETTYSHETTY.title,
  description: PETTYSHETTY.summary,
  alternates: { canonical: PETTYSHETTY.href },
  openGraph: {
    title: PETTYSHETTY.title,
    description: PETTYSHETTY.summary,
    url: PETTYSHETTY.href,
    images: [{ url: PETTYSHETTY.thumbnail, width: 1400, height: 875, alt: PETTYSHETTY.title }],
  },
}

export default function PettyShettyPage() {
  return <GameCover item={galleryProjectItem(PETTYSHETTY)} />
}
