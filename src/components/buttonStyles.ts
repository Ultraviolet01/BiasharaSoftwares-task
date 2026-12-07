export type ButtonVariant = 'primary' | 'outline'
export type ButtonSize = 'sm' | 'md'

const base =
  'group items-center justify-center gap-2 rounded-btn border-[1.5px] font-semibold ' +
  'transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-soft ' +
  'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]'

const variants: Record<ButtonVariant, string> = {
  primary:
    'border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark ' +
    'hover:shadow-[0_10px_24px_-10px_rgba(94,23,235,0.7)]',
  outline:
    'border-navy bg-white text-navy hover:bg-lavender ' +
    'hover:shadow-[0_10px_24px_-12px_rgba(29,11,69,0.35)]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-base',
  md: 'px-6 py-3 text-base',
}

/**
 * Shared look for every button and button-styled link, so hover, press and
 * focus behave the same everywhere. `layout` sets display (and width/margins),
 * so a caller can use `hidden lg:inline-flex` without two display classes clashing.
 */
export function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize = 'md',
  layout = 'inline-flex',
) {
  return `${base} ${variants[variant]} ${sizes[size]} ${layout}`
}
