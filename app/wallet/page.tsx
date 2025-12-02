'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Wallet, ArrowUpRight, ArrowDownLeft, Clock, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function WalletPage() {
  const [balance] = useState(1280.50)
  
  const transactions = [
    { id: '1', type: 'income', amount: 299, desc: '出售 iPhone 14 Pro', time: '2024-12-01 14:30' },
    { id: '2', type: 'expense', amount: 89, desc: '购买 AirPods Pro', time: '2024-11-28 10:15' },
    { id: '3', type: 'income', amount: 450, desc: '出售 MacBook Pro', time: '2024-11-25 16:45' },
    { id: '4', type: 'income', amount: 120, desc: '出售 书籍', time: '2024-11-20 09:30' },
    { id: '5', type: 'expense', amount: 50, desc: '购买 运动装备', time: '2024-11-18 11:20' },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">我的钱包</h1>
        </div>
      </header>

      <main className="container py-6 max-w-2xl space-y-6">
        {/* 余额卡片 */}
        <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="h-6 w-6" />
              <span className="text-white/80">账户余额</span>
            </div>
            <div className="text-4xl font-bold mb-6">
              ¥{balance.toFixed(2)}
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1 bg-white/20 hover:bg-white/30 text-white border-0">
                <ArrowUpRight className="h-4 w-4 mr-2" />
                提现
              </Button>
              <Button variant="secondary" className="flex-1 bg-white/20 hover:bg-white/30 text-white border-0">
                <ArrowDownLeft className="h-4 w-4 mr-2" />
                充值
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 快捷入口 */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">¥869</div>
              <div className="text-sm text-muted-foreground">本月收入</div>
            </CardContent>
          </Card>
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-500">¥139</div>
              <div className="text-sm text-muted-foreground">本月支出</div>
            </CardContent>
          </Card>
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold">12</div>
              <div className="text-sm text-muted-foreground">交易笔数</div>
            </CardContent>
          </Card>
        </div>

        {/* 交易记录 */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>交易记录</CardTitle>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                全部 <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">全部</TabsTrigger>
                <TabsTrigger value="income">收入</TabsTrigger>
                <TabsTrigger value="expense">支出</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-3">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        tx.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'
                      }`}>
                        {tx.type === 'income' ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="font-medium">{tx.desc}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {tx.time}
                        </div>
                      </div>
                    </div>
                    <div className={`font-bold ${tx.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                      {tx.type === 'income' ? '+' : '-'}¥{tx.amount}
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="income" className="space-y-3">
                {transactions.filter(tx => tx.type === 'income').map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full flex items-center justify-center bg-green-100 text-green-600">
                        <ArrowDownLeft className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">{tx.desc}</div>
                        <div className="text-sm text-muted-foreground">{tx.time}</div>
                      </div>
                    </div>
                    <div className="font-bold text-green-600">+¥{tx.amount}</div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="expense" className="space-y-3">
                {transactions.filter(tx => tx.type === 'expense').map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full flex items-center justify-center bg-red-100 text-red-500">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">{tx.desc}</div>
                        <div className="text-sm text-muted-foreground">{tx.time}</div>
                      </div>
                    </div>
                    <div className="font-bold text-red-500">-¥{tx.amount}</div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
