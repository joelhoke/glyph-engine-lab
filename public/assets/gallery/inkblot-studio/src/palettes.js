import { palettes, paletteKey, paletteInfo, customPalette, normalizeHex } from './core/paper.js'

const el = (id) => document.getElementById(id)
const storageKey = 'inkblot.palettes.v1'
const methods = {
  original: 'As applied',
  mono: 'Monochrome',
  density: 'By pigment density',
  ink: 'By original ink',
  shape: 'By shape',
}

function readLibrary() {
  try {
    const list = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(list) ? list.map(customPalette).filter(Boolean) : []
  } catch {
    return []
  }
}

function paintStrip(target, colors) {
  target.replaceChildren(
    ...colors.map((hex) => {
      const chip = document.createElement('i')
      chip.style.backgroundColor = hex || 'transparent'
      return chip
    }),
  )
}

// The form edits a copy. Only Save & use changes the current sheet.
export function createPaletteMenu({ current, choose, close, notify }) {
  const dialog = el('paletteEditor')
  const form = el('paletteForm')
  const title = el('paletteTitle')
  const fields = el('colorFields')
  const method = el('paletteMethod')
  const message = el('paletteError')
  let saved = readLibrary()
  let fromFile = []
  let editing = null
  let colors = []

  // Other tabs may change the shared library while this print is open.
  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey && event.key !== null) return
    saved = readLibrary()
    if (editing) editing = saved.find((p) => paletteKey(p) === paletteKey(editing)) ?? editing
    if (dialog.open) validate()
    if (!el('choices').hidden) show()
  })

  function store(next) {
    saved = next
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved))
    } catch {
      notify('Browser storage is unavailable. Palette changes last for this session.', 4600)
    }
  }

  function openProject(doc) {
    const refs = new Map()
    const collect = (ref) => {
      if (typeof ref === 'object') refs.set(paletteKey(ref), ref)
    }
    collect(doc.palette)
    for (const action of doc.actions) collect(action.palette)
    fromFile = [...refs.values()]
  }

  function show() {
    const list = el('swatches')
    list.replaceChildren()
    const active = paletteKey(current())
    const known = new Set(saved.map(paletteKey))
    const imported = fromFile.filter((p) => !known.has(paletteKey(p)))
    if (
      typeof current() === 'object' &&
      !known.has(active) &&
      !imported.some((p) => paletteKey(p) === active)
    )
      imported.unshift(current())
    // Original inks stays at the top, followed by personal sets and other presets.
    const refs = [0, ...saved, ...imported, ...Array.from(palettes.keys()).slice(1)]
    for (const ref of refs) {
      const key = paletteKey(ref)
      const p = paletteInfo(ref)
      const row = document.createElement('div')
      row.className = 'palette-row'
      const b = document.createElement('button')
      b.className = 'palette-option'
      b.setAttribute('aria-pressed', String(key === active))
      b.innerHTML =
        '<span class="chips"></span><span class="palette-label"><span></span><small></small></span><svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><use href="#check"/></svg>'
      paintStrip(b.firstChild, p.colors)
      b.querySelector('.palette-label span').textContent = p.name
      b.querySelector('small').textContent =
        typeof ref === 'object' && !known.has(key) ? 'From this print' : methods[p.method]
      b.title = p.name
      b.onclick = () => choose(ref)
      row.append(b)
      if (typeof ref === 'object') {
        const edit = document.createElement('button')
        edit.className = 'edit-palette'
        edit.title = (known.has(key) ? 'Edit ' : 'Save a copy of ') + p.name
        edit.setAttribute('aria-label', edit.title)
        edit.setAttribute('aria-haspopup', 'dialog')
        edit.innerHTML =
          '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><path d="m4 16 12-12a2.83 2.83 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/></svg>'
        edit.onclick = () => openEditor(p, known.has(key))
        row.append(edit)
      }
      list.append(row)
    }
    const selected = list.querySelector('[aria-pressed="true"]')
    selected.focus({ preventScroll: true })
    selected.scrollIntoView({ block: 'nearest' })
  }

  function nameTaken(name) {
    return [...palettes, ...saved].some(
      (p) => p !== editing && p.name.toLowerCase() === name.toLowerCase(),
    )
  }

  function validate() {
    const hexes = colors.map(normalizeHex)
    paintStrip(el('paletteStrip'), hexes)
    const name = title.value.trim()
    let error = ''
    if (!name) error = 'Name your palette.'
    else if (nameTaken(name)) error = 'This name is in use. Choose another.'
    else if (hexes.includes(null)) error = 'Use 3 or 6 hex digits for each color.'
    message.hidden = !error
    message.textContent = error
    el('savePalette').disabled = !!error
    return !error
  }

  function drawFields() {
    el('colorCount').textContent = 'Colors · ' + colors.length + ' of 8'
    el('addColor').disabled = colors.length >= 8
    fields.replaceChildren(
      ...colors.map((color, i) => {
        const row = document.createElement('div')
        row.className = 'palette-field'
        row.innerHTML =
          '<label><input type="color"></label><input type="text" autocapitalize="off" autocorrect="off" spellcheck="false"><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="icon"><use href="#close"/></svg></button>'
        const picker = row.querySelector('input[type=color]')
        const text = row.querySelector('input[type=text]')
        const remove = row.querySelector('button')
        picker.setAttribute('aria-label', 'Pick color ' + (i + 1))
        text.setAttribute('aria-label', 'Hex color ' + (i + 1))
        text.value = color
        text.onfocus = () => text.select()
        function sync() {
          colors[i] = text.value
          const hex = normalizeHex(text.value)
          if (hex) picker.value = hex
          picker.parentElement.style.setProperty('--hue', hex || 'transparent')
          text.setAttribute('aria-invalid', String(!hex))
        }
        sync()
        text.oninput = () => {
          sync()
          validate()
        }
        picker.oninput = () => {
          text.value = picker.value
          sync()
          validate()
        }
        remove.disabled = colors.length <= 2
        remove.setAttribute('aria-label', 'Remove color ' + (i + 1))
        remove.onclick = () => {
          colors.splice(i, 1)
          drawFields()
          const next = fields.children[Math.min(i, colors.length - 1)]
          next.querySelector(colors.length > 2 ? 'button' : 'input[type=text]').focus()
        }
        return row
      }),
    )
    validate()
  }

  function openEditor(source, isSaved = false) {
    close()
    editing = isSaved ? source : null
    el('editorTitle').textContent = editing ? 'Edit palette' : 'Custom palette'
    const base = source ?? paletteInfo(current())
    colors = [...base.colors]
    let name = source?.name ?? 'My palette'
    for (let n = 2; nameTaken(name); n++) name = 'My palette ' + n
    title.value = name
    method.value = ['shape', 'density'].includes(base.method) ? base.method : 'ink'
    el('deletePalette').hidden = !editing
    form.hidden = false
    dialog.setAttribute('aria-labelledby', 'editorTitle')
    el('removePrompt').hidden = true
    drawFields()
    dialog.showModal()
    dialog.scrollTop = 0
  }

  el('newPalette').onclick = () => openEditor()
  title.oninput = validate
  title.onfocus = () => title.select()
  el('addColor').onclick = () => {
    if (colors.length >= 8) return
    colors.push(palettes[0].colors.find((hex) => !colors.includes(hex)))
    drawFields()
    fields.lastElementChild.querySelector('input[type=text]').focus()
  }
  fields.onpaste = (event) => {
    const tokens = event.clipboardData
      ?.getData('text')
      .trim()
      .split(/[\s,;]+/)
    if (!tokens || tokens.length < 2) return
    event.preventDefault()
    if (tokens.length > 8 || !tokens.every(normalizeHex)) {
      message.textContent = 'Paste 2–8 valid hex codes separated by commas or spaces.'
      message.hidden = false
      el('savePalette').disabled = true
      return
    }
    colors = tokens.map(normalizeHex)
    drawFields()
    fields.querySelector('input[type=text]').focus()
  }
  form.onsubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    const next = customPalette({ name: title.value, colors, method: method.value })
    if (!next) return
    store([next, ...saved.filter((p) => p !== editing)])
    dialog.close()
    choose(next)
  }
  el('closeEditor').onclick = el('cancelEditor').onclick = () => dialog.close()
  dialog.onclose = () => el('palettes').focus({ preventScroll: true })
  el('deletePalette').onclick = () => {
    el('removeText').textContent =
      'Remove “' + editing.name + '” from this browser? Saved prints keep their colors.'
    form.hidden = true
    dialog.setAttribute('aria-labelledby', 'removeTitle')
    el('removePrompt').hidden = false
    el('keepPalette').focus()
  }
  el('keepPalette').onclick = () => {
    el('removePrompt').hidden = true
    dialog.setAttribute('aria-labelledby', 'editorTitle')
    form.hidden = false
    el('deletePalette').focus()
  }
  el('removePalette').onclick = () => {
    const key = paletteKey(editing)
    store(saved.filter((p) => p !== editing))
    fromFile = fromFile.filter((p) => paletteKey(p) !== key)
    dialog.close()
    if (paletteKey(current()) === key) choose(0)
  }
  return { show, openProject }
}
