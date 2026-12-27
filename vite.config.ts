import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  const rawBase = process.env.VITE_BASE_PATH || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        registerType: 'prompt',
        injectRegister: false,
        includeAssets: [],
        manifest: {
          id: base,
          name: 'Elly Warak — اللي وراك',
          short_name: 'Elly Warak',
          description:
            'Personal mission-control PWA built around the 10:00 AM daily accountability cycle.',
          start_url: base,
          scope: base,
          display: 'standalone',
          orientation: 'portrait',
          theme_color: '#0c0d10',
          background_color: '#0c0d10',
          lang: 'en',
          dir: 'auto',
          categories: ['productivity', 'utilities'],
          icons: [
            {
              src: `${base}icons/icon-192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}icons/icon-512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}icons/maskable-512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: `${base}icons/icon.svg`,
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any',
            },
          ],
          shortcuts: [
            {
              name: 'Delay Check-In',
              short_name: 'Check-In',
              url: `${base}check-in`,
              icons: [{ src: `${base}icons/icon-192.png`, sizes: '192x192' }],
            },
            {
              name: 'Cycle Archive',
              short_name: 'Archive',
              url: `${base}archive`,
              icons: [{ src: `${base}icons/icon-192.png`, sizes: '192x192' }],
            },
          ],
        },
        injectManifest: {
          globPatterns: ['**/*.{js,css,html,svg,png,woff2,woff,json}'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        },
        includeManifestIcons: false,
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    server: {
      port: 5173,
      strictPort: true,
    },
    preview: {
      port: 4173,
      strictPort: true,
    },
  };
});
