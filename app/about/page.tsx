'use client'

import Link from 'next/link'
import { ChevronLeft, Shield, Users, Zap, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">关于我们</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl space-y-8">
        {/* Hero */}
        <div className="text-center space-y-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 mx-auto shadow-lg">
            <span className="text-4xl font-bold text-white">二</span>
          </div>
          <h2 className="text-3xl font-bold">校园二手交易平台</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            让闲置物品找到新主人，打造安全、便捷的校园二手交易社区
          </p>
        </div>

        {/* 特色 */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="h-10 w-10 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-1">安全保障</h3>
              <p className="text-sm text-muted-foreground">平台担保，资金托管</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="h-10 w-10 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-1">校园认证</h3>
              <p className="text-sm text-muted-foreground">实名认证，真实可靠</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Zap className="h-10 w-10 text-yellow-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-1">快速交易</h3>
              <p className="text-sm text-muted-foreground">校内自提，便捷高效</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Heart className="h-10 w-10 text-red-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-1">环保理念</h3>
              <p className="text-sm text-muted-foreground">循环利用，绿色消费</p>
            </CardContent>
          </Card>
        </div>

        {/* 简介 */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="text-lg font-semibold">平台简介</h3>
            <p className="text-muted-foreground leading-relaxed">
              校园二手交易平台是一个专注于服务在校大学生的二手物品交易平台。我们致力于为广大师生提供一个安全、便捷、可信赖的交易环境。
            </p>
            <p className="text-muted-foreground leading-relaxed">
              通过校园认证体系、平台担保机制、校内自提服务等特色功能，我们确保每一笔交易都安全可靠。同时，我们也倡导绿色消费理念，让闲置物品发挥更大的价值。
            </p>
          </CardContent>
        </Card>

        {/* 联系方式 */}
        <Card>
          <CardContent className="p-6 space-y-3">
            <h3 className="text-lg font-semibold">联系我们</h3>
            <div className="space-y-2 text-muted-foreground">
              <p>客服邮箱：support@campus-market.com</p>
              <p>工作时间：周一至周五 9:00-18:00</p>
              <p>版本号：v1.0.0</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
