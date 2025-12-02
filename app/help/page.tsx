'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight, ShoppingBag, Tag, Shield, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function HelpPage() {
  const helpCategories = [
    { icon: ShoppingBag, title: '购买帮助', desc: '如何购买商品', href: '/help/buy', color: 'text-blue-500' },
    { icon: Tag, title: '发布帮助', desc: '如何发布商品', href: '/help/sell', color: 'text-green-500' },
    { icon: Shield, title: '安全交易', desc: '交易安全指南', href: '/help/safety', color: 'text-orange-500' },
    { icon: MessageCircle, title: '常见问题', desc: 'FAQ问答', href: '/help/faq', color: 'text-purple-500' },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">帮助中心</h1>
        </div>
      </header>

      <main className="container py-8 max-w-2xl space-y-6">
        <div className="grid gap-4">
          {helpCategories.map((item) => (
            <Link key={item.href} href={item.href}>
              <Card className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-xl bg-muted flex items-center justify-center ${item.color}`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <Card>
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold mb-2">还有问题？</h3>
            <p className="text-sm text-muted-foreground mb-4">联系客服获取帮助</p>
            <Button>联系客服</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
