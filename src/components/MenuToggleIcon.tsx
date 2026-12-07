type MenuToggleIconProps = {
  isOpen: boolean
}

const line =
  'absolute left-0 h-0.5 w-5 rounded-full bg-current transition-[transform,opacity] duration-300 ease-out-soft'

/** Three lines that morph into an X when the menu is open. Decorative only. */
function MenuToggleIcon({ isOpen }: MenuToggleIconProps) {
  return (
    <span aria-hidden="true" className="relative block h-3.5 w-5">
      <span className={`${line} top-0 ${isOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
      <span className={`${line} top-1.5 ${isOpen ? 'scale-x-0 opacity-0' : ''}`} />
      <span className={`${line} top-3 ${isOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
    </span>
  )
}

export default MenuToggleIcon
