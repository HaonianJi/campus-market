'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function MerchantRulesPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">平台规则</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3">商品发布规则</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 商品信息必须真实准确</li>
                <li>• 图片必须为实物拍摄</li>
                <li>• 禁止发布违禁品和仿冒品</li>
                <li>• 价格需合理，禁止虚标</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">交易规则</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 买卖双方需诚信交易</li>
                <li>• 卖家需按约定时间地点交易</li>
                <li>• 商品需与描述一致</li>
                <li>• 禁止线下私自交易</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">违规处罚</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 轻微违规：警告并限制发布</li>
                <li>• 一般违规：商品下架，账号限制</li>
                <li>• 严重违规：永久封禁账号</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">申诉渠道</h3>
              <p className="text-muted-foreground">
                如对处罚有异议，可发送申诉邮件至 appeal@campus-market.com
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
