'use client'

import Link from 'next/link'
import { ChevronLeft, Home, Grid3x3, Plus, MessageSquare, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function NavigationShowcase() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/components-showcase">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">导航系统 - 详细展示</h1>
        </div>
      </header>

      <main className="container py-8 max-w-4xl space-y-8">
        <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-slate-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">导航系统</h2>
            <p className="text-muted-foreground mb-4">
              顶部导航栏和底部移动端导航
            </p>
            <Badge>app/page.tsx</Badge>
          </CardContent>
        </Card>

        {/* 顶部导航演示 */}
        <Card>
          <CardHeader>
            <CardTitle>顶部导航栏</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="flex h-14 items-center justify-between px-4 bg-white border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold">二</span>
                  </div>
                  <span className="font-semibold">二手交易平台</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">登录</Button>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">发布商品</Button>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p>• Logo：蓝色渐变方块 + 品牌名</p>
              <p>• 搜索框：居中，圆形设计</p>
              <p>• 操作按钮：登录+发布</p>
            </div>
          </CardContent>
        </Card>

        {/* 底部导航演示 */}
        <Card>
          <CardHeader>
            <CardTitle>底部导航（移动端）</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
              <div className="grid grid-cols-5 h-16">
                <button className="flex flex-col items-center justify-center gap-1 text-blue-600">
                  <Home className="h-5 w-5" strokeWidth={2.5} />
                  <span className="text-xs font-medium">首页</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-1 text-slate-400">
                  <Grid3x3 className="h-5 w-5" />
                  <span className="text-xs">分类</span>
                </button>
                <button className="flex flex-col items-center justify-center -mt-6">
                  <div className="h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                    <Plus className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xs text-slate-400 mt-1">发布</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-1 text-slate-400 relative">
                  <MessageSquare className="h-5 w-5" />
                  <span className="absolute top-2 right-6 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">3</span>
                  <span className="text-xs">消息</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-1 text-slate-400">
                  <User className="h-5 w-5" />
                  <span className="text-xs">我的</span>
                </button>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p>• 5个导航项：首页、分类、发布、消息、我的</p>
              <p>• 发布按钮：突出显示，圆形浮起</p>
              <p>• 未读消息：红色徽章提示</p>
              <p>• 当前页：蓝色高亮</p>
            </div>
          </CardContent>
        </Card>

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
