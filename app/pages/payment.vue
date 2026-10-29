<script setup lang="ts">
useSeoMeta({
  title: "Make a Payment — TerraLoop",
  description: "Pay a TerraLoop service by entering the amount. Card details are collected on Stripe Checkout, not on this website.",
})

const amount = ref('')
const acknowledged = ref(false)
const pending = ref(false)
const status = ref('')

const cents = computed(() => {
  const raw = String(amount.value).trim()
  if (!/^\d+(\.\d{1,2})?$/.test(raw)) return null
  const value = Math.round(Number(raw) * 100)
  if (value < 30 || value > 99_999_999) return null
  return value
})

const canPay = computed(() => cents.value !== null && acknowledged.value && !pending.value)

async function pay() {
  const raw = String(amount.value ?? '').trim()
  if (!canPay.value) return
  pending.value = true
  status.value = ''
  try {
    const result = await $fetch<{ url: string }>('/api/checkout', {
      method: 'POST',
      body: { amount: raw },
    })
    window.location.assign(result.url)
  } catch (error: unknown) {
    const record = error && typeof error === 'object'
      ? error as { data?: { statusMessage?: string, message?: string }, statusMessage?: string }
      : {}
    status.value = record.data?.statusMessage || record.data?.message || record.statusMessage || 'Stripe could not start checkout. Check the amount and try again.'
    pending.value = false
  }
}
</script>

<template>
<main id="main">
  <section class="page-hero"><div class="container page-hero-inner"><div class="bread"><NuxtLink to="/">Home</NuxtLink><span>/</span><span>Payments</span></div><span class="eyebrow light">Simple. Clear. Secure.</span><h1>A more thoughtful<br>way to <em>pay.</em></h1><p>A straightforward payment handoff for agreed TerraLoop services. Your payment details are entered on Stripe's hosted checkout—not on this website.</p></div></section>
  <section class="payment-page"><div class="container payment-layout">
    <div class="payment-intro" data-reveal><span class="eyebrow dark">Before you begin</span><h2>Know what you're paying for. <em class="italic">Then proceed with confidence.</em></h2><p>Payments should follow a clear written quotation or service agreement. Before leaving TerraLoop, confirm the scope, currency, amount, and payment terms with the person handling your project.</p>
      <div class="payment-steps"><div class="payment-step"><span>01</span><div><strong>Agree the service</strong><p>Have a written quote or invoice identifying the specific work and the agreed amount.</p></div></div><div class="payment-step"><span>02</span><div><strong>Review the policies</strong><p>Read the <NuxtLink to="/payment-policy" style="text-decoration:underline;text-underline-offset:3px">payment and refund terms</NuxtLink> and any conditions in your individual agreement.</p></div></div><div class="payment-step"><span>03</span><div><strong>Check the Stripe page</strong><p>Confirm the merchant, service description, currency and final amount on Stripe before completing payment.</p></div></div></div>
      <div class="policy-note"><strong>Important:</strong> After Stripe sends you back, this site checks the payment with Stripe and shows the confirmed amount. A Bacs Direct Debit can take a few working days to clear. Do not pay a second time just because a redirect fails.</div>
    </div>
    <aside class="checkout-panel" aria-labelledby="checkout-heading" data-reveal><div class="secure-label">◉ &nbsp; Hosted by Stripe</div><h3 id="checkout-heading">Complete your<br><em class="italic">service payment.</em></h3><p>Enter the amount in pounds. On Stripe you can pay by card or Bacs Direct Debit. Card details and bank details stay on Stripe.</p><div class="checkout-state" :data-ready="cents !== null ? 'true' : 'false'">{{ cents !== null ? 'Amount ready' : 'Enter the amount to pay' }}</div>
      <div class="field" style="margin-top:18px"><label for="amount">Amount in GBP *</label><input id="amount" v-model="amount" type="number" inputmode="decimal" min="0.30" max="999999.99" step="0.01" placeholder="0.00" required></div>
      <dl class="checkout-summary"><dt>Purpose</dt><dd>Payment for an agreed TerraLoop quotation or service</dd><dt>Amount</dt><dd>Whatever you enter above, in pounds.</dd><dt>Ways to pay</dt><dd>Card or Bacs Direct Debit</dd></dl>
      <label class="payment-accept"><input v-model="acknowledged" type="checkbox"><span>I have reviewed the <NuxtLink to="/payment-policy" target="_blank" rel="noopener">payment and refund policy</NuxtLink> and the amount I entered is the amount I intend to pay.</span></label>
      <button type="button" class="button button-dark" :disabled="!canPay" @click="pay">{{ pending ? 'Opening Stripe…' : 'Continue to Stripe' }} <span class="arr" aria-hidden="true">↗</span></button><div class="payment-status" :class="{ 'is-shown': status }" role="status" aria-live="polite">{{ status }}</div>
      <p style="font-size:10px;line-height:1.8;color:#738274;margin:26px 0 0">We never ask you to send card details by email or through the project brief form.</p>
    </aside>
  </div></section>
  <section class="cta-section"><div class="container cta-inner"><div><span class="eyebrow">Questions before paying?</span><h2>Clarity first.<br><em class="italic">Always.</em></h2></div><div><p>If the Stripe amount, currency, or service description differs from what you agreed, stop and confirm the correct details before proceeding.</p><NuxtLink class="button button-dark" to="/contact">Prepare an enquiry <span class="arr" aria-hidden="true">↗</span></NuxtLink></div></div></section>
</main>
</template>
