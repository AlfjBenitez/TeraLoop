<script setup lang="ts">
const route = useRoute()
const open = ref(false)

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Our services' },
  { to: '/about', label: 'Our thinking' },
  { to: '/payment', label: 'Payments' },
  { to: '/contact', label: 'Contact' },
]

function close() {
  open.value = false
}

function toggle() {
  open.value = !open.value
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

function onResize() {
  if (window.innerWidth > 800) close()
}

watch(() => route.fullPath, close)

watch(open, (value) => {
  document.body.classList.toggle('menu-open', value)
})

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  document.body.classList.remove('menu-open')
})
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink class="brand" to="/" aria-label="TerraLoop home">
        <img class="brand-mark" src="/terraloop-mark.svg" alt="">
        <span class="brand-word">terra<span>loop</span></span>
      </NuxtLink>
      <nav class="desktop-nav" aria-label="Main navigation">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :aria-current="route.path === link.to ? 'page' : undefined"
        >{{ link.label }}</NuxtLink>
      </nav>
      <NuxtLink class="button button-dark header-action" to="/contact">Start a conversation <span class="arr" aria-hidden="true">↗</span></NuxtLink>
      <button
        class="mobile-toggle"
        type="button"
        aria-label="Toggle navigation"
        :aria-expanded="open ? 'true' : 'false'"
        aria-controls="mobile-nav"
        @click="toggle"
      ><span></span></button>
    </div>
    <nav
      id="mobile-nav"
      class="mobile-nav"
      :class="{ 'is-open': open }"
      aria-label="Mobile navigation"
    >
      <NuxtLink v-for="link in links" :key="'mobile-' + link.to" :to="link.to" @click="close">{{ link.label }}</NuxtLink>
      <NuxtLink to="/contact" @click="close">Start a conversation ↗</NuxtLink>
    </nav>
  </header>
</template>
