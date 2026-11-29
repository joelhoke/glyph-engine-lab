'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import GalleryHeader from '../../../components/gallery/GalleryHeader'
import type { GalleryItem } from '../../../components/gallery/galleryTypes'
import ViewerBackLink from '../../../components/gallery/ViewerBackLink'
import { useGalleryEmbed } from '../../../components/gallery/useGalleryEmbed'
import gallery from '../../../components/gallery/gallery.module.css'
import { PETTYSHETTY } from '../../../content/galleryHighlights'
import styles from './game.module.css'

const GalleryDialog = dynamic(() => import('../../../components/gallery/GalleryDialog'))

export default function GameCover({ item }: { item: GalleryItem }) {
  const embedded = useGalleryEmbed()
  const [trigger, setTrigger] = useState<HTMLAnchorElement | null>(null)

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
          <a href={PETTYSHETTY.embedHref} className={styles.play} aria-haspopup="dialog" onClick={event => {
            if (embedded || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
            event.preventDefault()
            setTrigger(event.currentTarget)
          }}>
            Play PettyShetty
          </a>
        </div>
      </main>
      {trigger && <GalleryDialog selection={{ item }} trigger={trigger} onClose={() => setTrigger(null)} />}
    </div>
  )
}
