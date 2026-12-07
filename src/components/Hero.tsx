import CheckItem from './CheckItem'
import Container from './Container'
import HeroVisual from './HeroVisual'
import { ArrowRightIcon } from './Icons'

const highlights = ['Mobile-friendly', 'M-PESA ready', 'Local support']

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="grid items-center gap-12 pt-12 pb-16 sm:pt-12 sm:pb-12 lg:grid-cols-[1fr_auto] lg:gap-8 lg:pt-24 lg:pb-24">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1.5 text-sm font-medium text-accent-dark">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Smart Tech For Business
          </p>

          <h1
            id="hero-title"
            className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] sm:mx-auto sm:max-w-[700px] sm:text-[44px] lg:mx-0 lg:max-w-none lg:text-[58px] lg:leading-[1.08]"
          >
            Take your business <span className="text-brand">online</span>, the smart way.
          </h1>

          <p className="mx-auto mt-5 max-w-[540px] text-base leading-relaxed text-muted sm:text-lg lg:mx-0 lg:max-w-[520px]">
            Websites, web apps and mobile apps for Kenyan businesses, built fast, ready for{' '}
            <span className="whitespace-nowrap">M-PESA</span>, and supported by a local team.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-3.5 lg:justify-start">
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-btn border-[1.5px] border-brand bg-brand px-6 py-3 text-base font-semibold text-white transition-colors hover:border-brand-dark hover:bg-brand-dark"
            >
              Start your project
              <ArrowRightIcon className="size-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-btn border-[1.5px] border-navy bg-white px-6 py-3 text-base font-semibold text-navy transition-colors hover:bg-lavender"
            >
              See our work
            </a>
          </div>

          <ul className="mt-7 flex flex-col items-center gap-3 text-[15px] font-medium sm:flex-row sm:justify-center sm:gap-6 lg:justify-start">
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
