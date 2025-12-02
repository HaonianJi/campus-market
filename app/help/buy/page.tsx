'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function HelpBuyPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/help">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">购买帮助</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl space-y-6">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3">1. 浏览商品</h3>
              <p className="text-muted-foreground">在首页或分类页面浏览您感兴趣的商品，可以使用搜索功能快速找到目标商品。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">2. 查看详情</h3>
              <p className="text-muted-foreground">点击商品卡片查看详细信息，包括商品图片、描述、成色、价格和卖家信息。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">3. 联系卖家</h3>
              <p className="text-muted-foreground">通过平台消息功能与卖家沟通，了解更多商品信息或议价。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">4. 下单购买</h3>
              <p className="text-muted-foreground">确认购买后，选择自提地点和时间，提交订单。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">5. 线下交易</h3>
              <p className="text-muted-foreground">按约定时间地点与卖家见面，验货后完成交易。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">6. 确认收货</h3>
              <p className="text-muted-foreground">交易完成后在平台确认收货，并对卖家进行评价。</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
