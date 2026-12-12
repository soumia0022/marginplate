/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain static HTML in ./out, served by the Cloudflare Worker's static assets (see wrangler.jsonc).
  output: 'export',
  // Keep the existing URLs: /guides/ is out/guides/index.html.
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
};

export default nextConfig;
