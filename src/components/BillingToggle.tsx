import { billingOptions, type BillingCycle } from '../data/pricing'

type BillingToggleProps = {
  value: BillingCycle
  onChange: (value: BillingCycle) => void
}

/**
 * Pill-shaped One-off / Monthly switch. Each option is a real button with aria-pressed.
 * A single navy "thumb" sits behind the labels and slides to the active option.
 */
function BillingToggle({ value, onChange }: BillingToggleProps) {
  const activeIndex = billingOptions.findIndex((option) => option.value === value)

  return (
    <div
      role="group"
      aria-label="Billing period"
      className="relative inline-grid grid-cols-2 rounded-full border border-line bg-white p-1"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-navy shadow-md shadow-navy/20 transition-transform duration-300 ease-out-soft"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {billingOptions.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`relative rounded-full px-5 py-1.5 text-[15px] font-semibold transition-colors duration-300 ${
              isActive ? 'text-white' : 'text-muted hover:text-navy'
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
