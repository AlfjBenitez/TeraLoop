export default defineEventHandler(async (event) => {
  const body = await readBody<{ amount?: unknown }>(event)
  const raw = String(body?.amount ?? '').trim()
  if (!/^\d+(\.\d{1,2})?$/.test(raw)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid amount with up to 2 decimal places' })
  }

  const cents = Math.round(Number(raw) * 100)
  if (cents < 30 || cents > 99_999_999) {
    throw createError({ statusCode: 400, statusMessage: 'Enter an amount from 0.30 to 999999.99 GBP' })
  }

  const secret = process.env.STRIPE_SECRET_KEY?.trim()
  if (!secret) {
    throw createError({ statusCode: 500, statusMessage: 'Stripe is not configured' })
  }

  const origin = getRequestURL(event).origin
  const params = new URLSearchParams()
  params.set('mode', 'payment')
  params.set('success_url', `${origin}/payment-return?session_id={CHECKOUT_SESSION_ID}`)
  params.set('cancel_url', `${origin}/payment`)
  params.append('payment_method_types[]', 'card')
  params.append('payment_method_types[]', 'bacs_debit')
  params.set('line_items[0][quantity]', '1')
  params.set('line_items[0][price_data][currency]', 'gbp')
  params.set('line_items[0][price_data][unit_amount]', String(cents))
  params.set('line_items[0][price_data][product_data][name]', 'TerraLoop service payment')

  // Stripe only replaces this placeholder when the braces are not URL-encoded.
  const payload = params.toString().replace(
    'session_id%3D%7BCHECKOUT_SESSION_ID%7D',
    'session_id={CHECKOUT_SESSION_ID}',
  )

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secret}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      // This account uses Dashboard-managed payment methods on the latest API.
      // Pinning this version keeps card and Bacs selectable on the Checkout Session.
      'Stripe-Version': '2024-06-20',
    },
    body: payload,
  })

  const data = await response.json() as { url?: string, error?: { message?: string } }
  if (!response.ok || !data.url?.startsWith('https://checkout.stripe.com/')) {
    const detail = data.error?.message?.replace(/sk_(test|live)_[A-Za-z0-9]+/g, 'sk_…')
    throw createError({
      statusCode: 502,
      statusMessage: detail ? `Stripe could not start checkout: ${detail}` : 'Stripe could not start checkout',
    })
  }

  return { url: data.url }
})
