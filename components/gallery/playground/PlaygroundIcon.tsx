import RefreshCcwAlt3Icon from '../../icons/RefreshCcwAlt3Icon'
import styles from './playground.module.css'

const glyphs = {
  fold: <path d="M3 4H21V20H3Z M12 4V7 M12 10V13 M12 17V20 M3 4L9 8V16L3 20" />,
  dry: <><circle cx="12" cy="12" r="5" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" /></>,
  inspect: <><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M7 10h6M10 7v6" /></>,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V3H3v13h5" /></>,
  power: <><path d="M12 2v10M6 5a9 9 0 1 0 12 0" /></>,
  select: <path d="m4 3 6 18 3-7 7-3Z" />,
  pen: <><path d="m4 3 12 4 4 12-9-4Z M4 3l9 9" /><circle cx="13" cy="12" r="2" /></>,
  nodes: <><path d="M4 19C4 5 20 19 20 5" /><circle cx="4" cy="19" r="2" /><circle cx="20" cy="5" r="2" /></>,
  line: <path d="M4 12h16" />,
  rectangle: <rect x="4" y="4" width="16" height="16" rx="1" />,
  block: <rect x="4" y="4" width="16" height="16" rx="1" fill="currentColor" />,
  brush: <path d="M8.4 13.4C10 10.4 17.1 3.1 19.8 2.6c1-.1 1.8.7 1.6 1.7-.5 2.7-7.8 9.8-10.7 11.3m-2.3-2.2c-5.6-.6-2.9 5.1-6.2 6.9 4.9 1.4 9.2-.6 8.5-4.7z" />,
  wash: <path d="M12 2.5C9.3 6.6 5 10.4 5 14.4a7 7 0 0 0 14 0c0-4-4.3-7.8-7-11.9ZM8.5 14.5a3.8 3.8 0 0 0 3.3 3.6" />,
  ellipse: <ellipse cx="12" cy="12" rx="9" ry="7" />,
  check: <path d="m4 12 5 5L20 6" />,
  expand: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />,
  play: <path d="m7 4 13 8-13 8Z" />,
  pause: <path d="M8 4v16m8-16v16" strokeWidth="3" />,
  add: <path d="M12 4v16M4 12h16" />,
  remove: <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" />,
  draw: <path d="m4 15 11-11a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1Zm9-9 5 5" />,
  move: <path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3" />,
  grab: <path d="M5 12V8a1.5 1.5 0 0 1 3 0v3-6a1.5 1.5 0 0 1 3 0v6-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v8l2-2a1.5 1.5 0 0 1 2 2l-4 6c-1 1-2 2-4 2h-2c-3 0-5-2-6-5l-2-4a1.5 1.5 0 0 1 2-1Z" />,
  orbit: <><circle cx="12" cy="12" r="5" /><ellipse cx="12" cy="12" rx="11" ry="3.5" transform="rotate(-30 12 12)" /></>,
  drop: <><path d="M12 2v11m-4-4 4 4 4-4" /><ellipse cx="12" cy="18" rx="8" ry="3" /></>,
  ripple: <><ellipse cx="12" cy="13" rx="10" ry="5" /><ellipse cx="12" cy="13" rx="5" ry="2.4" /></>,
  sphere: <><circle cx="12" cy="12" r="9" /><path d="M6 11c0-2.5 2-5 4-5" /></>,
  pyramid: <path d="m12 2 10 15-8 5L2 17Zm0 0 2 20" />,
  cube: <path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10" />,
  surface: <path d="M3 10h18M3 15q2-2 4 0t4 0t4 0t4 0" />,
  ladder: <path d="M6 2v20M18 2v20M6 5h12M6 12h12M6 19h12" />,
  triforce: <path d="m12 3 10 17H2Zm-5 8.5h10L12 20Z" />,
  overhead: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="12" cy="12" r="4" /></>,
  underwater: <><path d="M2 6q2-2 4 0t4 0t4 0t4 0t4 0" /><circle cx="9" cy="17" r="3" /><circle cx="15" cy="12" r="1.5" /></>,
  shapes: <><circle cx="8" cy="8" r="5" /><path d="M14 11h7v10H10v-7" /></>,
  text: <path d="M4 7V4h16v3m-8-3v16m-4 0h8" />,
  roll: <path d="M4 13a8 8 0 1 1 3 6m-3-1v-6h6" />,
  breathe: <path d="m3 3 6 6M3 8V3h5m13 18-6-6m6 1v5h-5" />,
  flow: <path d="M2 9c6 0 5 9 11 9 5 0 4-9 9-9M2 5c6 0 5 9 11 9 5 0 4-9 9-9" />,
  rays: <path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.5 5.5l3 3m7 7 3 3m0-13-3 3m-7 7-3 3" />,
  glow: <><path d="m3 15 5-7 7 8 6-8" strokeWidth="5" opacity=".3" /><path d="m3 15 5-7 7 8 6-8" /></>,
  theme: <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" /></>,
  time: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
  scroll: <><rect x="6" y="2" width="12" height="20" rx="6" /><path d="M12 6v4" /></>,
  bands: <path d="m3 9 17-5M3 15l18-6M4 20l17-5" />,
  radial: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  noise: <path d="m3 10 3 3 4-7 3 11 3-6 3 3 2-5" />,
  elements: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
  object: <rect x="3" y="3" width="18" height="18" rx="3" />,
}

export type PlaygroundIconName = keyof typeof glyphs | 'reset' | 'undo'

export function PlaygroundIcon({ name }: { name: PlaygroundIconName }) {
  if (name === 'reset') return <RefreshCcwAlt3Icon className={styles.controlIcon} />
  if (name === 'undo') return <span aria-hidden="true" className={`${styles.controlIcon} ${styles.undoIcon}`} />
  return <svg className={styles.controlIcon} aria-hidden="true" focusable="false" viewBox="0 0 24 24"
    width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {glyphs[name]}
  </svg>
}
