import * as React from "react"
import { cva } from "class-variance-authority"
import { motion } from 'framer-motion'
import { cn } from "@/lib/utils"

const BADGE_STYLES = {
  default: {
    background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
    boxShadow: '0 2px 6px color-mix(in srgb, var(--primary) 25%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
    hoverBoxShadow: '0 3px 8px color-mix(in srgb, var(--primary) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.25)',
    color: 'var(--primary-foreground)',
  },
  secondary: {
    background: 'linear-gradient(135deg, var(--secondary) 0%, color-mix(in srgb, var(--secondary) 90%, black) 100%)',
    boxShadow: '0 2px 6px color-mix(in srgb, var(--secondary) 20%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
    hoverBoxShadow: '0 3px 8px color-mix(in srgb, var(--secondary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.25)',
    color: 'var(--secondary-foreground)',
  },
  destructive: {
    background: 'linear-gradient(135deg, var(--destructive) 0%, color-mix(in srgb, var(--destructive) 85%, black) 100%)',
    boxShadow: '0 2px 6px color-mix(in srgb, var(--destructive) 25%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
    hoverBoxShadow: '0 3px 8px color-mix(in srgb, var(--destructive) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.25)',
    color: 'var(--destructive-foreground)',
  },
  outline: {
    background: 'transparent',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.1)',
    hoverBoxShadow: '0 2px 6px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.15)',
    color: 'var(--foreground)',
  },
}

const badgeVariants = cva(
  [
    "inline-flex items-center justify-center",
    "whitespace-nowrap text-xs font-semibold",
    "rounded-full",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "",
        secondary: "",
        destructive: "",
        outline: "border border-border",
      },
      size: {
        sm: "px-2 py-0.5",
        default: "px-2.5 py-0.5",
        lg: "px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Badge = React.forwardRef(({ className, variant = 'default', size = 'default', ...props }, ref) => {
  const [isHovered, setIsHovered] = React.useState(false)
  const styleConfig = BADGE_STYLES[variant]

  const combinedStyle = {
    background: styleConfig.background,
    boxShadow: isHovered ? styleConfig.hoverBoxShadow : styleConfig.boxShadow,
    color: styleConfig.color,
  }

  return (
    <motion.div
      ref={ref}
      className={cn(badgeVariants({ variant, size }), className)}
      style={combinedStyle}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      {...props}
    />
  )
})
Badge.displayName = "Badge"

export { Badge, badgeVariants }
