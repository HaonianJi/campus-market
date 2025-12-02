'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Settings, Heart, ShoppingBag, Package, MessageSquare, Star, TrendingUp, Award, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProductCard } from '@/components/product-card'

export default function ProfilePage() {
  const user = {
    name: '张小雨',
    avatar: '/asian-female-avatar.png',
    verified: true,
    rating: 4.9,
    totalSales: 28,
    totalPurchases: 15,
    memberSince: '2023年3月',
    bio: '热爱摄影的二手数码爱好者，诚信交易',
  }

  const stats = [
    { label: '待付款', value: 2, icon: ShoppingBag, link: '/orders?status=pending' },
    { label: '待发货', value: 1, icon: Package, link: '/orders?status=processing' },
    { label: '待收货', value: 3, icon: Package, link: '/orders?status=shipped' },
    { label: '待评价', value: 1, icon: Star, link: '/orders?status=completed' },
  ]

  const myProducts = [
    {
      id: '2',
      title: '索尼A7M3微单相机',
      price: 8800,
      originalPrice: 15000,
      image: '/sony-a7iii.png',
      location: '上海·浦东新区',
      condition: '95新',
      views: 856,
      status: 'active',
      seller: {
        name: '张小雨',
        rating: 4.8,
        avatar: '/asian-female-avatar.png'
      }
    },
    {
      id: '10',
      title: '佳能镜头 EF 24-70mm',
      price: 3999,
      originalPrice: 8000,
      image: '/canon-lens.jpg',
      location: '上海·浦东新区',
      condition: '9成新',
      views: 432,
      status: 'active',
      seller: {
        name: '张小雨',
        rating: 4.8,
        avatar: '/asian-female-avatar.png'
      }
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 pb-20">
      <header className="border-b border-border/50 glass-effect sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">个人中心</h1>
          <Link href="/settings">
            <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="container py-6 max-w-4xl space-y-6">
        <Card className="border-border/50 shadow-apple-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 pointer-events-none" />
          <CardContent className="p-8 relative">
            <div className="flex items-start gap-6">
              <div className="relative">
                <Avatar className="h-28 w-28 ring-4 ring-background shadow-apple-lg">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-secondary ring-4 ring-background" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-3xl font-bold tracking-tight">{user.name}</h2>
                  {user.verified && (
                    <Badge variant="secondary" className="gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border-primary/20">
                      <Shield className="h-3.5 w-3.5" />
                      校园认证
                    </Badge>
                  )}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">{user.bio}</p>

                <div className="grid grid-cols-4 gap-6 mb-6 p-4 rounded-2xl bg-muted/50">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">{user.rating}</div>
                    <div className="text-sm text-muted-foreground">信誉评分</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">{user.totalSales}</div>
                    <div className="text-sm text-muted-foreground">卖出商品</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">{user.totalPurchases}</div>
                    <div className="text-sm text-muted-foreground">买入商品</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-1">加入时间</div>
                    <div className="text-sm text-muted-foreground">{user.memberSince}</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link href="/profile/edit">
                    <Button className="rounded-full px-8 transition-apple hover:shadow-apple-lg active-press">
                      编辑资料
                    </Button>
                  </Link>
                  <Link href="/my-products">
                    <Button variant="outline" className="rounded-full px-8 transition-apple hover:shadow-apple active-press">
                      我的商品
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-apple">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold tracking-tight">我的订单</h3>
              <Link href="/orders">
                <Button variant="ghost" size="sm" className="rounded-full transition-apple hover:bg-muted/80 active-press" onClick={() => console.log('[v0] View all orders clicked')}>
                  查看全部
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Link key={stat.label} href={stat.link} onClick={() => console.log('[v0] Order status clicked:', stat.label)}>
                  <div className="flex flex-col items-center gap-3 p-5 rounded-2xl transition-apple hover:bg-gradient-to-br hover:from-primary/5 hover:to-primary/10 hover:shadow-apple active-press border border-transparent hover:border-primary/20">
                    <div className="relative">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                      {stat.value > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs rounded-full">
                          {stat.value}
                        </Badge>
                      )}
                    </div>
                    <span className="text-sm font-medium">{stat.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-apple">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 tracking-tight">常用功能</h3>
            
            <div className="grid grid-cols-2 gap-3">
              {[
                { href: '/favorites', icon: Heart, label: '我的收藏' },
                { href: '/messages', icon: MessageSquare, label: '聊天消息' },
                { href: '/my-products', icon: Package, label: '我的发布' },
                { href: '/wallet', icon: TrendingUp, label: '我的钱包' },
              ].map((action) => (
                <Link key={action.href} href={action.href}>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start gap-3 h-14 rounded-2xl transition-apple hover:bg-gradient-to-br hover:from-primary/5 hover:to-primary/10 hover:border-primary/20 hover:shadow-apple active-press"
                    onClick={() => console.log('[v0] Quick action clicked:', action.label)}
                  >
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <action.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium">{action.label}</span>
                  </Button>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* My Products */}
        <Card>
          <CardContent className="p-6">
            <Tabs defaultValue="selling">
              <div className="flex items-center justify-between mb-4">
                <TabsList>
                  <TabsTrigger value="selling">在售中</TabsTrigger>
                  <TabsTrigger value="sold">已售出</TabsTrigger>
                  <TabsTrigger value="draft">草稿箱</TabsTrigger>
                </TabsList>

                <Link href="/post">
                  <Button size="sm">
                    发布新商品
                  </Button>
                </Link>
              </div>

              <TabsContent value="selling" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  {myProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="sold">
                <div className="text-center py-12 text-muted-foreground">
                  暂无已售出商品
                </div>
              </TabsContent>

              <TabsContent value="draft">
                <div className="text-center py-12 text-muted-foreground">
                  暂无草稿
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
        <div className="grid grid-cols-5 h-16">
          <Link href="/" className="flex flex-col items-center justify-center gap-1 text-muted-foreground">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-xs">首页</span>
          </Link>
          
          <Link href="/browse" className="flex flex-col items-center justify-center gap-1 text-muted-foreground">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span className="text-xs">分类</span>
          </Link>
          
          <Link href="/post" className="flex flex-col items-center justify-center -mt-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="text-xs text-muted-foreground mt-1">发布</span>
          </Link>
          
          <Link href="/messages" className="flex flex-col items-center justify-center gap-1 text-muted-foreground relative">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="absolute top-1 right-6 h-4 w-4 rounded-full bg-destructive text-xs text-destructive-foreground flex items-center justify-center">
              3
            </span>
            <span className="text-xs">消息</span>
          </Link>
          
          <Link href="/profile" className="flex flex-col items-center justify-center gap-1 text-primary">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs font-medium">我的</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
