import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check, Palette, Box, Sparkles, Zap, Layers } from 'lucide-react'

const DesignSystem = () => {
  const colors = [
    { name: 'primary', value: 'oklch(0.6657 0.1050 118.9078)' },
    { name: 'secondary', value: 'oklch(0.8532 0.0631 91.1493)' },
    { name: 'accent', value: 'oklch(0.8361 0.0713 90.3269)' },
    { name: 'muted', value: 'oklch(0.8532 0.0631 91.1493)' },
    { name: 'destructive', value: 'oklch(0.7136 0.0981 29.9827)' },
  ]

  const radii = [
    { name: 'rounded-xl', value: '16px', class: 'rounded-xl' },
    { name: 'rounded-2xl', value: '20px', class: 'rounded-2xl' },
    { name: 'rounded-3xl', value: '24px', class: 'rounded-3xl' },
    { name: 'rounded-full', value: 'Full', class: 'rounded-full' },
  ]

  const shadows = [
    { name: 'Raised Card', class: 'p-6', style: '0 8px 24px color-mix(in srgb, var(--primary) 25%, transparent), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.05)' },
    { name: 'Default Card', class: 'p-6', style: '0 4px 12px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.05)' },
    { name: 'Inset', class: 'p-6', style: 'inset 0 2px 8px rgba(0,0,0,0.15), inset 0 1px 0 rgba(0,0,0,0.05)' },
  ]

  const animations = [
    { name: 'fadeInUp', desc: '从下方淡入' },
    { name: 'scaleIn', desc: '缩放淡入' },
    { name: 'stagger', desc: '交错动画' },
    { name: 'hoverLift', desc: '悬浮抬起' },
  ]

  const principles = [
    {
      icon: Palette,
      title: '一切来自设计系统',
      desc: '所有颜色使用 CSS 变量，所有组件基于 shadcn/ui',
    },
    {
      icon: Layers,
      title: '微拟物光影质感',
      desc: '三层阴影结构：外投影 + 顶部高光 + 底部暗边',
    },
    {
      icon: Sparkles,
      title: 'Apple Spring 动效',
      desc: 'Spring physics 优先，stiffness 150-500, damping 20-40',
    },
    {
      icon: Box,
      title: '样式零自由度',
      desc: 'Tailwind 约束一切，无 style 属性，无硬编码颜色',
    },
  ]

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-background"
    >
      {/* Header */}
      <motion.section variants={fadeInUp} className="border-b border-border/40 bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Badge variant="secondary" size="lg" className="mb-6">
            Design System
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Vibe Frontend Design System
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            React 19 + Vite 6 + TailwindCSS v4 + shadcn/ui 的微拟物设计语言
          </p>
        </div>
      </motion.section>

      {/* Design Principles */}
      <motion.section variants={fadeInUp} className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">核心设计原则</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
              >
                <Card className="p-6 h-full">
                  <div
                    className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center mb-4"
                    style={{
                      boxShadow: '0 4px 12px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                    }}
                  >
                    <principle.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{principle.title}</h3>
                  <p className="text-muted-foreground">{principle.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Color System */}
      <motion.section variants={fadeInUp} className="py-16 bg-muted/30">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">颜色系统 (OKLCH)</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {colors.map((color, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
              >
                <Card className="overflow-hidden">
                  <div
                    className="h-24 w-full"
                    style={{ backgroundColor: `var(--${color.name})` }}
                  />
                  <div className="p-4">
                    <h4 className="font-semibold capitalize">{color.name}</h4>
                    <code className="text-xs text-muted-foreground">{color.value}</code>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Border Radius */}
      <motion.section variants={fadeInUp} className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">圆角系统</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {radii.map((radius, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
              >
                <Card className="p-6 flex flex-col items-center justify-center h-40">
                  <div
                    className={`w-20 h-20 bg-primary ${radius.class} mb-4`}
                    style={{
                      background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
                      boxShadow: '0 4px 12px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                    }}
                  />
                  <h4 className="font-semibold">{radius.name}</h4>
                  <p className="text-sm text-muted-foreground">{radius.value}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Neumorphic Shadows */}
      <motion.section variants={fadeInUp} className="py-16 bg-muted/30">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">微拟物阴影</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {shadows.map((shadow, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
              >
                <div
                  className={`bg-card rounded-2xl ${shadow.class}`}
                  style={{ boxShadow: shadow.style }}
                >
                  <h4 className="font-semibold mb-2">{shadow.name}</h4>
                  <p className="text-sm text-muted-foreground break-all">{shadow.style}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Components Showcase */}
      <motion.section variants={fadeInUp} className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">组件展示</h2>

          {/* Buttons */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-4">Buttons</h3>
            <Card className="p-8">
              <div className="flex flex-wrap gap-4 mb-6">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
              </div>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button variant="default">Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </Card>
          </div>

          {/* Badges */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-4">Badges</h3>
            <Card className="p-8">
              <div className="flex flex-wrap gap-3">
                <Badge size="sm">Small</Badge>
                <Badge size="default">Default</Badge>
                <Badge size="lg">Large</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>
            </Card>
          </div>

          {/* Cards */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Cards</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6">
                <h4 className="font-semibold mb-2">默认卡片</h4>
                <p className="text-sm text-muted-foreground">带有 hover 微交互和三层阴影结构</p>
              </Card>
              <Card className="p-6" style={{ border: '2px solid var(--primary)' }}>
                <h4 className="font-semibold mb-2">高亮卡片</h4>
                <p className="text-sm text-muted-foreground">使用 primary 颜色的边框</p>
              </Card>
              <Card className="p-6 bg-muted">
                <h4 className="font-semibold mb-2">背景卡片</h4>
                <p className="text-sm text-muted-foreground">使用 muted 背景色</p>
              </Card>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Animation Showcase */}
      <motion.section variants={fadeInUp} className="py-16 bg-muted/30">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Spring 动画系统</h2>

          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Spring 预设</h3>
            <Card className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="text-center">
                  <div className="text-sm font-medium mb-1">snappy</div>
                  <code className="text-xs text-muted-foreground">stiffness: 400<br/>damping: 30</code>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium mb-1">gentle</div>
                  <code className="text-xs text-muted-foreground">stiffness: 300<br/>damping: 35</code>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium mb-1">bouncy</div>
                  <code className="text-xs text-muted-foreground">stiffness: 500<br/>damping: 25</code>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium mb-1">smooth</div>
                  <code className="text-xs text-muted-foreground">stiffness: 200<br/>damping: 40</code>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium mb-1">inertia</div>
                  <code className="text-xs text-muted-foreground">stiffness: 150<br/>damping: 20</code>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">入场动画</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {animations.map((anim, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  custom={index}
                  className="text-center"
                >
                  <Card className="p-6">
                    <div className="h-16 flex items-center justify-center mb-4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 100%)',
                          boxShadow: '0 4px 12px color-mix(in srgb, var(--primary) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
                        }}
                      >
                        <Zap className="h-5 w-5 text-primary-foreground" />
                      </div>
                    </div>
                    <h4 className="font-semibold">{anim.name}</h4>
                    <p className="text-sm text-muted-foreground">{anim.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Micro-interactions */}
      <motion.section variants={fadeInUp} className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">微交互</h2>
          <Card className="p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="mb-4">
                  <Button size="lg">Hover Me</Button>
                </div>
                <p className="text-sm text-muted-foreground">whileHover={{ scale: 1.02 }}</p>
              </div>
              <div className="text-center">
                <div className="mb-4">
                  <Button size="lg">Click Me</Button>
                </div>
                <p className="text-sm text-muted-foreground">whileTap={{ scale: 0.96 }}</p>
              </div>
              <div className="text-center">
                <Card className="p-4 cursor-pointer">
                  <p className="font-semibold">Hover Card</p>
                </Card>
                <p className="text-sm text-muted-foreground mt-2">Spring hover scale</p>
              </div>
            </div>
          </Card>
        </div>
      </motion.section>

      {/* Tech Stack */}
      <motion.section variants={fadeInUp} className="py-16 bg-muted/30">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">技术栈</h2>
          <Card className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                'React 19.1.0',
                'Vite 6.2.3',
                'TailwindCSS 4.0',
                'shadcn/ui',
                'Framer Motion 11.15',
                'lucide-react',
                'CVA',
                'OKLCH Colors',
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  custom={index}
                  className="flex items-center gap-2"
                >
                  <Check className="h-4 w-4 text-primary" />
                  <span className="font-medium">{tech}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default DesignSystem
