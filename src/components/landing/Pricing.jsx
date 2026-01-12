import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, Crown } from 'lucide-react'
import { cn } from '@/lib/utils'

const Pricing = () => {
  const plans = [
    {
      name: '月度订阅',
      price: '$9',
      period: '/月',
      description: '适合尝试使用',
      highlighted: false,
      features: [
        '无限拍照识别',
        'AI 营养分析',
        '基础菜系护照',
        '30天历史记录',
        '邮件支持',
      ],
    },
    {
      name: '年度订阅',
      price: '$99',
      period: '/年',
      description: '最受欢迎',
      highlighted: true,
      badge: '省 17%',
      features: [
        '无限拍照识别',
        'AI 营养分析',
        '完整菜系护照',
        '无限历史记录',
        '成就系统解锁',
        '优先邮件支持',
        '高级数据导出',
      ],
    },
    {
      name: '终身会员',
      price: '$999',
      period: '/终身',
      description: '终极美食家',
      highlighted: false,
      features: [
        '所有月度功能',
        '终身免费更新',
        '专属美食家徽章',
        'Beta 功能抢先体验',
        '1对1 专属客服',
        '线下美食活动邀请',
        '定制分析报告',
      ],
    },
  ]

  const Checkmark = () => (
    <div
      className="h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0"
      style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
        boxShadow: '0 2px 6px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
      }}
    >
      <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
    </div>
  )

  return (
    <section id="pricing" className="py-20 md:py-28">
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
            简单透明的定价
          </h2>
          <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
            选择最适合您的计划
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              custom={index}
            >
              <Card
                className={cn(
                  "p-8 h-full flex flex-col",
                  plan.highlighted && "ring-2 ring-primary scale-105"
                )}
              >
                {/* Badge for highlighted plan */}
                {plan.highlighted && (
                  <div className="mb-4">
                    <div
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
                        color: 'var(--primary-foreground)',
                        boxShadow: '0 2px 8px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                      }}
                    >
                      <Crown className="h-3 w-3" />
                      {plan.badge}
                    </div>
                  </div>
                )}

                {/* Plan name */}
                <h3 className="text-2xl font-bold mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-xl text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                {/* Features list */}
                <ul className="space-y-4 flex-1 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Checkmark />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className="w-full"
                  variant={plan.highlighted ? 'default' : 'outline'}
                  size="lg"
                >
                  开始使用
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Pricing
