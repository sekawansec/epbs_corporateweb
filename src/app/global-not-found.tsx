import Link from 'next/link';
import { fontVariables, fontStyles } from '@/config/fonts';
import '@/styles/globals.css';
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} style={fontStyles}>
      <head>
        <title>404 | EPBS</title>
        <meta name="robots" content="noindex" />
      </head>
      <body>
        <main className="container section">
          <p className="eyebrow">EPBS / 404</p>
          <h1>Page not found</h1>
          <p>Halaman tidak ditemukan / 页面未找到</p>
          <Link className="text-link" href="/">
            Pilih bahasa / Choose language / 选择语言
          </Link>
        </main>
      </body>
    </html>
  );
}
