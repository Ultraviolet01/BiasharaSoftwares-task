import { formatKes, type BillingCycle, type PricingPlan } from '../data/pricing'
import CheckItem from './CheckItem'

type PricingCardProps = {
  plan: PricingPlan
  billingCycle: BillingCycle
  className?: string
}

/** Main price, its unit, and the alternative price in the small line underneath. */
function getPriceLines(plan: PricingPlan, billingCycle: BillingCycle) {
  const { price } = plan

  if (price.type === 'quote') {
    return { amount: price.label, unit: null, note: price.note }
  }

  if (billingCycle === 'monthly') {
    return {
      amount: formatKes(price.monthly),
      unit: '/month',
      note: `or ${formatKes(price.oneOff)} one-off`,
    }
  }

  return {
    amount: formatKes(price.oneOff),
    unit: 'one-off',
    note: `or ${formatKes(price.monthly)}/month`,
  }
}

function PricingCard({ plan, billingCycle, className = '' }: PricingCardProps) {
  const isFeatured = Boolean(plan.badge)
  const { amount, unit, note } = getPriceLines(plan, billingCycle)
  const titleId = `plan-${plan.id}-title`

  return (
    <article
      aria-labelledby={titleId}
      className={`relative flex flex-col rounded-card bg-white p-6 sm:p-[30px] ${
        isFeatured
          ? 'border-2 border-brand shadow-[0_24px_60px_-20px_rgba(94,23,235,0.35)]'
          : 'border border-line'
      } ${className}`}
    >
      {plan.badge && (
        <p className="absolute -top-3.5 left-[22px] rounded-full bg-accent px-3 py-1 text-[13px] font-semibold text-white sm:left-[28px]">
          {plan.badge}
        </p>
      )}

      <h3 id={titleId} className="text-xl font-bold">
        {plan.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{plan.description}</p>

      <div className="mt-6">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-[36px] leading-tight font-extrabold tracking-[-0.02em]">
            {amount}
          </span>
          {unit && <span className="text-base font-medium text-muted">{unit}</span>}
        </p>
        <p className="mt-1 text-sm text-muted">{note}</p>
      </div>

      <ul className="mt-6 mb-10 flex flex-col gap-2.5 text-[15px] leading-6">
        {plan.features.map((feature) => (
          <CheckItem key={feature}>{feature}</CheckItem>
        ))}
      </ul>

      <button
        type="button"
        className={`mt-auto w-full rounded-btn border-[1.5px] px-5 py-2.5 text-base font-semibold transition-colors ${
          isFeatured
            ? 'border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark'
            : 'border-navy bg-white text-navy hover:bg-lavender'
        }`}
      >
        {plan.cta}
      </button>
    </article>
  )
}

export default PricingCard
