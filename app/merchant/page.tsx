'use client'

import Link from 'next/link'
import { ChevronLeft, Store, TrendingUp, Shield, Headphones } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function MerchantPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">商家入驻</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl space-y-8">
        <div className="text-center space-y-4">
          <Store className="h-16 w-16 text-blue-500 mx-auto" />
          <h2 className="text-2xl font-bold">成为平台商家</h2>
          <p className="text-muted-foreground">入驻校园二手交易平台，获得更多曝光和交易机会</p>
        </div>

        <div className="grid gap-4">
          <Card>
            <CardContent className="p-6 flex gap-4">
              <TrendingUp className="h-10 w-10 text-green-500 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">流量扶持</h3>
                <p className="text-sm text-muted-foreground">商家商品优先展示，获得更多曝光机会</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 flex gap-4">
              <Shield className="h-10 w-10 text-blue-500 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">认证标识</h3>
                <p className="text-sm text-muted-foreground">专属商家认证标识，提升买家信任度</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 flex gap-4">
              <Headphones className="h-10 w-10 text-purple-500 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">专属客服</h3>
                <p className="text-sm text-muted-foreground">一对一专属客服支持，快速解决问题</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold">入驻条件</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• 完成校园实名认证</li>
              <li>• 信誉评分不低于4.5分</li>
              <li>• 完成至少10笔交易</li>
              <li>• 无违规记录</li>
            </ul>
          </CardContent>
        </Card>

        <Button size="lg" className="w-full">申请入驻</Button>
      </main>
    </div>
  )
}
