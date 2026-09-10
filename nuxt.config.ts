// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  runtimeConfig: {
    tmdbApiReadAccessToken: process.env.TMDB_API_READ_ACCESS_TOKEN ?? ''
  },

  css: [
    'swiper/css',
    'swiper/css/scrollbar',
    './app/assets/css/main.css'
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
    optimizeDeps: {
      include: [
        'swiper/vue',
        '@vue/devtools-core',
        '@vue/devtools-kit',
      ]
    }
  },

  modules: ['@nuxt/image', '@nuxt/icon', '@nuxtjs/i18n', '@pinia/nuxt'],

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',

    locales: [
      {
        code: 'en',
        name: 'English',
        file: 'en.json',
      },
      {
        code: 'uk',
        name: 'Ukrainian',
        file: 'uk.json',
      },
    ],
  }
})