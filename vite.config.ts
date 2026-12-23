import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const rawSiteUrl = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const siteUrl = /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : '';

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Injects canonical, og:url, and absolute social/JSON-LD/sitemap/robots URLs
      // automatically once VITE_SITE_URL is set to the confirmed production domain.
      {
        name: 'configure-seo-site-url',
        ...(() => {
          let resolvedOutDir = path.resolve(__dirname, 'dist');
          return {
            configResolved(config: {root: string; build: {outDir: string}}): void {
              resolvedOutDir = path.resolve(config.root, config.build.outDir);
            },
            transformIndexHtml(html: string): string {
              if (!siteUrl) {
                return html;
              }
              const updated = html
                .replaceAll(
                  'content="/images/shonelanga-social.jpg"',
                  `content="${siteUrl}/images/shonelanga-social.jpg"`,
                )
                .replaceAll(
                  '"image": "/images/shonelanga-social.jpg"',
                  `"url": "${siteUrl}/",\n        "image": "${siteUrl}/images/shonelanga-social.jpg"`,
                )
                .replaceAll(
                  '"logo": "/brand/shonelanga-logo-header.png"',
                  `"logo": "${siteUrl}/brand/shonelanga-logo-header.png"`,
                );
              const canonicalTags = [
                `    <link rel="canonical" href="${siteUrl}/" />`,
                `    <meta property="og:url" content="${siteUrl}/" />`,
              ].join('\n');
              return updated.replace('</head>', `${canonicalTags}\n  </head>`);
            },
            closeBundle(error?: Error): void {
              if (error || !siteUrl) {
                return;
              }
              const sitemapPath = path.join(resolvedOutDir, 'sitemap.xml');
              if (fs.existsSync(sitemapPath)) {
                const sitemap = fs
                  .readFileSync(sitemapPath, 'utf8')
                  .replace(/\s*<!--.*?-->\s*/g, '\n')
                  .replaceAll('__SITE_URL__', siteUrl);
                fs.writeFileSync(sitemapPath, sitemap, 'utf8');
              }
              const robotsPath = path.join(resolvedOutDir, 'robots.txt');
              if (fs.existsSync(robotsPath)) {
                const robots = fs
                  .readFileSync(robotsPath, 'utf8')
                  .replace(
                    /# Update with your production domain.*(\r?\n)# Sitemap:.*/,
                    `Sitemap: ${siteUrl}/sitemap.xml`,
                  );
                fs.writeFileSync(robotsPath, robots, 'utf8');
              }
            },
          };
        })(),
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
