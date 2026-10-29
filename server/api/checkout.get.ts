type StripeSession = {
  status?: string
  payment_status?: string
  amount_total?: number
  currency?: string
  payment_intent?: {
    status?: string
    payment_method_types?: string[]
  } | string | null
  error?: { message?: string }
}

export default defineEventHandler(async (event) => {
  const sessionId = String(getQuery(event).session_id ?? '')
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return { confirmed: false, amount: '', method: null, settling: false }
  }

  const secret = process.env.STRIPE_SECRET_KEY?.trim()
  if (!secret) {
    throw createError({ statusCode: 500, statusMessage: 'Stripe is not configured' })
  }

  const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}?expand[]=payment_intent`, {
    headers: { Authorization: `Bearer ${secret}` },
  })
  const session = await response.json() as StripeSession
  if (!response.ok) {
    throw createError({ statusCode: 502, statusMessage: 'Stripe could not confirm this payment' })
  }

  const intent = session.payment_intent && typeof session.payment_intent === 'object'
    ? session.payment_intent
    : null
  const method = intent?.payment_method_types?.[0] ?? null
  const settling = intent?.status === 'processing' || (session.payment_status === 'unpaid' && method === 'bacs_debit')
  const confirmed = session.status === 'complete' && (
    session.payment_status === 'paid' || settling
  )
  const pounds = (session.amount_total ?? 0) / 100
  const amount = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(pounds)

  return { confirmed, amount, method, settling }
})
