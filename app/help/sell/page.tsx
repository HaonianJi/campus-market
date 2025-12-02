'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function HelpSellPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/help">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">发布帮助</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl space-y-6">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3">1. 拍摄照片</h3>
              <p className="text-muted-foreground">拍摄清晰的商品照片，建议多角度拍摄，展示商品细节和成色。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">2. 填写信息</h3>
              <p className="text-muted-foreground">如实填写商品标题、描述、价格、成色等信息，信息越详细越容易成交。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">3. 选择分类</h3>
              <p className="text-muted-foreground">选择正确的商品分类，方便买家搜索和浏览。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">4. 设置交易方式</h3>
              <p className="text-muted-foreground">选择自提地点和可用时间，方便买家选择。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">5. 发布商品</h3>
              <p className="text-muted-foreground">确认信息无误后发布商品，等待买家咨询。</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">6. 完成交易</h3>
              <p className="text-muted-foreground">与买家约定时间地点，完成线下交易后确认订单完成。</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
