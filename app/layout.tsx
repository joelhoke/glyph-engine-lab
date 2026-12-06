import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Cabin } from 'next/font/google'
import GalleryTransition from '../components/gallery-transition/GalleryTransition'
import ThemeReady from '../components/ThemeReady'
import { RECRUITER_LINKS } from '../content/site'
import './globals.css'

// Cabin 700 for primary display headings (Vibe/Collaborate headings, Work
// slide titles, protected case-study titles); Cabin 400 for the collaborate
// conversation copy (visitor messages, guide answers, composer text, preview
// excerpts — the intentional exception to the Departure Mono default, see
// docs/style-guide.md §3.3). next/font self-hosts at build time — no runtime
// request to Google. Everything else keeps the Departure Mono stack.
const cabin = Cabin({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-display',
})

// viewport-fit=cover lets the chat shell respect env(safe-area-inset-*)
// instead of being letterboxed away from the notch/home indicator.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

// Production origin. Used for metadataBase (resolves relative OG/icon URLs)
// and the canonical link.
const SITE_URL = 'https://joelhoke.me'

const SITE_TITLE = 'joel hoke design'
const SITE_DESCRIPTION =
  'Design portfolio of Joel Hoke — selected work, experiments in motion and type, and ways to collaborate.'

/**
 * Minimal inline fallback styling (M9 launch hardening). When the external
 * stylesheet fails to load — tunnel interstitials, blocked assets, strict
 * MIME rejection — these rules keep the branded no-JavaScript/error state,
 * the skip link, and the visually hidden semantic digests presentable. This
 * deliberately covers ONLY the chrome that must never appear as raw
 * unstyled content; the full design lives in globals.css and is not
 * duplicated here. The dark values are the default; the same
 * `prefers-color-scheme` media query as globals.css carries the light set,
 * so light-mode visitors never see a dark flash even when CSS/JS fail.
 */
const CRITICAL_FALLBACK_CSS = `
body{margin:0;background:#090c12;color:#ccc;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.skip-link{position:fixed;top:.75rem;left:.75rem;z-index:100;padding:.6rem 1rem;border-radius:8px;background:#0e1620;color:#f7fbff;text-decoration:none;transform:translateY(-300%)}
.skip-link:focus-visible{transform:none;outline:2px solid #8abaff;outline-offset:3px}
.canvas-fallback{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.9rem;padding:2rem 1.5rem;text-align:center;background:radial-gradient(circle at 50% 45%,#141026 0%,#090c12 75%)}
.canvas-fallback-logo{width:90px;height:90px}
.canvas-fallback-title{font-size:1.25rem;letter-spacing:.08em;color:#f5f7fb;margin:0}
.canvas-fallback-copy{font-size:.85rem;line-height:1.7;color:#c5d4ea;margin:0}
.noscript-note{position:fixed;left:50%;bottom:1.25rem;transform:translateX(-50%);max-width:32rem;margin:0;padding:.75rem 1.1rem;border:1px solid rgba(143,227,245,.35);border-radius:10px;background:rgba(14,22,32,.92);color:#d8edf2;font-size:.8rem;line-height:1.6;text-align:center;z-index:60}
@media (prefers-color-scheme: light){
body{background:#f4f6f9;color:#44536a}
.skip-link{background:#ffffff;color:#101826}
.skip-link:focus-visible{outline-color:#0c5e7d}
.canvas-fallback{background:radial-gradient(circle at 50% 45%,#ffffff 0%,#f4f6f9 75%)}
.canvas-fallback-title{color:#101826}
.canvas-fallback-copy{color:#44536a}
.noscript-note{border-color:rgba(12,94,125,.4);background:rgba(255,255,255,.94);color:#24465a}
}
`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s — ${SITE_TITLE}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: SITE_TITLE,
    type: 'website',
    images: [
      {
        url: '/assets/og-home-hero-1200x630.jpg',
        width: 1200,
        height: 630,
        alt: 'Joel Hoke’s landing page hero: a blue portrait and floating creative tools above open hands.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{
      url: '/assets/og-home-hero-1200x630.jpg',
      alt: 'Joel Hoke’s landing page hero: a blue portrait and floating creative tools above open hands.',
    }],
  },
  icons: {
    icon: { url: '/favicon-32x32.png?v=jh-vector-3', type: 'image/png', sizes: '32x32' },
    apple: { url: '/apple-icon-180x180.png?v=jh-vector-3', type: 'image/png', sizes: '180x180' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <Script src="/assets/branding/favicon.js?v=jh-vector-3" strategy="afterInteractive" />
      <body className={cabin.variable}>
        {/* Inline first so the branded chrome never flashes unstyled when the
            external stylesheet is slow, blocked, or rejected. */}
        <style dangerouslySetInnerHTML={{ __html: CRITICAL_FALLBACK_CSS }} />
        {/* Marks recognized mode deep links (`#work/...`, `#vibe`,
            `#collaborate`) before first paint so the shell can resolve them
            instantly — back/forward onto a deep link returns to that view
            instead of flashing the landing and animating away from it. The
            mode list mirrors EXPERIENCE_SCENE_KEYS in engine/experienceHash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var h=location.hash.replace(/^#/,'').trim().toLowerCase().split('/')[0];if(h==='work'||h==='vibe'||h==='collaborate'){document.documentElement.setAttribute('data-deep-link','')}}catch(e){}})()`,
          }}
        />
        {/* Gates the globals.css theme transitions until after hydration, so
            the first paint never animates — only live system changes fade. */}
        <ThemeReady />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <GalleryTransition>{children}</GalleryTransition>
        <noscript>
          {/* No-JS navigation (phase 6): the menu trigger is inert without
              JavaScript, so prerendered plain links carry every destination
              — scene hashes resolve through engine/experienceHash. */}
          <nav className="noscript-nav" aria-label="Site">
            <a href="/#work">Work</a>
            <a href="/#vibe">Vibe</a>
            <a href="/gallery">Gallery</a>
            <a href={RECRUITER_LINKS.resume.url}>{RECRUITER_LINKS.resume.label}</a>
            <a href={RECRUITER_LINKS.linkedin.url}>{RECRUITER_LINKS.linkedin.label}</a>
            <a href={RECRUITER_LINKS.email.url}>{RECRUITER_LINKS.email.label}</a>
          </nav>
          <p className="noscript-note">
            JavaScript is disabled, so the interactive canvas is offline. The
            work, vibe, and collaborate summaries on this page remain readable
            — enable JavaScript to explore the full experience.
          </p>
        </noscript>
      </body>
    </html>
  )
}
