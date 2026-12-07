import { useState } from 'react'
import { pricingPlans, type BillingCycle } from '../data/pricing'
import BillingToggle from './BillingToggle'
import Container from './Container'
import PricingCard from './PricingCard'
import Reveal from './Reveal'

function Pricing() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('oneOff')

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-16 bg-lavender py-16 sm:scroll-mt-[76px] sm:py-20 lg:py-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-[640px] text-center">
          <p className="text-sm font-bold tracking-[0.08em] text-brand uppercase">Pricing</p>
          <h2
            id="pricing-title"
            className="mt-3 text-[30px] leading-tight font-extrabold tracking-[-0.025em] sm:text-[36px] lg:text-[40px]"
          >
            Simple pricing for every stage
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            Pick a package that fits your business today. You can always grow into the next one.
          </p>
          <div className="mt-7">
            <BillingToggle value={billingCycle} onChange={setBillingCycle} />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => {
            // On tablet the odd card out spans both columns, as in the design.
            const isLastOdd = index === pricingPlans.length - 1 && pricingPlans.length % 2 === 1
            return (
              <Reveal
                key={plan.id}
                delay={index * 120}
                className={isLastOdd ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <PricingCard plan={plan} billingCycle={billingCycle} />
              </Reveal>
            )
          })}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Prices shown are sample data for this task only.
        </p>
      </Container>
    </section>
  )
}

export default Pricing
