import { motion } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'

const Footer = () => {
  const linkSections = [
    { title: '产品', links: ['功能', '定价', '更新日志'] },
    { title: '公司', links: ['关于我们', '联系我们', '隐私政策'] },
    { title: '社区', links: ['Discord', 'Twitter', 'GitHub'] },
  ]

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="md:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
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
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              全球美食家的美食护照。搅拌您的美食回忆，解锁全球菜系。
            </p>
          </motion.div>

          {/* Links */}
          {linkSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, type: "spring", stiffness: 300, damping: 30 }}
            >
              <h3 className="font-semibold mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 30 }}
          className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground"
        >
          <p>&copy; 2025 Stomachbook. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
