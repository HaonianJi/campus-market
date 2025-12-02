'use client'

import Link from 'next/link'
import { ChevronLeft, Package, TrendingUp, Star, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function MerchantCenterPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">商家中心</h1>
        </div>
      </header>

      <main className="container py-8 max-w-4xl space-y-6">
        {/* 数据概览 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">128</p>
              <p className="text-sm text-muted-foreground">在售商品</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-600">56</p>
              <p className="text-sm text-muted-foreground">成交订单</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-orange-600">¥8,520</p>
              <p className="text-sm text-muted-foreground">总收入</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-purple-600">4.9</p>
              <p className="text-sm text-muted-foreground">评分</p>
            </CardContent>
          </Card>
        </div>

        {/* 功能入口 */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/my-products">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <Package className="h-10 w-10 text-blue-500" />
                <div>
                  <h3 className="font-semibold">商品管理</h3>
                  <p className="text-sm text-muted-foreground">管理在售商品</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/orders">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <TrendingUp className="h-10 w-10 text-green-500" />
                <div>
                  <h3 className="font-semibold">订单管理</h3>
                  <p className="text-sm text-muted-foreground">处理订单</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <Star className="h-10 w-10 text-yellow-500" />
              <div>
                <h3 className="font-semibold">评价管理</h3>
                <p className="text-sm text-muted-foreground">查看买家评价</p>
              </div>
            </CardContent>
          </Card>
          
          <Link href="/settings">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <Settings className="h-10 w-10 text-slate-500" />
                <div>
                  <h3 className="font-semibold">店铺设置</h3>
                  <p className="text-sm text-muted-foreground">编辑店铺信息</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  )
}
