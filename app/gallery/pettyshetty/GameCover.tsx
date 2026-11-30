'use client'

import dynamic from 'next/dynamic'
import { useState, type MouseEvent } from 'react'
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
  const [dialog, setDialog] = useState<{ trigger: HTMLAnchorElement; startWithReel: boolean } | null>(null)
  const openDialog = (event: MouseEvent<HTMLAnchorElement>, startWithReel: boolean) => {
    if (embedded || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    setDialog({ trigger: event.currentTarget, startWithReel })
  }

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
          <div className={styles.actions}>
            <a href={PETTYSHETTY.embedHref} className={styles.play} aria-haspopup="dialog" onClick={e => openDialog(e, false)}>Play PettyShetty</a>
            <a href={PETTYSHETTY.reel.href} className={styles.watch} aria-haspopup="dialog" onClick={e => openDialog(e, true)}>Watch reel</a>
          </div>
        </div>
      </main>
      {dialog && <GalleryDialog selection={{ item }} trigger={dialog.trigger} startWithReel={dialog.startWithReel} onClose={() => setDialog(null)} />}
    </div>
  )
}
