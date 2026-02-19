// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/image'],
  css: ['~/assets/styles/global.scss'],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/styles/variables.scss" as *;
          `,
        },
      },
    },
  },
  ssr: true,
  runtimeConfig: {
    public: {
      api: process.env.NUXT_API_PRODUCTS,
    },
  },
  nitro: {
    routeRules: {
      '/images/**': { proxy: 'https://test-task-api.tapir.ws/images/**' },
    },
  },
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..900&display=swap',
        },
      ],
    },
  },
});
