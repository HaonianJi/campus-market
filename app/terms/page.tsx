'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">用户协议</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl">
        <Card>
          <CardContent className="p-6 prose prose-slate max-w-none">
            <h2>用户服务协议</h2>
            <p className="text-muted-foreground">更新日期：2024年12月1日</p>
            
            <h3>1. 服务条款的接受</h3>
            <p>欢迎使用校园二手交易平台。本协议是您与平台之间关于使用平台服务的法律协议。</p>
            
            <h3>2. 用户注册</h3>
            <p>用户需使用真实的校园邮箱进行注册，并保证所提供信息的真实性。</p>
            
            <h3>3. 用户行为规范</h3>
            <p>用户在使用平台服务时，应遵守国家法律法规，不得发布违法、虚假信息。</p>
            
            <h3>4. 交易规则</h3>
            <p>买卖双方应诚信交易，如实描述商品信息，按时完成交易。</p>
            
            <h3>5. 平台责任</h3>
            <p>平台为用户提供信息发布和交易撮合服务，不参与具体交易过程。</p>
            
            <h3>6. 隐私保护</h3>
            <p>平台重视用户隐私保护，详见《隐私政策》。</p>
            
            <h3>7. 免责声明</h3>
            <p>因不可抗力导致的服务中断，平台不承担责任。</p>
            
            <h3>8. 协议修改</h3>
            <p>平台有权修改本协议，修改后的协议将在平台公布。</p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
