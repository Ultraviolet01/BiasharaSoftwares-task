import { billingOptions, type BillingCycle } from '../data/pricing'

type BillingToggleProps = {
  value: BillingCycle
  onChange: (value: BillingCycle) => void
}

/** Pill-shaped One-off / Monthly switch. Each option is a real button with aria-pressed. */
function BillingToggle({ value, onChange }: BillingToggleProps) {
  return (
    <div
      role="group"
      aria-label="Billing period"
      className="inline-flex rounded-full border border-line bg-white p-1"
    >
      {billingOptions.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`rounded-full px-4 py-1.5 text-[15px] font-semibold transition-colors ${
              isActive ? 'bg-navy text-white' : 'text-muted hover:text-navy'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default BillingToggle
