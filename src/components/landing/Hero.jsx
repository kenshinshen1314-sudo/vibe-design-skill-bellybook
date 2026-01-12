import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp, floatAnimation } from '@/lib/motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const Hero = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 lg:py-32">
      {/* Background gradient decoration */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-20 blur-3xl"
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 70%, black) 100%)',
          }}
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-5xl px-6 text-center"
      >
        {/* Badge */}
        <motion.div variants={fadeInUp} className="mb-6">
          <Badge variant="secondary" size="default">
            全球美食家的美食护照
          </Badge>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={fadeInUp}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
        >
          搅拌您的美食回忆
          <span
            className="block mt-2"
            style={{
              background: 'linear-gradient(to right, var(--primary), color-mix(in srgb, var(--primary) 60%, transparent))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            解锁全球菜系
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeInUp}
          className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          拍照识别菜品，AI 自动分析营养成分。让每一口都有意义。
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeInUp}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg">
            开始免费试用
          </Button>
          <Button size="lg" variant="outline">
            观看演示
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={fadeInUp}
          className="mt-12 flex justify-center items-center gap-4"
        >
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-10 w-10 rounded-full border-2 border-background bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-xs font-medium"
                style={{
                  boxShadow: '0 2px 8px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                }}
              >
                {i}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            已有 <span className="font-semibold text-foreground">10,000+</span> 美食爱好者加入
          </p>
        </motion.div>
      </motion.div>

      {/* Hero image/illustration placeholder */}
      <motion.div
        {...floatAnimation}
        className="mt-16 mx-auto max-w-4xl px-6"
      >
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            boxShadow: '0 20px 60px color-mix(in srgb, var(--primary) 25%, transparent), inset 0 1px 0 rgba(255,255,255,0.15)',
          }}
        >
          <div
            className="aspect-[16/9] w-full bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary) 10%, var(--background)) 0%, var(--background) 50%, color-mix(in srgb, var(--accent) 10%, var(--background)) 100%)',
            }}
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4" style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
                boxShadow: '0 8px 24px color-mix(in srgb, var(--primary) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
              }}>
                <svg className="w-10 h-10 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-lg font-medium text-muted-foreground">拍照识别 · AI 分析 · 营养追踪</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
