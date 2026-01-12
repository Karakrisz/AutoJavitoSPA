// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-12',
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || '',
    },
  },
  devtools: { enabled: true },
  css: ['~/assets/scss/main.scss', '~/assets/scss/fonts.scss'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  ssr: true,
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
    {
      path: '~/components/ui',
      prefix: '',
      global: true,
    },
  ],
  modules: [
    '@nuxt/image',
    '@nuxtjs/sitemap',
    'nuxt-phosphor-icons',
    [
      '@nuxtjs/google-fonts',
      {
        families: {
          Montserrat: true,
          Teko: true,
          'Big Shoulders Display': '200..900',
        },
      },
    ],
    '@nuxtjs/robots',
  ],
  app: {
    head: {
      title: 'Autojavito - Autójavítás Budapesten és környékén',
      htmlAttrs: {
        lang: 'hu',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          hid: 'description',
          name: 'description',
          content:
            'Autójavítás Budapesten és környékén. Professzionális szerviz modern eszközökkel és tapasztalt szerelőkkel.',
        },
        { name: 'format-detection', content: 'telephone=no' },
        { hid: 'robots', name: 'robots', content: 'index, follow' },
        {
          'http-equiv': 'Content-Security-Policy',
          content: `
            default-src 'self' https: data:;
            img-src 'self' https: http: data:;
            font-src 'self' https: data:;
            style-src 'self' https: 'unsafe-inline';
            script-src 'self' https: 'unsafe-inline' 'unsafe-eval';
          `,
        },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://www.autojavito.net' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap',
        },
      ],
    },
  },

  site: {
    url: 'https://www.autojavito.net',
    trailingSlash: true,
  },

  sitemap: {
    sources: ['/api/sitemap'],
    // defaults: { priority: 0.7 },
  },

  nitro: {
    prerender: {
      routes: ['/sitemap.xml'],
    },
  },
})
