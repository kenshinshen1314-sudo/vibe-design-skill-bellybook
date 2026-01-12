import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/motion'
import { useState } from 'react'

const FinalCTA = () => {
  const [isPrimaryHovered, setIsPrimaryHovered] = useState(false)
  const [isSecondaryHovered, setIsSecondaryHovered] = useState(false)

  return (
    <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden">
      {/* 3-stage gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 50%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to_right, color-mix(in srgb, var(--primary-foreground) 4%, transparent) 1px, transparent 1px), linear-gradient(to_bottom, color-mix(in srgb, var(--primary-foreground) 4%, transparent) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full opacity-10" style={{
        background: 'radial-gradient(circle, var(--background) 0%, transparent 70%)',
      }} />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full opacity-10" style={{
        background: 'radial-gradient(circle, var(--background) 0%, transparent 70%)',
      }} />

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="relative mx-auto max-w-4xl px-6 text-center"
        style={{ color: 'var(--primary-foreground)' }}
      >
        <motion.h2
          variants={fadeInUp}
          className="text-4xl md:text-6xl font-bold tracking-tight"
        >
          准备好开启您的美食之旅了吗？
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          className="mt-6 text-xl max-w-2xl mx-auto opacity-80"
        >
          加入数千名美食爱好者，记录您的烹饪冒险，发现世界各地的美味佳肴。
        </motion.p>
        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* Primary CTA Button - Neumorphic light style */}
          <motion.button
            className="px-10 py-6 text-base rounded-2xl font-medium"
            style={{
              background: 'var(--background)',
              color: 'var(--foreground)',
              boxShadow: isPrimaryHovered
                ? '0 6px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(0,0,0,0.08)'
                : '0 4px 12px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.05)',
            }}
            onHoverStart={() => setIsPrimaryHovered(true)}
            onHoverEnd={() => setIsPrimaryHovered(false)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            开始免费试用
          </motion.button>

          {/* Secondary CTA Button - Outline style with neumorphic shadow */}
          <motion.button
            className="px-10 py-6 text-base rounded-2xl font-medium border"
            style={{
              background: 'transparent',
              color: 'var(--primary-foreground)',
              boxShadow: isSecondaryHovered
                ? '0 4px 12px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.15)'
                : '0 2px 8px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.1)',
              opacity: isSecondaryHovered ? 0.6 : 0.4,
            }}
            onHoverStart={() => setIsSecondaryHovered(true)}
            onHoverEnd={() => setIsSecondaryHovered(false)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            观看演示
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default FinalCTA
