// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-12',
  hooks: {
    // Nuxt still passes css.devSourcemap, which Vite 8 deprecates in favour of dev.sourcemap.css
    'vite:extendConfig'(config) {
      const css = config.css as { devSourcemap?: boolean } | undefined
      if (css && 'devSourcemap' in css) {
        const enabled = css.devSourcemap
        delete css.devSourcemap
        const dev = ((config as any).dev ??= {})
        dev.sourcemap = typeof dev.sourcemap === 'object' ? { ...dev.sourcemap, css: enabled } : { css: enabled }
      }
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
    // nuxt-phosphor-icons 2.x registers its auto-import from icons.ts, but only ships icons.js.
    // Must stay after 'nuxt-phosphor-icons' so this hook runs after the module's own one.
    (_options, nuxt) => {
      nuxt.hook('imports:sources', (presets) => {
        for (const preset of presets) {
          if (typeof preset.from === 'string' && preset.from.endsWith('nuxt-phosphor-icons/dist/runtime/utils/icons.ts')) {
            preset.from = preset.from.replace(/\.ts$/, '.js')
          }
        }
      })
    },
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

  nitro: {
    prerender: {
      routes: ['/sitemap.xml'],
    },
  },
})
