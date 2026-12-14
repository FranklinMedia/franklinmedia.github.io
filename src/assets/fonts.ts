import bsdLatin from '@/assets/fonts/big-shoulders-display-latin.woff2?url'
import bsdLatinExt from '@/assets/fonts/big-shoulders-display-latin-ext.woff2?url'
import fgLatin from '@/assets/fonts/familjen-grotesk-latin.woff2?url'
import fgLatinExt from '@/assets/fonts/familjen-grotesk-latin-ext.woff2?url'

/** The self-hosted fonts. They are the only render-blocking asset, so they
 *  are preloaded; the stylesheet carries the matching @font-face rules. */
export const fontPreloads = [
  { href: bsdLatin, crossOrigin: true },
  { href: fgLatin, crossOrigin: true },
  { href: bsdLatinExt, crossOrigin: true },
  { href: fgLatinExt, crossOrigin: true },
]
