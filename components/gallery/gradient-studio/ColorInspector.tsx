import { useState } from 'react';
import { ActionButton } from '../playground/Controls';
import type { SampleHit } from './renderer';
import styles from './gradient.module.css';

export function ColorInspector({ hit }: { hit: SampleHit }) {
  const [copied, setCopied] = useState('');
  const color = hit.color;
  return <section className={styles.inspector} aria-label="Sampled color">
    <strong>{hit.mark === 'circle' ? 'Sampled dot' : hit.mark === 'rectangle' ? 'Sampled tile' : 'Sampled color'}</strong>
    <div className={styles.sample} style={{ background: color.css }} />
    <p>Frame paused · Artwork color</p>
    <output aria-label="Sampled HEX">{color.hex.toUpperCase()}</output>
    <span>RGB {color.rgb.join(', ')}</span>
    <span>HSL {color.hsl[0]}°, {color.hsl[1]}%, {color.hsl[2]}%</span>
    <ActionButton icon="copy" onClick={async () => {
      try { await navigator.clipboard.writeText(color.hex); setCopied('Copied HEX'); }
      catch { setCopied('Select the HEX value to copy it.'); }
    }}>Copy HEX</ActionButton>
    <span role="status">{copied}</span>
  </section>;
}
