import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en-GB">
      <Head>
        {/* Blocking on purpose: applies a saved light/dark choice before the first paint, so there's no flash. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/assets/boot.js" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
