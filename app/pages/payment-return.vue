<script setup lang="ts">
const route = useRoute()
const sessionId = typeof route.query.session_id === 'string' ? route.query.session_id : ''

const { data } = sessionId
  ? await useFetch<{ confirmed: boolean, amount: string, method: string | null, settling: boolean }>('/api/checkout', {
      query: { session_id: sessionId },
    })
  : { data: ref(null) }

const confirmed = computed(() => data.value?.confirmed === true)
const amount = computed(() => data.value?.amount || '')
const settling = computed(() => data.value?.settling === true)

useSeoMeta({
  title: () => confirmed.value ? 'Payment successful — TerraLoop' : 'Back from Stripe — TerraLoop',
  description: 'The confirmed result of a TerraLoop Stripe payment, including the amount.',
})
</script>

<template>
<main id="main">
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow light">After checkout</span>
      <h1 v-if="confirmed">Payment<br><em>successful.</em></h1>
      <h1 v-else>Welcome back<br><em>to TerraLoop.</em></h1>
      <p v-if="confirmed && settling">Your Bacs Direct Debit for {{ amount }} has been submitted. It usually clears within three working days.</p>
      <p v-else-if="confirmed">{{ amount }} was paid successfully.</p>
      <p v-else>You've returned from checkout. This page only confirms a payment after Stripe says it is complete.</p>
    </div>
  </section>
  <div class="container" style="max-width:950px;padding:95px 0 120px">
    <span class="eyebrow dark">{{ confirmed ? 'Confirmed with Stripe' : 'What happens now' }}</span>
    <h2 v-if="confirmed" class="serif" style="font-size:clamp(44px,5vw,72px);line-height:1.15;margin:23px 0">{{ amount }}</h2>
    <h2 v-else class="serif" style="font-size:clamp(44px,5vw,72px);line-height:1.15;margin:23px 0">We could not confirm a payment yet.</h2>
    <p class="muted" style="font-size:14px;line-height:1.95;max-width:710px">
      <template v-if="confirmed && settling">Keep your Stripe receipt. Do not start a second payment while this debit is still clearing.</template>
      <template v-else-if="confirmed">Stripe has recorded this pound amount. Keep the receipt Stripe sends you.</template>
      <template v-else>If you finished checkout, wait a moment and refresh this page. If you did not finish, you can return to the payment page and try again.</template>
    </p>
    <div style="display:flex;gap:13px;flex-wrap:wrap;margin-top:35px">
      <NuxtLink class="button button-dark" to="/">Return home <span class="arr" aria-hidden="true">↗</span></NuxtLink>
      <NuxtLink v-if="!confirmed" class="button button-outline-dark" to="/payment">Back to payment <span class="arr" aria-hidden="true">↗</span></NuxtLink>
      <NuxtLink v-else class="button button-outline-dark" to="/payment-policy">Payment policy <span class="arr" aria-hidden="true">↗</span></NuxtLink>
    </div>
  </div>
</main>
</template>
