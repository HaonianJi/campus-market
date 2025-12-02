'use client'

import Link from 'next/link'
import { ChevronLeft, Bot, HelpCircle, Sparkles, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export default function AIAssistantShowcasePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/components-showcase">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Bot className="h-6 w-6 text-purple-600" />
            <h1 className="text-xl font-bold">AI助手组件 - 详细展示</h1>
          </div>
        </div>
      </header>

      <main className="container py-8 max-w-6xl space-y-8">
        {/* 组件信息 */}
        <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">AI助手系统</h2>
            <p className="text-muted-foreground mb-4">
              项目核心创新功能，包含三个独立的AI系统，各司其职
            </p>
            <div className="flex gap-2 flex-wrap">
              <Badge className="bg-blue-600">平台客服AI</Badge>
              <Badge className="bg-green-600">卖家AI助手</Badge>
              <Badge className="bg-purple-600">买家AI助手</Badge>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">系统概览</TabsTrigger>
            <TabsTrigger value="platform">平台客服</TabsTrigger>
            <TabsTrigger value="seller">卖家AI</TabsTrigger>
            <TabsTrigger value="buyer">买家AI</TabsTrigger>
          </TabsList>

          {/* 系统概览 */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 平台客服AI */}
              <Card className="border-blue-200">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar className="h-12 w-12 bg-blue-600">
                      <AvatarFallback className="bg-transparent">
                        <HelpCircle className="h-6 w-6 text-white" />
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle>平台客服AI</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">定位</p>
                    <p className="text-sm text-muted-foreground">官方中立客服</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">职责</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>• 回答平台使用问题</p>
                      <p>• 解释规则政策</p>
                      <p>• 提供安全建议</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">配色</p>
                    <div className="flex gap-2">
                      <div className="h-6 w-6 rounded bg-blue-600" />
                      <span className="text-sm">blue-600</span>
                    </div>
                  </div>
                  <Link href="/ai-assistant">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      访问页面
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* 卖家AI */}
              <Card className="border-green-200">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar className="h-12 w-12 bg-green-600">
                      <AvatarFallback className="bg-transparent">
                        <Bot className="h-6 w-6 text-white" />
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle>卖家AI助手</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">定位</p>
                    <p className="text-sm text-muted-foreground">代替卖家回复</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">职责</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>• 自动回复买家消息</p>
                      <p>• 遵守个性化规则</p>
                      <p>• 以第一人称回复</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">配色</p>
                    <div className="flex gap-2">
                      <div className="h-6 w-6 rounded bg-green-600" />
                      <span className="text-sm">green-600</span>
                    </div>
                  </div>
                  <Link href="/settings/ai-assistant">
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      配置页面
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* 买家AI */}
              <Card className="border-purple-200">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar className="h-12 w-12 bg-purple-600">
                      <AvatarFallback className="bg-transparent">
                        <Sparkles className="h-6 w-6 text-white" />
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle>买家AI助手</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">定位</p>
                    <p className="text-sm text-muted-foreground">购物决策顾问</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">职责</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>• 分析商品性价比</p>
                      <p>• 提供砍价建议</p>
                      <p>• 发现超值好货</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">配色</p>
                    <div className="flex gap-2">
                      <div className="h-6 w-6 rounded bg-purple-600" />
                      <span className="text-sm">purple-600</span>
                    </div>
                  </div>
                  <Link href="/ai-scanner">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                      扫货页面
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 平台客服详解 */}
          <TabsContent value="platform" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-blue-600" />
                  平台客服AI - 设计详解
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">UI设计</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="font-medium mb-2">头像设计</p>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 bg-blue-600">
                          <AvatarFallback className="bg-transparent">
                            <HelpCircle className="h-6 w-6 text-white" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-sm">
                          <p>蓝色圆形背景 + 问号图标</p>
                          <p className="text-muted-foreground">代表官方客服</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border">
                      <p className="font-medium mb-2">消息气泡</p>
                      <div className="space-y-2">
                        <div className="inline-block p-3 rounded-2xl bg-blue-600 text-white">
                          <p className="text-sm">用户消息（蓝色）</p>
                        </div>
                        <div className="inline-block p-3 rounded-2xl bg-white border border-slate-200">
                          <p className="text-sm">AI回复（白色）</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">交互流程</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-xs font-bold">1</div>
                      <p>用户输入问题或点击快捷问题</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-xs font-bold">2</div>
                      <p>消息添加到对话列表，显示加载状态</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-xs font-bold">3</div>
                      <p>调用 /api/ai/platform-support 获取回复</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 text-xs font-bold">✓</div>
                      <p>显示AI回复，自动滚动到底部</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 卖家AI详解 */}
          <TabsContent value="seller" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-green-600" />
                  卖家AI助手 - 设计详解
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">配置界面设计</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <p className="font-medium mb-2">个性化规则</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>• Switch开关：不砍价、友好语气、专业语气</p>
                        <p>• Input输入：价格规则、交易方式、时间地点</p>
                        <p>• 实时预览：显示当前配置状态</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                      <p className="font-medium mb-2">常见问答管理</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>• 列表展示：问题+答案卡片</p>
                        <p>• 添加功能：输入框+添加按钮</p>
                        <p>• 删除功能：每个问答右上角X按钮</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">使用场景设计</h3>
                  <div className="p-4 rounded-lg bg-slate-50 border">
                    <p className="font-medium mb-3">消息页面集成</p>
                    <div className="space-y-2 text-sm">
                      <p>1. 输入框上方显示"AI智能回复"按钮</p>
                      <p>2. 点击后展开绿色AI建议面板</p>
                      <p>3. 显示"生成AI回复"按钮</p>
                      <p>4. 点击后调用API，显示加载状态</p>
                      <p>5. AI回复显示在白色卡片中</p>
                      <p>6. 提供"使用此回复"和"重新生成"按钮</p>
                      <p>7. 使用后自动填充到输入框</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">配色逻辑</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-green-600 text-white">
                      <p className="font-medium mb-1">主色 - green-600</p>
                      <p className="text-sm text-green-100">代表卖家身份</p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <p className="font-medium mb-1">背景 - green-50</p>
                      <p className="text-sm text-muted-foreground">AI建议面板背景</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white border-2 border-green-200">
                      <p className="font-medium mb-1">回复卡片 - white</p>
                      <p className="text-sm text-muted-foreground">显示AI生成的回复</p>
                    </div>
                    <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                      <p className="font-medium mb-1">渐变 - green→emerald</p>
                      <p className="text-sm text-muted-foreground">面板背景渐变</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 买家AI详解 */}
          <TabsContent value="buyer" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  买家AI助手 - 设计详解
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">扫货页面设计</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                      <p className="font-medium mb-2">搜索区域</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>• 紫色渐变背景卡片</p>
                        <p>• Sparkles图标 + 标题</p>
                        <p>• 搜索输入框 + AI搜索按钮</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border">
                      <p className="font-medium mb-2">推荐分类</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>• Tab切换：超值好货、热门推荐、低估商品</p>
                        <p>• 每个商品显示AI评分badge</p>
                        <p>• 底部显示AI推荐理由</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">AI评分展示</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className="bg-green-600">AI推荐 95分</Badge>
                        <span className="text-sm font-medium">超值好货</span>
                      </div>
                      <p className="text-xs text-green-800">
                        <Sparkles className="h-3 w-3 inline mr-1" />
                        价格比市场价低30%，卖家信誉好
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-orange-50 border border-orange-200">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className="bg-orange-600">热门 88分</Badge>
                        <span className="text-sm font-medium">热门推荐</span>
                      </div>
                      <p className="text-xs text-orange-800">
                        <Sparkles className="h-3 w-3 inline mr-1" />
                        浏览量高，成色好，价格合理
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">配色逻辑</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-purple-600 text-white text-center">
                      <p className="font-medium">purple-600</p>
                      <p className="text-xs text-purple-100 mt-1">主色调</p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-600 text-white text-center">
                      <p className="font-medium">green-600</p>
                      <p className="text-xs text-green-100 mt-1">超值好货</p>
                    </div>
                    <div className="p-4 rounded-lg bg-orange-500 text-white text-center">
                      <p className="font-medium">orange-500</p>
                      <p className="text-xs text-orange-100 mt-1">热门推荐</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 返回 */}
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
