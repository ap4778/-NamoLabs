import path from "path"
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { VitePWA } from 'vite-plugin-pwa'
import seoMetaPlugin from './vite-plugin-seo-meta'

function nonBlockingCss(): Plugin {
  return {
    name: 'non-blocking-css',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(
        /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]*\.css)"[^>]*\/?>/g,
        (_match, href) => {
          // Use a more iOS-safe approach: rel=preload with onload swap,
          // plus a noscript fallback AND a setTimeout safety net for iOS Safari
          // where onload can silently fail when served from PWA cache.
          return `<link rel="preload" as="style" href="${href}" onload="this.onload=null;this.rel='stylesheet'" id="css-${href.replace(/\W/g,'_')}"><noscript><link rel="stylesheet" href="${href}"></noscript><script>setTimeout(function(){var l=document.getElementById('css-${href.replace(/\W/g,'_')}');if(l&&l.rel!=='stylesheet')l.rel='stylesheet';},0);</script>`
        }
      )
    },
  }
}

// The PWA service worker registration script is injected without defer,
// blocking first render by ~228ms. This plugin adds defer automatically.
function deferServiceWorker(): Plugin {
  return {
    name: 'defer-service-worker',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(
        /(<script)([^>]*id="vite-plugin-pwa:register-sw"[^>]*>)/g,
        '$1 defer$2'
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
  },
  plugins: [
    react(),
    nonBlockingCss(),
    deferServiceWorker(),
    seoMetaPlugin(),
    // Generate pre-compressed .gz files for all assets
    compression({ algorithm: 'gzip', ext: '.gz', threshold: 1024 }),
    // Generate pre-compressed .br files (brotli — smaller than gzip)
    compression({ algorithm: 'brotliCompress', ext: '.br', threshold: 1024 }),
    // Automatic image optimization for production
    ViteImageOptimizer({
      png: { quality: 80 },
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
      webp: { lossless: true },
      avif: { lossless: true },
    }),
    // Progressive Web App caching
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'robots.txt'],
      manifest: false, // Already generated manually in index.html
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Explicit browser targets ensure Rolldown output is compatible with
    // iOS Safari 15+ (covers ~98% of active iOS devices as of 2026).
    target: ['es2020', 'safari15', 'chrome87', 'firefox78', 'edge88'],
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
      },
    },
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router')) return 'vendor-react'
            if (id.includes('/gsap')) return 'vendor-gsap'
            if (id.includes('framer-motion') || id.includes('/motion/')) return 'vendor-framer'
            if (id.includes('@supabase')) return 'vendor-supabase'
            if (id.includes('@paper-design') || id.includes('ShaderRenderer')) return 'vendor-shader'
            if (id.includes('lucide') || id.includes('clsx') || id.includes('class-variance') || id.includes('tailwind-merge')) return 'vendor-ui'
          }
        },
      },
    },
  },
})

