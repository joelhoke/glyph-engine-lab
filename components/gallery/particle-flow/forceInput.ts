import styles from './flow.module.css'

/** Feed touch-down and keyboard input through the renderer's mouse-force path. */
export function bindForceInput(canvas: HTMLCanvasElement, marker: HTMLSpanElement) {
  let x = .5
  let y = .5
  let keyboardActive = false

  function moveForce(clientX: number, clientY: number, pointerType: string) {
    canvas.dispatchEvent(new PointerEvent('pointermove', { clientX, clientY, pointerType, isPrimary: true }))
  }

  function leaveForce() {
    canvas.dispatchEvent(new PointerEvent('pointerleave'))
  }

  function pointerDown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return
    canvas.focus({ preventScroll: true })
    if (event.pointerType !== 'mouse') canvas.setPointerCapture(event.pointerId)
    moveForce(event.clientX, event.clientY, event.pointerType)
  }

  function pointerMove(event: PointerEvent) {
    if (event.pointerType === 'keyboard') return
    keyboardActive = false
    marker.hidden = true
  }

  function pointerUp(event: PointerEvent) {
    if (event.pointerType !== 'mouse' && event.isPrimary) leaveForce()
  }

  function endKeyboardForce() {
    if (keyboardActive) leaveForce()
    keyboardActive = false
    marker.hidden = true
    x = y = .5
  }

  function keyDown(event: KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === 'Escape') {
      // Keep Escape available to the surrounding gallery dialog.
      endKeyboardForce()
      return
    }
    const step = event.shiftKey ? .12 : .04
    switch (event.key) {
      case 'ArrowLeft': x -= step; break
      case 'ArrowRight': x += step; break
      case 'ArrowUp': y -= step; break
      case 'ArrowDown': y += step; break
      default: return
    }
    event.preventDefault()
    x = Math.max(0, Math.min(1, x))
    y = Math.max(0, Math.min(1, y))
    const bounds = canvas.getBoundingClientRect()
    marker.style.left = `${x * 100}%`
    marker.style.top = `${y * 100}%`
    marker.hidden = false
    keyboardActive = true
    moveForce(bounds.left + x * bounds.width, bounds.top + y * bounds.height, 'keyboard')
  }

  canvas.tabIndex = 0
  canvas.setAttribute('role', 'application')
  canvas.setAttribute('aria-description', 'Move the pointer or touch the particles to apply the selected force. Use the arrow keys to steer the force, or hold Shift for larger steps.')
  canvas.classList.add(styles.forceCanvas)
  canvas.addEventListener('pointerdown', pointerDown)
  canvas.addEventListener('pointermove', pointerMove)
  canvas.addEventListener('pointerup', pointerUp)
  canvas.addEventListener('pointercancel', pointerUp)
  canvas.addEventListener('lostpointercapture', pointerUp)
  canvas.addEventListener('keydown', keyDown)
  canvas.addEventListener('blur', endKeyboardForce)
  return () => {
    endKeyboardForce()
    canvas.removeAttribute('role')
    canvas.removeAttribute('aria-description')
    canvas.removeAttribute('tabindex')
    canvas.classList.remove(styles.forceCanvas)
    canvas.removeEventListener('pointerdown', pointerDown)
    canvas.removeEventListener('pointermove', pointerMove)
    canvas.removeEventListener('pointerup', pointerUp)
    canvas.removeEventListener('pointercancel', pointerUp)
    canvas.removeEventListener('lostpointercapture', pointerUp)
    canvas.removeEventListener('keydown', keyDown)
    canvas.removeEventListener('blur', endKeyboardForce)
  }
}
