import './gallery.css'

const embedded = window.parent !== window && new URLSearchParams(location.search).get('gallery-embed') === '1'
if (embedded) {
  document.body.classList.add('embedded')
  document.getElementById('fullscreen').hidden = true
  // Check before Treely's document handler dismisses a panel or cinema mode.
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented || document.fullscreenElement) return
    if (document.querySelector('dialog[open]')) return
    if (!document.getElementById('panel').hidden || document.getElementById('app').classList.contains('cinema')) return
    event.preventDefault()
    window.parent.postMessage({ type: 'gallery:escape' }, location.origin)
  }, true)
} else {
  const back = document.createElement('a')
  back.href = '/gallery'
  back.className = 'gallery-back'
  back.title = 'Back to gallery'
  back.setAttribute('aria-label', back.title)
  back.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>'
  document.querySelector('header').prepend(back)
}
