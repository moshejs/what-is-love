import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import '../lib/check'
import { content } from '../content'

// Both are under the SIL Open Font License 1.1; see README.md
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  display: 'block', // the 1.2s opening dark beat hides the swap
  variable: '--font-serif',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400'],
  display: 'block',
  variable: '--font-sans',
})

const { book, description, siteUrl, indexable } = content
const title = `${book.title} · ${book.author}`

export const metadata = {
  title,
  description,
  ...(indexable ? {} : { robots: { index: false, follow: false } }),
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
  openGraph: { type: 'website', title, description, ...(siteUrl ? { url: siteUrl } : {}) },
  twitter: { card: 'summary', title, description },
}

export const viewport = {
  themeColor: '#050507',
  width: 'device-width',
  initialScale: 1,
}

// Every line waits for the script to reveal it. Without scripts, show them all.
const NO_SCRIPT = `.w,.passage,.soft,.numeral,.top-label{opacity:1!important;filter:none!important;transform:none!important}
.top-label{transform:translateX(-50%)!important}.period{color:inherit!important}.cue,.rail,.whisper,.return-btn{display:none!important}`

export default function RootLayout({ children }) {
  return (
    <html lang={content.lang}>
      <body className={`${cormorant.variable} ${inter.variable}`}>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NO_SCRIPT }} />
        </noscript>
        {children}
      </body>
    </html>
  )
}
