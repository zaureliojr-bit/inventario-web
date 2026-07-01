import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      includeAssets: [
        "favicon.ico",
        "logo192.png",
        "logo512.png"
      ],

      manifest: {
        name: "Inventário Web",
        short_name: "Inventário",
        description: "Sistema de Inventário da Drogaria Mais Barato",

        theme_color: "#0F172A",
        background_color: "#0F172A",

        display: "standalone",

        orientation: "portrait",

        start_url: "/",

        icons: [
          {
            src: "icon-192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "icon-512.png",
            sizes: "512x512",
            type: "image/png"
          },
          {
            src: "icon-512-maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      },

      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,json}"]
      }
    })
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src")
    }
  },

  server: {
    port: 5173,
    open: true
  },

  preview: {
    port: 4173
  },

  build: {
    outDir: "dist",

    sourcemap: false,

    minify: "esbuild",

    chunkSizeWarningLimit: 1000
  }
});
