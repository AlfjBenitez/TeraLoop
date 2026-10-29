<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-main">
        <div class="footer-brand">
          <NuxtLink class="brand" to="/" aria-label="TerraLoop home">
            <img class="brand-mark" src="/terraloop-mark.svg" alt="">
            <span class="brand-word">terra<span>loop</span></span>
          </NuxtLink>
          <p>Doing right by the world should be how we move forward.</p>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/services">Services</NuxtLink>
          <NuxtLink to="/about">Our thinking</NuxtLink>
          <NuxtLink to="/contact">Contact</NuxtLink>
        </div>
        <div class="footer-col">
          <h4>Focus areas</h4>
          <NuxtLink to="/services#circular">Circularity</NuxtLink>
          <NuxtLink to="/services#operations">Operations</NuxtLink>
          <NuxtLink to="/services#ecology">Ecology</NuxtLink>
          <NuxtLink to="/services#advisory">Advisory</NuxtLink>
        </div>
        <div class="footer-col">
          <h4>Start something</h4>
          <p>Better environmental outcomes begin with a conversation.</p>
          <NuxtLink to="/contact">Create a project brief ↗</NuxtLink>
          <h4 class="footer-secondary-heading">Payments &amp; policies</h4>
          <NuxtLink to="/payment">Make a payment</NuxtLink>
          <NuxtLink to="/payment-policy">Payment &amp; refunds</NuxtLink>
          <NuxtLink to="/terms">Terms of service</NuxtLink>
          <NuxtLink to="/privacy">Privacy notice</NuxtLink>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span>{{ year }}</span> TerraLoop. Consider the future.</span>
        <span>Made with the planet in mind.</span>
        <a href="#main">Back to top ↑</a>
      </div>
    </div>
  </footer>
</template>
