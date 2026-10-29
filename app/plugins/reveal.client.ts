export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  const bind = () => {
    observer?.disconnect()
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return
    }
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    items.forEach((item) => observer?.observe(item))
  }

  nuxtApp.hook('page:finish', () => {
    nextTick(bind)
  })
})
