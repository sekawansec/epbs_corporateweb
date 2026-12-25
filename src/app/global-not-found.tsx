import Link from 'next/link';
import { fontVariables } from '@/config/fonts';
import '@/styles/globals.css';
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <head>
        <title>404 | EPBS</title>
        <meta
          name="description"
          content="The requested EPBS page could not be found."
        />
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
