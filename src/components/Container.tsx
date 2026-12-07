import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
}

/** Centres content and applies the page's horizontal padding at each breakpoint. */
function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-20 ${className}`}>
      {children}
    </div>
  )
}

export default Container
