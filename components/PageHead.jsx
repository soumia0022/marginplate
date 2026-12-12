import Head from 'next/head';

// Every page's <head>: title, description, canonical, Open Graph and Twitter tags, icons and stylesheets.
// The three layouts keep the stylesheet order of the original pages, because later sheets win in the cascade.
export const BASE = 'https://marginplate.marginplate.workers.dev';
const IMAGE = `${BASE}/assets/social-card.png`;


export default function PageHead({ variant, title, description, path, ogTitle, ogDescription, robots, jsonLd }) {
  const url = path ? BASE + path : null;
  const og = (
    <>
      <meta property="og:type" content={variant === 'guide' ? 'article' : 'website'} />
      <meta property="og:site_name" content="MarginPlate" />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content={IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="MarginPlate: find out which dishes actually make you money" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={IMAGE} />
    </>
  );
  const ld = jsonLd && (
    <script
      type="application/ld+json"
      // JSON-LD is data, not code, so the strict CSP (no inline scripts) still allows it.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  );

  return (
    <Head>
      <meta
        name="viewport"
        content={variant === 'guide' ? 'width=device-width,initial-scale=1' : 'width=device-width,initial-scale=1,viewport-fit=cover'}
      />
      <title>{title}</title>
      <meta name="description" content={description} />
      {robots && <meta name="robots" content={robots} />}
      {url && <link rel="canonical" href={url} />}
      {variant === 'home' && <meta name="theme-color" content="#00463c" />}
      {og}
      {variant === 'guide' && <link rel="stylesheet" href="/guide.css" />}
      {variant !== 'home' && <meta name="theme-color" content="#00463c" />}
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
      {variant === 'home' && <link rel="preload" href="/assets/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="" />}
      {variant === 'home' && <link rel="preload" href="/assets/fonts/inter-tight.woff2" as="font" type="font/woff2" crossOrigin="" />}
      <link rel="stylesheet" href="/assets/site.css" />
      {ld}
      {variant === 'page' && <link rel="stylesheet" href="/guide.css" />}
      {variant === 'home' && <link rel="stylesheet" href="/assets/home.css" />}
    </Head>
  );
}
