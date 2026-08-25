import { motion } from 'motion/react'
import { useRef, type ReactNode } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  variant?: 'solid' | 'outline'
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
}

export function MagneticButton({
  children,
  variant = 'solid',
  className = '',
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.setProperty('--mx', `${x * 0.3}px`)
    el.style.setProperty('--my', `${y * 0.3}px`)
  }

  function handleMouseLeave() {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--mx', '0px')
    el.style.setProperty('--my', '0px')
  }

  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-medium tracking-[0.08em] uppercase transition-[transform,background-color,color] duration-500 ease-out cursor-pointer'

  const styles =
    variant === 'solid'
      ? 'bg-gold-500 text-ink-950 hover:bg-gold-400'
      : 'border border-gold-500/50 text-current hover:border-gold-400 hover:text-gold-400'

  return (
    <motion.button
      ref={ref}
      data-cursor="hover"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: 'translate3d(var(--mx, 0px), var(--my, 0px), 0)',
      }}
      className={`${base} ${styles} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  )
}
