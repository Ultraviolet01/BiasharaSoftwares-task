import CheckItem from './CheckItem'
import Container from './Container'
import HeroVisual from './HeroVisual'
import { ArrowRightIcon } from './Icons'
import { buttonClasses } from './buttonStyles'

const highlights = ['Mobile-friendly', 'M-PESA ready', 'Local support']

/** Staggered entrance: each block fades up a little after the one before it. */
const delay = (ms: number) => ({ animationDelay: `${ms}ms` })

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="grid items-center gap-12 pt-12 pb-16 sm:pt-12 sm:pb-12 lg:grid-cols-[1fr_auto] lg:gap-8 lg:pt-24 lg:pb-24">
        <div className="text-center lg:text-left">
          <p className="motion-safe:animate-fade-up inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1.5 text-sm font-medium text-accent-dark">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Smart Tech For Business
          </p>

          <h1
            id="hero-title"
            style={delay(80)}
            className="motion-safe:animate-fade-up mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] sm:mx-auto sm:max-w-[700px] sm:text-[44px] lg:mx-0 lg:max-w-none lg:text-[58px] lg:leading-[1.08]"
          >
            Take your business <span className="text-brand">online</span>, the smart way.
          </h1>

          <p
            style={delay(160)}
            className="motion-safe:animate-fade-up mx-auto mt-5 max-w-[540px] text-base leading-relaxed text-muted sm:text-lg lg:mx-0 lg:max-w-[520px]"
          >
            Websites, web apps and mobile apps for Kenyan businesses, built fast, ready for{' '}
            <span className="whitespace-nowrap">M-PESA</span>, and supported by a local team.
          </p>

          <div
            style={delay(240)}
            className="motion-safe:animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-3.5 lg:justify-start"
          >
            <a href="#pricing" className={buttonClasses('primary')}>
              Start your project
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a href="#" className={buttonClasses('outline')}>
              See our work
            </a>
          </div>

          <ul
            style={delay(320)}
            className="motion-safe:animate-fade-up mt-7 flex flex-col items-center gap-3 text-[15px] font-medium sm:flex-row sm:justify-center sm:gap-6 lg:justify-start"
          >
            {highlights.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  )
}

export default Hero
