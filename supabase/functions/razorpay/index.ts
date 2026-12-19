// Supabase Edge Function: creates Razorpay orders and verifies checkout payments.
// Deploy:  npx supabase functions deploy razorpay --no-verify-jwt
// Secrets: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET  (+ Shiprocket secrets to auto-create shipments)
import { createClient } from 'npm:@supabase/supabase-js@2'
import { hmacHex, safeEqual } from '../_shared/logic.ts'
import { markPaid } from '../_shared/fulfil.ts'
import { cors, json } from '../_shared/http.ts'

const KEY = Deno.env.get('RAZORPAY_KEY_ID')!
const SECRET = Deno.env.get('RAZORPAY_KEY_SECRET')!
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

// Mirrors src/data/products.js: a size variant's price wins for retail
const unitPrice = (p: any, qty: number, mode = 'retail', variant?: string | null) => {
  const vs = Array.isArray(p.variants) ? p.variants : []
  const v = vs.length ? vs.find((x: any) => x.label === variant) || vs[0] : null
  if (v && (mode !== 'wholesale' || !p.tiers?.length)) return Number(v.price)
  if (mode !== 'wholesale' || !p.tiers?.length) return Number(p.price)
  const t = [...p.tiers].sort((a, b) => b.min - a.min).find((t) => qty >= t.min)
  return Number(t?.price ?? p.tiers[0].price)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  try {
    const body = await req.json()
    const { data: order } = await db.from('orders').select('*').eq('id', body.order_id).single()
    if (!order) return json({ error: 'Order not found' }, 404)

    if (body.action === 'create') {
      if (order.payment_status === 'paid') return json({ error: 'Order already paid' }, 400)
      // Recompute the total server-side so a tampered browser can't change the price
      const ids = order.items.map((i: any) => i.id)
      const { data: products } = await db.from('products').select('*').in('id', ids)
      let subtotal = 0
      const items = []
      for (const i of order.items) {
        const p = products!.find((x: any) => x.id === i.id)
        if (!p || p.active === false) return json({ error: `Product ${i.sku || i.id} is no longer available` }, 400)
        const mode = i.mode === 'wholesale' ? 'wholesale' : 'retail'
        const qty = Math.max(1, Math.floor(Number(i.qty)) || 1, mode === 'wholesale' ? p.tiers?.[0]?.min || 1 : 1)
        const price = unitPrice(p, qty, mode, i.variant)
        subtotal += price * qty
        items.push({ ...i, qty, price })
      }
      let discount = 0
      if (order.coupon) {
        const { data: c } = await db.from('coupons').select('*').eq('code', order.coupon).eq('active', true).maybeSingle()
        if (c && subtotal >= Number(c.min_order)) discount = c.type === 'percent' ? Math.round(subtotal * c.value / 100) : Number(c.value)
      }
      const shipping = subtotal >= 999 ? 0 : 79
      const total = Math.max(1, subtotal - discount + shipping)

      const r = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + btoa(`${KEY}:${SECRET}`) },
        body: JSON.stringify({ amount: Math.round(total * 100), currency: 'INR', receipt: order.order_no, notes: { order_id: order.id, order_no: order.order_no } }),
      })
      const rz = await r.json()
      if (!r.ok) return json({ error: rz.error?.description || 'Razorpay error' }, 400)
      await db.from('orders').update({ razorpay_order_id: rz.id, items, subtotal, discount, shipping, total }).eq('id', order.id)
      return json({ id: rz.id, amount: rz.amount })
    }

    if (body.action === 'verify') {
      const expected = await hmacHex(SECRET, `${order.razorpay_order_id}|${body.razorpay_payment_id}`)
      if (!order.razorpay_order_id || !safeEqual(expected, body.razorpay_signature)) {
        if (order.payment_status !== 'paid') await db.from('orders').update({ payment_status: 'failed' }).eq('id', order.id)
        return json({ error: 'Payment could not be verified' }, 400)
      }
      await markPaid(db, order.id, body.razorpay_payment_id) // no-op if the webhook already did it
      return json({ ok: true, order_no: order.order_no })
    }
    return json({ error: 'Unknown action' }, 400)
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500)
  }
})
