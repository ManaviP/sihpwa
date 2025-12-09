// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react-swc";
// import path from "path";
// import viteCompression from "vite-plugin-compression";
// import viteImagemin from "vite-plugin-imagemin";
// import { visualizer } from "rollup-plugin-visualizer";
// import webfontDownload from "vite-plugin-webfont-dl";

// // https://vitejs.dev/config/
// export default defineConfig(({ mode }) => ({
//   server: {
//     host: "::",
//     port: 8080,
//     proxy: {
//       '/api': {
//         target: 'http://localhost:5000',
//         changeOrigin: true,
//         secure: false,
//         ws: true,
//         configure: (proxy, _options) => {
//           proxy.on('proxyReq', (proxyReq, req, _res) => {
//             // Forward cookies
//             if (req.headers.cookie) {
//               proxyReq.setHeader('cookie', req.headers.cookie);
//             }
//           });
//         },
//       },
//       '/admin': {
//         target: 'http://localhost:5000',
//         changeOrigin: true,
//         secure: false,
//         configure: (proxy, _options) => {
//           proxy.on('proxyReq', (proxyReq, req, _res) => {
//             // Forward cookies
//             if (req.headers.cookie) {
//               proxyReq.setHeader('cookie', req.headers.cookie);
//             }
//           });
//         },
//       },
//     },
//   },
//   plugins: [
//     react(),

//     // Optimize images during build
//     viteImagemin({
//       gifsicle: {
//         optimizationLevel: 7,
//         interlaced: false,
//       },
//       optipng: {
//         optimizationLevel: 7,
//       },
//       mozjpeg: {
//         quality: 80,
//       },
//       pngquant: {
//         quality: [0.8, 0.9],
//         speed: 4,
//       },
//       svgo: {
//         plugins: [
//           {
//             name: 'removeViewBox',
//             active: false,
//           },
//           {
//             name: 'removeEmptyAttrs',
//             active: false,
//           },
//         ],
//       },
//     }),

//     // Download and bundle web fonts
//     webfontDownload(),

//     // Compress assets with gzip
//     viteCompression({
//       algorithm: 'gzip',
//       ext: '.gz',
//       threshold: 10240, // Only compress files > 10KB
//       deleteOriginFile: false,
//     }),

//     // Compress assets with brotli
//     viteCompression({
//       algorithm: 'brotliCompress',
//       ext: '.br',
//       threshold: 10240,
//       deleteOriginFile: false,
//     }),

//     // Bundle analyzer (only in analyze mode)
//     mode === 'analyze' && visualizer({
//       open: true,
//       filename: 'dist/stats.html',
//       gzipSize: true,
//       brotliSize: true,
//     }),
//   ].filter(Boolean),

//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//       // Route all `import { toast } from 'sonner'` to our branded wrapper
//       "sonner": path.resolve(__dirname, "./src/lib/toast"),
//     },
//   },

//   // Build optimizations
//   build: {
//     target: 'es2020', // ES2020 required for BigInt support (Web3 libraries)
//     minify: 'esbuild',
//     cssMinify: true,

//     // Enable code splitting
//     rollupOptions: {
//       output: {
//         manualChunks: {
//           // Vendor chunks for better caching
//           'react-vendor': ['react', 'react-dom', 'react-router-dom'],
//           'ui-vendor': [
//             '@radix-ui/react-avatar',
//             '@radix-ui/react-dialog',
//             '@radix-ui/react-dropdown-menu',
//             '@radix-ui/react-popover',
//             '@radix-ui/react-select',
//             '@radix-ui/react-tooltip',
//           ],
//           'web3-vendor': ['wagmi', 'viem', '@rainbow-me/rainbowkit'],
//           'animation-vendor': ['framer-motion', 'gsap'],
//           'query-vendor': ['@tanstack/react-query', 'axios'],
//         },
//         // Optimize chunk file names
//         chunkFileNames: 'assets/js/[name]-[hash].js',
//         entryFileNames: 'assets/js/[name]-[hash].js',
//         assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
//       },
//     },

//     // Chunk size warnings
//     chunkSizeWarningLimit: 1000,

//     // Source maps for production debugging (disable for smaller build)
//     sourcemap: false,
//   },

//   // Optimize dependencies
//   optimizeDeps: {
//     include: [
//       'react',
//       'react-dom',
//       'react-router-dom',
//       '@tanstack/react-query',
//       'axios',
//       'framer-motion',
//       'lucide-react',
//     ],
//   },
// }));
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import viteCompression from "vite-plugin-compression";
import viteImagemin from "vite-plugin-imagemin";
import { visualizer } from "rollup-plugin-visualizer";
import webfontDownload from "vite-plugin-webfont-dl";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        ws: true,
        configure: (proxy, _options) => {
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            // Forward cookies
            if (req.headers.cookie) {
              proxyReq.setHeader('cookie', req.headers.cookie);
            }
          });
        },
      },
      '/admin': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        configure: (proxy, _options) => {
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            // Forward cookies
            if (req.headers.cookie) {
              proxyReq.setHeader('cookie', req.headers.cookie);
            }
          });
        },
      },
    },
  },

  plugins: [
    react(),

    // 🔹 PWA plugin
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.ico',
        'robots.txt',
        'apple-touch-icon.png'
      ],
      devOptions: {
        enabled: true,          // enable PWA in `npm run dev` for testing
        type: 'module',
      },
      manifest: {
        name: 'TripIt',
        short_name: 'TripIt',
        description: 'Your travel planner PWA',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0f172a',
        orientation: 'portrait-primary',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,avif}'],
        runtimeCaching: [
          {
            // Cache your API calls (Python/Node backend through /api)
            urlPattern: /\/api\//,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              networkTimeoutSeconds: 10,
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            // Cache /admin if your frontend hits it
            urlPattern: /\/admin\//,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'admin-api-cache',
              networkTimeoutSeconds: 10,
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),

    // Optimize images during build
    viteImagemin({
      gifsicle: {
        optimizationLevel: 7,
        interlaced: false,
      },
      optipng: {
        optimizationLevel: 7,
      },
      mozjpeg: {
        quality: 80,
      },
      pngquant: {
        quality: [0.8, 0.9],
        speed: 4,
      },
      svgo: {
        plugins: [
          {
            name: 'removeViewBox',
            active: false,
          },
          {
            name: 'removeEmptyAttrs',
            active: false,
          },
        ],
      },
    }),

    // Download and bundle web fonts
    webfontDownload(),

    // Compress assets with gzip
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 10240, // Only compress files > 10KB
      deleteOriginFile: false,
    }),

    // Compress assets with brotli
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 10240,
      deleteOriginFile: false,
    }),

    // Bundle analyzer (only in analyze mode)
    mode === 'analyze' &&
      visualizer({
        open: true,
        filename: 'dist/stats.html',
        gzipSize: true,
        brotliSize: true,
      }),
  ].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // Route all `import { toast } from 'sonner'` to our branded wrapper
      "sonner": path.resolve(__dirname, "./src/lib/toast"),
    },
  },

  // Build optimizations
  build: {
    target: 'es2020', // ES2020 required for BigInt support (Web3 libraries)
    minify: 'esbuild',
    cssMinify: true,

    // Enable code splitting
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks for better caching
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': [
            '@radix-ui/react-avatar',
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-popover',
            '@radix-ui/react-select',
            '@radix-ui/react-tooltip',
          ],
          'web3-vendor': ['wagmi', 'viem', '@rainbow-me/rainbowkit'],
          'animation-vendor': ['framer-motion', 'gsap'],
          'query-vendor': ['@tanstack/react-query', 'axios'],
        },
        // Optimize chunk file names
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },

    // Chunk size warnings
    chunkSizeWarningLimit: 1000,

    // Source maps for production debugging (disable for smaller build)
    sourcemap: false,
  },

  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@tanstack/react-query',
      'axios',
      'framer-motion',
      'lucide-react',
    ],
  },
}));
