import type { ReactNode } from 'react'
import { CheckIcon } from './Icons'

type CheckItemProps = {
  children: ReactNode
  className?: string
}

/** A list item with the round lavender tick used in the hero and on the pricing cards. */
function CheckItem({ children, className = '' }: CheckItemProps) {
  return (
    <li className={`flex items-center gap-3 ${className}`}>
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-lavender text-brand">
        <CheckIcon className="size-3" />
      </span>
      <span>{children}</span>
    </li>
  )
}

export default CheckItem
