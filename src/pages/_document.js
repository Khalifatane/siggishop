
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Luxury handcrafted macarons shop" />
        <meta name="theme-color" content="#ff7a7a" />
        <link rel="preconnect" href="https://cdn.sanity.io" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
