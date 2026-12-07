// Sample prices for this task only (see the design notes).

export type BillingCycle = 'oneOff' | 'monthly'

/** A plan either has fixed prices for each billing cycle, or is quoted per project. */
export type PlanPrice =
  | { type: 'fixed'; oneOff: number; monthly: number }
  | { type: 'quote'; label: string; note: string }

export type PricingPlan = {
  id: string
  name: string
  description: string
  price: PlanPrice
  features: string[]
  cta: string
  /** Featured plan: shows this badge and gets the purple border and filled button. */
  badge?: string
}

export const billingOptions: { value: BillingCycle; label: string }[] = [
  { value: 'oneOff', label: 'One-off' },
  { value: 'monthly', label: 'Monthly' },
]

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For small shops and freelancers getting online.',
    price: { type: 'fixed', oneOff: 25_000, monthly: 2_500 },
    features: [
      'One-page website',
      'Mobile-friendly design',
      'WhatsApp chat button',
      '1 month of support',
    ],
    cta: 'Choose Starter',
  },
  {
    id: 'business',
    name: 'Business',
    description: 'For growing businesses that sell online.',
    price: { type: 'fixed', oneOff: 60_000, monthly: 6_000 },
    features: [
      'Up to 8 pages',
      'Edit content yourself (CMS)',
      'M-PESA payments',
      'Basic SEO setup',
      '3 months of support',
    ],
    cta: 'Choose Business',
    badge: 'Most popular',
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'For web apps, systems and integrations.',
    price: { type: 'quote', label: "Let's talk", note: 'Quoted after a free consultation' },
    features: [
      'Web or mobile app',
      'Integrations (M-PESA, ERP, APIs)',
      'Dedicated project lead',
      'Ongoing support plans',
    ],
    cta: 'Book a call',
  },
]

const kesFormatter = new Intl.NumberFormat('en-KE', { maximumFractionDigits: 0 })

/** 25000 -> "KES 25,000" */
export function formatKes(amount: number): string {
  return `KES ${kesFormatter.format(amount)}`
}
