import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { UtensilsCrossed } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const Header = () => {
  const location = useLocation()
  const isDesignSystem = location.pathname === '/design-system'

  const landingNavItems = [
    { name: '功能', href: '#features' },
    { name: '如何使用', href: '#how-it-works' },
    { name: '定价', href: '#pricing' },
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="sticky top-0 z-50 w-full border-b border-border/40"
      style={{
        background: 'var(--background)',
        boxShadow: '0 1px 3px color-mix(in srgb, var(--foreground) 5%, transparent)',
      }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
                  boxShadow: '0 4px 12px color-mix(in srgb, var(--primary) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                }}
              >
                <UtensilsCrossed className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Stomachbook</span>
            </motion.div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {!isDesignSystem ? (
              landingNavItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, type: "spring", stiffness: 300, damping: 30 }}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  whileHover={{ scale: 1.05 }}
                >
                  {item.name}
                </motion.a>
              ))
            ) : null}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 30 }}
            >
              <Link
                to="/design-system"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-foreground",
                  isDesignSystem ? "text-foreground font-semibold" : "text-muted-foreground"
                )}
              >
                设计系统
              </Link>
            </motion.div>
          </nav>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 30 }}
          >
            <Button size="sm">开始免费试用</Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
