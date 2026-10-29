export default defineNuxtConfig({
  compatibilityDate: '2026-10-29',
  css: ['~/assets/site.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'theme-color', content: '#143b2d' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/terraloop-mark.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      ],
    },
  },
})
