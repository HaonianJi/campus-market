'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">隐私政策</h1>
        </div>
      </header>

      <main className="container py-8 max-w-3xl">
        <Card>
          <CardContent className="p-6 prose prose-slate max-w-none">
            <h2>隐私政策</h2>
            <p className="text-muted-foreground">更新日期：2024年12月1日</p>
            
            <h3>1. 信息收集</h3>
            <p>我们收集您的学号、邮箱、昵称等注册信息，以及您发布的商品信息。</p>
            
            <h3>2. 信息使用</h3>
            <p>收集的信息用于：提供服务、身份验证、交易安全、平台改进。</p>
            
            <h3>3. 信息存储</h3>
            <p>您的信息存储在安全的服务器上，我们采取严格的安全措施保护数据。</p>
            
            <h3>4. 信息共享</h3>
            <p>未经您同意，我们不会向第三方共享您的个人信息，法律要求除外。</p>
            
            <h3>5. Cookie使用</h3>
            <p>我们使用Cookie改善用户体验，您可以在浏览器中禁用Cookie。</p>
            
            <h3>6. 信息安全</h3>
            <p>我们使用加密技术保护您的敏感信息，如密码和支付信息。</p>
            
            <h3>7. 用户权利</h3>
            <p>您有权访问、更正、删除您的个人信息。</p>
            
            <h3>8. 联系我们</h3>
            <p>如有隐私相关问题，请联系：privacy@campus-market.com</p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
