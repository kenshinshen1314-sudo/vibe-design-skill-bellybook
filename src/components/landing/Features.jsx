import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/motion'
import { Card } from '@/components/ui/card'
import { Camera, Brain, Globe, Trophy, Sparkles, Target } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Camera,
      title: '拍照识别',
      description: '拍一张照片，AI 自动识别菜品、食材和份量',
      gradient: 'from-primary to-primary/60',
    },
    {
      icon: Brain,
      title: 'AI 营养分析',
      description: '自动分析营养成分，让每一口都有意义',
      gradient: 'from-accent to-accent/60',
    },
    {
      icon: Globe,
      title: '全球菜系',
      description: '解锁来自世界各地的美食，收集菜系印章',
      gradient: 'from-secondary to-secondary/60',
    },
    {
      icon: Trophy,
      title: '成就系统',
      description: '从美食新手到探险家再到美食家，逐级晋升',
      gradient: 'from-primary/80 to-accent/80',
    },
    {
      icon: Sparkles,
      title: '能量球动画',
      description: '精美的能量球动画让每次扫描都成为愉悦体验',
      gradient: 'from-accent/80 to-secondary/80',
    },
    {
      icon: Target,
      title: '营养目标',
      description: '根据您的饮食目标提供个性化洞察与建议',
      gradient: 'from-secondary/80 to-primary/80',
    },
  ]

  return (
    <section id="features" className="py-20 md:py-28">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="mx-auto max-w-6xl px-6"
      >
        {/* Section header */}
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            让每一口都有意义
          </h2>
          <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
            强大的功能，专为美食爱好者设计
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              custom={index}
            >
              <Card className="h-full p-6 group">
                {/* Gradient icon background */}
                <motion.div
                  className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}
                  style={{
                    boxShadow: '0 4px 12px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                  }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <feature.icon className="h-7 w-7" style={{ color: 'var(--primary-foreground)' }} />
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Features
