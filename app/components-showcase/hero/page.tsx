'use client'

import Link from 'next/link'
import { ChevronLeft, Palette, Code, Zap, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

export default function HeroShowcasePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/components-showcase">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Hero区域 - 详细展示</h1>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        {/* 组件信息 */}
        <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">Hero区域组件</h2>
                <p className="text-muted-foreground mb-3">
                  首页顶部的主要展示区域，用于吸引用户注意力并引导核心操作
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Badge>首页</Badge>
                  <Badge variant="outline">布局组件</Badge>
                  <Badge variant="outline">渐变背景</Badge>
                  <Badge variant="outline">CTA按钮</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="design" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="design">
              <Palette className="h-4 w-4 mr-2" />
              设计逻辑
            </TabsTrigger>
            <TabsTrigger value="interaction">
              <Zap className="h-4 w-4 mr-2" />
              交互逻辑
            </TabsTrigger>
            <TabsTrigger value="colors">
              <Palette className="h-4 w-4 mr-2" />
              配色方案
            </TabsTrigger>
            <TabsTrigger value="code">
              <Code className="h-4 w-4 mr-2" />
              代码示例
            </TabsTrigger>
          </TabsList>

          {/* 设计逻辑 */}
          <TabsContent value="design" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>设计逻辑</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">1. 布局结构</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• <strong>容器：</strong>rounded-2xl 圆角容器，overflow-hidden</p>
                    <p>• <strong>背景：</strong>浅灰到蓝色渐变 (from-slate-50 to-blue-50)</p>
                    <p>• <strong>网格纹理：</strong>radial-gradient 点阵背景，增加科技感</p>
                    <p>• <strong>光效：</strong>两个模糊圆形光球，蓝色和青色</p>
                    <p>• <strong>内容区：</strong>max-w-2xl 限制宽度，左对齐</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">2. 视觉层次</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-3">
                      <Badge className="shrink-0">层级1</Badge>
                      <div>
                        <p className="font-medium">标签徽章</p>
                        <p className="text-muted-foreground">绿点+文字，表明平台状态</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="shrink-0">层级2</Badge>
                      <div>
                        <p className="font-medium">主标题</p>
                        <p className="text-muted-foreground">4xl-6xl大字号，渐变高亮关键词</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="shrink-0">层级3</Badge>
                      <div>
                        <p className="font-medium">描述文字</p>
                        <p className="text-muted-foreground">text-lg，灰色，补充说明</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Badge className="shrink-0">层级4</Badge>
                      <div>
                        <p className="font-medium">CTA按钮组</p>
                        <p className="text-muted-foreground">主按钮+次按钮，引导操作</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">3. 设计原则</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-medium mb-1">简洁性</p>
                      <p className="text-sm text-muted-foreground">信息层次清晰，避免过度装饰</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-medium mb-1">科技感</p>
                      <p className="text-sm text-muted-foreground">网格纹理+光效+渐变</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-medium mb-1">引导性</p>
                      <p className="text-sm text-muted-foreground">CTA按钮突出，引导用户操作</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-medium mb-1">响应式</p>
                      <p className="text-sm text-muted-foreground">移动端自适应布局</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 实际效果预览 */}
            <Card>
              <CardHeader>
                <CardTitle>实际效果预览</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-2xl overflow-hidden relative p-8 sm:p-12 bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-200">
                  {/* 网格背景 */}
                  <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)', backgroundSize: '24px 24px'}} />
                  {/* 蓝色光效 */}
                  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[100px]" />
                  <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-400/10 rounded-full blur-[80px]" />
                  
                  <div className="max-w-2xl relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6 border border-blue-200">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      校园二手交易平台
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-slate-900 leading-tight">
                      让闲置物品<br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">找到新主人</span>
                    </h1>
                    <p className="text-lg text-slate-600 mb-8 max-w-lg">
                      安全可靠的二手交易平台，买卖更放心。平台担保、实名认证、7天退换。
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <Button size="lg" className="h-12 px-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-500/25">
                        立即发布
                      </Button>
                      <Button size="lg" variant="outline" className="h-12 px-8 rounded-lg bg-white border-2 border-slate-200 text-slate-700 font-semibold hover:bg-slate-50">
                        浏览商品
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 交互逻辑 */}
          <TabsContent value="interaction" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>交互逻辑</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">1. 按钮交互</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="font-medium mb-2">主按钮（立即发布）</p>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>• <strong>默认：</strong>蓝色背景，白色文字，阴影效果</p>
                        <p>• <strong>Hover：</strong>背景变深，阴影增强</p>
                        <p>• <strong>点击：</strong>跳转到 /post 发布页面</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-medium mb-2">次按钮（浏览商品）</p>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>• <strong>默认：</strong>白色背景，边框，灰色文字</p>
                        <p>• <strong>Hover：</strong>背景变浅灰</p>
                        <p>• <strong>点击：</strong>跳转到 /browse 浏览页面</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">2. 动画效果</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-slate-50">
                      <p className="font-medium text-sm mb-1">绿点动画</p>
                      <p className="text-xs text-muted-foreground">animate-pulse 脉冲效果</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50">
                      <p className="font-medium text-sm mb-1">光效模糊</p>
                      <p className="text-xs text-muted-foreground">blur-[100px] 高斯模糊</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50">
                      <p className="font-medium text-sm mb-1">按钮阴影</p>
                      <p className="text-xs text-muted-foreground">hover时阴影增强</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50">
                      <p className="font-medium text-sm mb-1">渐变文字</p>
                      <p className="text-xs text-muted-foreground">bg-clip-text 文字渐变</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">3. 响应式设计</h3>
                  <div className="space-y-2 text-sm">
                    <p>• <strong>移动端：</strong>text-4xl 标题，单列按钮</p>
                    <p>• <strong>平板：</strong>text-5xl 标题，按钮横排</p>
                    <p>• <strong>桌面：</strong>text-6xl 标题，完整布局</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 配色方案 */}
          <TabsContent value="colors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>配色方案</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">背景色系</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg bg-slate-50 border border-slate-200" />
                      <p className="text-sm font-medium">slate-50</p>
                      <p className="text-xs text-muted-foreground">#F8FAFC</p>
                      <p className="text-xs">渐变起点</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg bg-blue-50 border border-blue-200" />
                      <p className="text-sm font-medium">blue-50</p>
                      <p className="text-xs text-muted-foreground">#EFF6FF</p>
                      <p className="text-xs">渐变终点</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg border border-slate-300" style={{background: 'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)', backgroundSize: '24px 24px'}} />
                      <p className="text-sm font-medium">网格纹理</p>
                      <p className="text-xs text-muted-foreground">slate-300</p>
                      <p className="text-xs">科技感</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg bg-blue-400/10 blur-xl" />
                      <p className="text-sm font-medium">光效</p>
                      <p className="text-xs text-muted-foreground">blue-400/10</p>
                      <p className="text-xs">氛围</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">文字色系</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="h-16 rounded-lg bg-slate-900 flex items-center justify-center">
                        <span className="text-white font-bold">主标题</span>
                      </div>
                      <p className="text-sm font-medium">slate-900</p>
                      <p className="text-xs text-muted-foreground">#0F172A</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-16 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
                        <span className="text-white font-bold">渐变高亮</span>
                      </div>
                      <p className="text-sm font-medium">blue→cyan</p>
                      <p className="text-xs text-muted-foreground">渐变文字</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-16 rounded-lg bg-slate-600 flex items-center justify-center">
                        <span className="text-white">描述文字</span>
                      </div>
                      <p className="text-sm font-medium">slate-600</p>
                      <p className="text-xs text-muted-foreground">#475569</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">按钮色系</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Button className="bg-blue-600 hover:bg-blue-700">主按钮</Button>
                      <div className="flex-1 text-sm">
                        <p className="font-medium">bg-blue-600 → bg-blue-700</p>
                        <p className="text-muted-foreground">#2563EB → #1D4ED8</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Button variant="outline" className="bg-white border-2 border-slate-200">次按钮</Button>
                      <div className="flex-1 text-sm">
                        <p className="font-medium">bg-white border-slate-200</p>
                        <p className="text-muted-foreground">白色背景+灰色边框</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 交互逻辑 */}
          <TabsContent value="interaction" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>交互逻辑详解</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">用户操作流程</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold text-sm">1</div>
                      <div>
                        <p className="font-medium">用户进入首页</p>
                        <p className="text-sm text-muted-foreground">Hero区域立即吸引注意力</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold text-sm">2</div>
                      <div>
                        <p className="font-medium">阅读标题和描述</p>
                        <p className="text-sm text-muted-foreground">理解平台价值主张</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold text-sm">3</div>
                      <div>
                        <p className="font-medium">选择操作</p>
                        <p className="text-sm text-muted-foreground">点击"立即发布"或"浏览商品"</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 font-bold text-sm">✓</div>
                      <div>
                        <p className="font-medium">进入对应页面</p>
                        <p className="text-sm text-muted-foreground">开始使用平台功能</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">交互状态</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-slate-50 border">
                      <p className="font-medium mb-2">默认状态</p>
                      <p className="text-sm text-muted-foreground">按钮正常显示，等待用户操作</p>
                    </div>
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="font-medium mb-2">Hover状态</p>
                      <p className="text-sm text-muted-foreground">鼠标悬停时，按钮颜色加深，阴影增强</p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <p className="font-medium mb-2">点击状态</p>
                      <p className="text-sm text-muted-foreground">按钮轻微缩放，然后跳转页面</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 真实代码 */}
          <TabsContent value="code" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>真实代码（从 app/page.tsx 提取）</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">文件位置：</p>
                      <code className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">app/page.tsx:160-193</code>
                    </div>
                    <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-xs overflow-x-auto leading-relaxed">
{`<section className="mb-16 rounded-2xl overflow-hidden relative p-8 sm:p-12 
  bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-200">
  
  {/* 网格背景 */}
  <div className="absolute inset-0 opacity-30" 
    style={{
      backgroundImage: 'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)',
      backgroundSize: '24px 24px'
    }} />
  
  {/* 蓝色光效 */}
  <div className="absolute top-0 right-0 w-[400px] h-[400px] 
    bg-blue-400/10 rounded-full blur-[100px]" />
  <div className="absolute bottom-0 left-0 w-[300px] h-[300px] 
    bg-cyan-400/10 rounded-full blur-[80px]" />
  
  <div className="max-w-2xl relative z-10">
    {/* 标签 */}
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full 
      bg-blue-100 text-blue-700 text-sm font-medium mb-6 border border-blue-200">
      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      校园二手交易平台
    </div>
    
    {/* 标题 */}
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 
      text-slate-900 leading-tight">
      让闲置物品<br />
      <span className="text-transparent bg-clip-text 
        bg-gradient-to-r from-blue-600 to-cyan-500">
        找到新主人
      </span>
    </h1>
    
    {/* 描述 */}
    <p className="text-lg text-slate-600 mb-8 max-w-lg">
      安全可靠的二手交易平台，买卖更放心。平台担保、实名认证、7天退换。
    </p>
    
    {/* 按钮组 */}
    <div className="flex flex-wrap gap-4">
      <Link href="/post">
        <Button size="lg" className="h-12 px-8 rounded-lg bg-blue-600 
          hover:bg-blue-700 text-white font-semibold shadow-lg 
          shadow-blue-500/25 transition-all hover:shadow-xl 
          hover:shadow-blue-500/30">
          立即发布
        </Button>
      </Link>
      <Link href="/browse">
        <Button size="lg" variant="outline" className="h-12 px-8 rounded-lg 
          bg-white border-2 border-slate-200 text-slate-700 font-semibold 
          hover:bg-slate-50 hover:border-slate-300 transition-all">
          浏览商品
        </Button>
      </Link>
    </div>
  </div>
</section>`}
                    </pre>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">关键Tailwind类：</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-slate-50 border">
                        <code className="text-xs font-mono">bg-gradient-to-br from-slate-50 to-blue-50</code>
                        <p className="text-xs text-muted-foreground mt-1">右下渐变背景</p>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-50 border">
                        <code className="text-xs font-mono">bg-clip-text text-transparent</code>
                        <p className="text-xs text-muted-foreground mt-1">文字渐变效果</p>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-50 border">
                        <code className="text-xs font-mono">blur-[100px]</code>
                        <p className="text-xs text-muted-foreground mt-1">高斯模糊光效</p>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-50 border">
                        <code className="text-xs font-mono">animate-pulse</code>
                        <p className="text-xs text-muted-foreground mt-1">脉冲动画</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 返回按钮 */}
        <div className="flex justify-center">
          <Link href="/components-showcase">
            <Button variant="outline" size="lg">
              <ChevronLeft className="h-4 w-4 mr-2" />
              返回组件列表
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
