import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Camera, Sparkles, BarChart3, Stamp, Award, PieChart } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      icon: Camera,
      title: '智能识别',
      description: '拍一张照片，见证魔法时刻。先进 AI 瞬间识别菜品、食材和份量，准确度令人惊叹。精美的能量球动画让每次扫描都成为愉悦体验，实时进度追踪让您全程掌握分析状态，轻松记录每一餐。',
      tags: ['AI 识别', '能量球动画', '智能进度'],
      gradient: 'from-primary to-primary/60',
    },
    {
      icon: Stamp,
      title: '美食护照',
      description: '把每一餐变成环球冒险。像美食旅行家一样收集来自世界各地的菜系印章，每发现一道新菜都会丰富您的护照收藏。从美食新手到探险家再到美食家，逐级晋升解锁专属成就，看着您的互动美食地图在各大洲不断扩展。',
      tags: ['护照系统', '等级成就', '菜系印章'],
      gradient: 'from-accent to-accent/60',
    },
    {
      icon: PieChart,
      title: 'AI 营养',
      description: '以前所未有的方式了解您的营养状况。精美可视化图表呈现全面的宏量营养素分析，让数据既美观又实用。轻松追踪蛋白质、碳水化合物、脂肪和卡路里，同时 AI 根据您的饮食目标和用餐习惯提供个性化洞察与建议。',
      tags: ['宏量追踪', '可视化图表', 'AI 洞察'],
      gradient: 'from-secondary to-secondary/60',
    },
  ]

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-muted/30">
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
            工作原理
          </h2>
          <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
            三步开启您的美食之旅
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              custom={index}
            >
              <Card className="p-8 md:p-10 overflow-hidden">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Icon with gradient background */}
                  <div className="flex-shrink-0">
                    <div
                      className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center`}
                      style={{
                        boxShadow: '0 8px 24px color-mix(in srgb, var(--primary) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                      }}
                    >
                      <step.icon className="h-10 w-10" style={{ color: 'var(--primary-foreground)' }} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-bold">
                        {step.title}
                      </h3>
                      <div
                        className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{
                          background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
                          boxShadow: '0 2px 8px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                          color: 'var(--primary-foreground)',
                        }}
                      >
                        {index + 1}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {step.tags.map((tag, tagIndex) => (
                        <Badge
                          key={tagIndex}
                          variant="secondary"
                          size="lg"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default HowItWorks
