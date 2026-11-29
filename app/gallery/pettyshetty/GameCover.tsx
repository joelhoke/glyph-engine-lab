'use client'

import GalleryHeader from '../../../components/gallery/GalleryHeader'
import ViewerBackLink from '../../../components/gallery/ViewerBackLink'
import { useGalleryEmbed } from '../../../components/gallery/useGalleryEmbed'
import gallery from '../../../components/gallery/gallery.module.css'
import { PETTYSHETTY } from '../../../content/galleryHighlights'
import styles from './game.module.css'

export default function GameCover() {
  const embedded = useGalleryEmbed()

  return (
    <div className={gallery.shell} data-embedded={embedded}>
      {!embedded && <GalleryHeader />}
      <main id="main-content" className={styles.cover}>
        {!embedded && <ViewerBackLink href="/gallery" className={gallery.backLink}>← Gallery</ViewerBackLink>}
        <h1 className={styles.art}>
          <img src={PETTYSHETTY.thumbnail} width="1400" height="875" alt={PETTYSHETTY.title} />
        </h1>
        <div className={styles.controls}>
          <p className={gallery.intro}>{PETTYSHETTY.summary}</p>
          <a href="https://controller-flip-pettyshetty.idiosarcasm.chatgpt.site/" target="_top" className={styles.play}>
            Play PettyShetty
          </a>
        </div>
      </main>
    </div>
  )
}
