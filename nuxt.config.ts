const site = 'https://axiom-robotics-lab.wryrhino16384.chatgpt.site'
const description = 'Explore AXIOM, an independent artificial intelligence research concept focused on machine perception, reasoning, adaptive systems and human-centered AI design.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/scss/main.scss'],
  components: [
    { path: '~/components', pathPrefix: false }
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'AXIOM — Artificial Intelligence Research & Design Concept',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#101211' },
        { name: 'description', content: description },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'AXIOM' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:title', content: 'AXIOM — Artificial Intelligence Research & Design Concept' },
        { property: 'og:description', content: description },
        { property: 'og:url', content: `${site}/` },
        { property: 'og:image', content: `${site}/social-preview.jpg` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Monumental graphite AXIOM sculpture in architectural light' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'AXIOM — Artificial Intelligence Research & Design Concept' },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: `${site}/social-preview.jpg` },
        { name: 'twitter:image:alt', content: 'Monumental graphite AXIOM sculpture in architectural light' }
      ],
      link: [
        { rel: 'canonical', href: `${site}/` },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preload', as: 'image', href: '/hero.png' }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': `${site}/#website`,
                url: `${site}/`,
                name: 'AXIOM',
                description,
                inLanguage: 'en'
              },
              {
                '@type': 'WebPage',
                '@id': `${site}/#webpage`,
                url: `${site}/`,
                name: 'AXIOM — Artificial Intelligence Research & Design Concept',
                description,
                isPartOf: { '@id': `${site}/#website` },
                primaryImageOfPage: { '@type': 'ImageObject', url: `${site}/hero.png` },
                inLanguage: 'en',
                about: [
                  { '@type': 'Thing', name: 'Artificial intelligence' },
                  { '@type': 'Thing', name: 'Machine perception' },
                  { '@type': 'Thing', name: 'AI reasoning' },
                  { '@type': 'Thing', name: 'Adaptive systems' }
                ]
              }
            ]
          })
        },
        {
          innerHTML: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!location.hash&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){document.documentElement.classList.add('is-loading');window.axiomLoadTimeout=setTimeout(()=>{document.documentElement.classList.remove('is-loading','is-revealing');document.querySelectorAll('[data-preloader-lock]').forEach(el=>{el.inert=false;el.removeAttribute('data-preloader-lock')});window.smoothScroll?.start()},10500)}",
          tagPosition: 'head'
        }
      ],
      style: [
        {
          innerHTML: 'html.is-loading,html.is-loading body,html.is-revealing,html.is-revealing body{overflow:hidden!important}#axiom-preloader{display:none}html.is-loading #axiom-preloader,html.is-revealing #axiom-preloader{display:flex;position:fixed;inset:0;background:#101211;z-index:150;color:#f1f2ed}'
        }
      ]
    }
  }
})
