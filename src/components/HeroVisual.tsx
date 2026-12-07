import mascots from '../assets/mascots.png'

type ActivityCardProps = {
  title: string
  detail: string
  showDot?: boolean
  className: string
  floatDelay: string
}

/** Small floating "notification" card shown around the mascots. */
function ActivityCard({ title, detail, showDot = false, className, floatDelay }: ActivityCardProps) {
  return (
    <div
      style={{ animationDelay: floatDelay }}
      className={`absolute hidden rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-lg shadow-navy/8 sm:block lg:px-4 lg:py-3 motion-safe:animate-float ${className}`}
    >
      <p className="flex items-center gap-1.5 text-xs font-semibold text-navy lg:text-sm">
        {showDot && <span className="size-2 rounded-full bg-accent" aria-hidden="true" />}
        {title}
      </p>
      <p className="mt-0.5 text-[11px] whitespace-nowrap text-muted lg:text-[13px]">{detail}</p>
    </div>
  )
}

/**
 * Mascots on a lavender circle. Everything is positioned in percentages of the
 * circle, so the whole group scales by changing a single width per breakpoint.
 */
function HeroVisual() {
  return (
    <div
      style={{ animationDelay: '200ms' }}
      className="relative mx-auto mt-8 aspect-square w-[270px] motion-safe:animate-fade-in sm:mt-6 sm:w-[340px] lg:mt-0 lg:mr-8 lg:w-[418px]"
    >
      <div className="absolute inset-0 rounded-full bg-lavender" aria-hidden="true" />

      <img
        src={mascots}
        alt="Biashara Softwares mascots: an orange fox and a small purple fox wearing Biashara Softwares t-shirts"
        width={534}
        height={1014}
        className="absolute bottom-0 left-[22.5%] w-[55%] motion-safe:animate-float"
      />

      {/* Example activity only: hidden from screen readers so it is not mistaken for real data. */}
      <div aria-hidden="true">
        <ActivityCard
          title="Site launched"
          detail="Kawa House · 2 min ago"
          showDot
          floatDelay="-1.5s"
          className="top-[8%] -left-[24%] lg:-left-[7%]"
        />
        <ActivityCard
          title="New order via M-PESA"
          detail="KES 2,450 · Duka Fresh"
          floatDelay="-4.5s"
          className="top-[66%] -right-[28%] lg:top-[72%] lg:-right-[7%]"
        />
      </div>
    </div>
  )
}

export default HeroVisual
