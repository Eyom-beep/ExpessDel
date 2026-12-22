const VARIANTS = {
  accent: { base: 'bg-signal text-offwhite', fill: 'bg-ink', hoverText: '' },
  dark: { base: 'bg-ink text-offwhite', fill: 'bg-signal', hoverText: '' },
  light: { base: 'bg-offwhite text-ink', fill: 'bg-signal', hoverText: 'group-hover:text-offwhite' },
}

const SIZES = {
  sm: 'px-5 py-2.5 text-xs md:text-sm',
  lg: 'px-7 py-4 text-sm md:text-base',
}

export default function MagneticButton({
  href,
  children,
  variant = 'accent',
  size = 'lg',
  className = '',
  ...rest
}) {
  const v = VARIANTS[variant]
  return (
    <a
      href={href}
      className={`btn-magnetic group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold tracking-tight ${v.base} ${SIZES[size]} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[101%] rounded-full ${v.fill} transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-y-0`}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-500 ${v.hoverText}`}
      >
        {children}
      </span>
    </a>
  )
}
