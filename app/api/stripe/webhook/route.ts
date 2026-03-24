import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-01-27.acacia' })

export async function POST(request: Request) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')!

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook error: ${err.message}` }, { status: 400 })
  }

  const supabase = await createClient()

  const statusMap: Record<string, string> = {
    'customer.subscription.created': 'active',
    'customer.subscription.updated': 'active',
    'customer.subscription.deleted': 'canceled',
    'invoice.payment_failed': 'past_due',
    'invoice.payment_succeeded': 'active',
  }

  try {
    if (event.type.startsWith('customer.subscription')) {
      const sub = event.data.object as Stripe.Subscription
      const tenantId = sub.metadata?.tenant_id
      if (tenantId) {
        await supabase.from('subscriptions').update({
          stripe_subscription_id: sub.id,
          status: statusMap[event.type] || sub.status,
          current_period_start: new Date(sub.current_period_start * 1000).toISOString(),
          current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
          cancel_at: sub.cancel_at ? new Date(sub.cancel_at * 1000).toISOString() : null,
          canceled_at: sub.canceled_at ? new Date(sub.canceled_at * 1000).toISOString() : null,
        }).eq('tenant_id', tenantId)

        await supabase.from('billing_events').insert({
          tenant_id: tenantId,
          stripe_event_id: event.id,
          event_type: event.type,
          status: statusMap[event.type] || sub.status,
          metadata: { subscription_id: sub.id },
        })
      }
    }

    if (event.type === 'invoice.payment_failed' || event.type === 'invoice.payment_succeeded') {
      const invoice = event.data.object as Stripe.Invoice
      const tenantId = (invoice as any).subscription_details?.metadata?.tenant_id
      if (tenantId) {
        await supabase.from('subscriptions').update({
          status: statusMap[event.type],
        }).eq('tenant_id', tenantId)
      }
    }
  } catch (err: any) {
    console.error('Webhook processing error:', err)
  }

  return NextResponse.json({ received: true })
}
