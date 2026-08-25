import { motion } from 'motion/react'
import type { ElementType, ReactNode } from 'react'

interface RevealTextProps {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  once?: boolean
}

const revealVariants = {
  hidden: { y: '110%' },
  visible: { y: '0%' },
}

export function RevealText({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  once = true,
}: RevealTextProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.4 }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        variants={revealVariants}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <Tag>{children}</Tag>
      </motion.div>
    </motion.div>
  )
}

interface FadeUpProps {
  children: ReactNode
  className?: string
  delay?: number
  once?: boolean
  y?: number
}

export function FadeUp({
  children,
  className = '',
  delay = 0,
  once = true,
  y = 24,
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
