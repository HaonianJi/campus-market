'use client'

import Link from 'next/link'
import { ChevronLeft, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function HelpSafetyPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/help">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">安全交易</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl space-y-6">
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4 flex gap-3">
            <AlertTriangle className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
            <p className="text-sm text-orange-700">请始终在校园内公共场所进行交易，注意人身和财产安全。</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3">交易安全建议</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>• 选择在校园内人流量大的公共场所交易</li>
                <li>• 交易时最好有同伴陪同</li>
                <li>• 当面验货确认无误后再付款</li>
                <li>• 保留交易记录和聊天记录</li>
                <li>• 大额交易建议使用平台担保</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">防骗提醒</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>• 不要相信价格过低的商品</li>
                <li>• 不要提前转账或支付定金</li>
                <li>• 不要点击陌生链接</li>
                <li>• 不要在平台外进行交易</li>
                <li>• 遇到可疑情况及时举报</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">维权渠道</h3>
              <p className="text-muted-foreground">
                如遇到交易纠纷，请及时联系平台客服处理。
                客服邮箱：support@campus-market.com
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
