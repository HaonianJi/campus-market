'use client'

import { use } from 'react'
import Link from 'next/link'
import { ChevronLeft, MapPin, Star, Package, ShoppingBag, MessageSquare, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ProductCard } from '@/components/product-card'

export default function SellerPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)

  // Mock seller data
  const seller = {
    id: resolvedParams.id,
    name: '张小雨',
    avatar: '/asian-female-avatar.png',
    bio: '喜欢摄影，出售闲置相机和镜头。所有商品都是自用，成色保证，支持验货。',
    location: '北京·海淀区',
    verified: true,
    rating: 4.8,
    totalSales: 45,
    totalProducts: 12,
    responseRate: 98,
    responseTime: '1小时内',
    joinDate: '2023-09-15',
  }

  // Mock products
  const products = [
    { id: '1', title: '索尼A7M3微单相机', price: 9000, originalPrice: 15000, image: '/sony-a7iii.png', condition: '95新', location: '北京·海淀区', views: 234, seller: { name: seller.name, rating: seller.rating, avatar: seller.avatar } },
    { id: '2', title: '索尼FE 24-70mm镜头', price: 5500, originalPrice: 8000, image: '/sony-lens.jpg', condition: '99新', location: '北京·海淀区', views: 156, seller: { name: seller.name, rating: seller.rating, avatar: seller.avatar } },
    { id: '3', title: '曼富图三脚架', price: 800, originalPrice: 1500, image: '/tripod.jpg', condition: '9成新', location: '北京·海淀区', views: 89, seller: { name: seller.name, rating: seller.rating, avatar: seller.avatar } },
    { id: '4', title: '相机包', price: 200, image: '/camera-bag.jpg', condition: '95新', location: '北京·海淀区', views: 45, seller: { name: seller.name, rating: seller.rating, avatar: seller.avatar } },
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
          <h1 className="text-xl font-bold">卖家主页</h1>
        </div>
      </header>

      <main className="container py-8 max-w-5xl space-y-8">
        {/* 卖家信息 */}
        <Card>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar className="h-24 w-24 ring-4 ring-border/50">
                <AvatarImage src={seller.avatar} />
                <AvatarFallback className="text-3xl">{seller.name[0]}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold">{seller.name}</h2>
                    {seller.verified && (
                      <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                        <Shield className="h-3 w-3 mr-1" />
                        校园认证
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{seller.location}</span>
                    <span>·</span>
                    <span>加入于 {seller.joinDate}</span>
                  </div>
                </div>

                <p className="text-muted-foreground">{seller.bio}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold text-blue-600">{seller.rating}</div>
                    <div className="text-sm text-muted-foreground">信誉评分</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold">{seller.totalSales}</div>
                    <div className="text-sm text-muted-foreground">成交次数</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold">{seller.responseRate}%</div>
                    <div className="text-sm text-muted-foreground">好评率</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <div className="text-sm font-bold">{seller.responseTime}</div>
                    <div className="text-sm text-muted-foreground">响应速度</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    发送消息
                  </Button>
                  <Button variant="outline" className="flex-1" asChild>
                    <Link href={`/seller/${seller.id}/products`}>
                      <Package className="h-4 w-4 mr-2" />
                      全部商品
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 在售商品 */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">在售商品</h3>
            <Link href={`/seller/${seller.id}/products`}>
              <Button variant="ghost">
                查看全部 ({seller.totalProducts})
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
