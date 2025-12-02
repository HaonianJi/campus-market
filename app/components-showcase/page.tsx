'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Palette, Code, Zap, Eye, Layers, MessageSquare, Navigation, Table, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function ComponentsShowcasePage() {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)

  const components = [
    {
      id: 'hero',
      name: 'Hero区域',
      page: '首页',
      description: '首页顶部的主要展示区域',
      category: '布局组件',
      icon: Layers,
      color: 'blue',
    },
    {
      id: 'product-card',
      name: '商品卡片',
      page: '多个页面',
      description: '展示商品信息的核心组件',
      category: '业务组件',
      icon: Layers,
      color: 'green',
    },
    {
      id: 'chat-interface',
      name: '聊天界面',
      page: '消息页面',
      description: '实时消息聊天组件',
      category: '业务组件',
      icon: MessageSquare,
      color: 'purple',
    },
    {
      id: 'ai-assistant',
      name: 'AI助手',
      page: 'AI相关页面',
      description: '三大AI系统的界面组件',
      category: 'AI组件',
      icon: Sparkles,
      color: 'purple',
    },
    {
      id: 'navigation',
      name: '导航系统',
      page: '全局',
      description: '顶部导航和底部导航',
      category: '布局组件',
      icon: Navigation,
      color: 'blue',
    },
    {
      id: 'form-elements',
      name: '表单元素',
      page: '多个页面',
      description: '输入框、按钮、选择器等',
      category: '基础组件',
      icon: Code,
      color: 'orange',
    },
    {
      id: 'data-table',
      name: '数据表格',
      page: '管理后台',
      description: '管理后台的数据展示表格',
      category: '业务组件',
      icon: Table,
      color: 'red',
    },
    {
      id: 'color-system',
      name: '配色系统',
      page: '全局',
      description: '蓝色科技简约主题配色',
      category: '设计系统',
      icon: Palette,
      color: 'pink',
    },
  ]

  const categories = ['全部', '布局组件', '业务组件', 'AI组件', '基础组件', '设计系统']
  const [activeCategory, setActiveCategory] = useState('全部')

  const filteredComponents = activeCategory === '全部' 
    ? components 
    : components.filter(c => c.category === activeCategory)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="container">
          <div className="flex h-20 items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                组件展示系统
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                详细梳理每个网页元素的设计、交互和配色逻辑
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        {/* 介绍 */}
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-2">组件展示系统</h2>
                <p className="text-muted-foreground mb-4">
                  本系统详细展示项目中每个主要组件的设计逻辑、交互逻辑和配色方案。
                  点击任意组件查看详细说明和代码示例。
                </p>
                <div className="flex gap-2">
                  <Badge className="bg-blue-600">8个主要组件</Badge>
                  <Badge variant="outline">完整设计文档</Badge>
                  <Badge variant="outline">交互演示</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 分类筛选 */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* 组件列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredComponents.map((component) => {
            const IconComponent = component.icon
            const colorClasses = {
              blue: 'from-blue-500 to-blue-600',
              green: 'from-green-500 to-green-600',
              purple: 'from-purple-500 to-purple-600',
              orange: 'from-orange-500 to-orange-600',
              red: 'from-red-500 to-red-600',
              pink: 'from-pink-500 to-pink-600',
            }
            
            return (
              <Link key={component.id} href={`/components-showcase/${component.id}`}>
                <Card className="group hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer h-full border-2 hover:border-blue-200">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${colorClasses[component.color as keyof typeof colorClasses]} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                        <IconComponent className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2 group-hover:text-blue-600 transition-colors">{component.name}</CardTitle>
                        <CardDescription className="text-sm">{component.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">{component.category}</Badge>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">{component.page}</span>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-xs">
                        <Palette className="h-3 w-3 mr-1" />
                        配色
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Zap className="h-3 w-3 mr-1" />
                        交互
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Code className="h-3 w-3 mr-1" />
                        代码
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* 快速导航 */}
        <Card>
          <CardHeader>
            <CardTitle>快速导航</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/components-showcase/hero">
                <Button variant="outline" className="w-full justify-start">
                  Hero区域
                </Button>
              </Link>
              <Link href="/components-showcase/product-card">
                <Button variant="outline" className="w-full justify-start">
                  商品卡片
                </Button>
              </Link>
              <Link href="/components-showcase/ai-assistant">
                <Button variant="outline" className="w-full justify-start">
                  AI助手
                </Button>
              </Link>
              <Link href="/components-showcase/color-system">
                <Button variant="outline" className="w-full justify-start">
                  配色系统
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
