'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProductCard } from '@/components/product-card'

export default function MyProductsPage() {
  const [activeTab, setActiveTab] = useState('selling')

  const sellingProducts = [
    {
      id: '2',
      title: '索尼A7M3微单相机',
      price: 8800,
      originalPrice: 15000,
      image: '/sony-a7iii.png',
      location: '上海·浦东新区',
      condition: '95新',
      views: 856,
      seller: { name: '张小雨', rating: 4.8, avatar: '/asian-female-avatar.png' }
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
      seller: { name: '张小雨', rating: 4.8, avatar: '/asian-female-avatar.png' }
    }
  ]

  const soldProducts = [
    {
      id: '15',
      title: 'iPhone 13 Pro 128GB',
      price: 4500,
      originalPrice: 7999,
      image: '/iphone-13-pro.jpg',
      location: '上海·浦东新区',
      condition: '9成新',
      views: 1234,
      seller: { name: '张小雨', rating: 4.8, avatar: '/asian-female-avatar.png' }
    }
  ]

  const draftProducts: any[] = []

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold tracking-tight">我的商品</h1>
          </div>
          <Link href="/post">
            <Button size="sm" className="rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press">
              <Plus className="h-4 w-4 mr-2" />
              发布新商品
            </Button>
          </Link>
        </div>
      </header>

      <main className="container py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="selling">在售中 ({sellingProducts.length})</TabsTrigger>
            <TabsTrigger value="sold">已售出 ({soldProducts.length})</TabsTrigger>
            <TabsTrigger value="draft">草稿箱 ({draftProducts.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="selling">
            {sellingProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sellingProducts.map((product) => (
                  <div key={product.id} className="relative group">
                    <ProductCard product={product} />
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/post?edit=${product.id}`}>
                        <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full shadow-apple">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full shadow-apple">
                        <EyeOff className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="destructive" className="h-8 w-8 rounded-full shadow-apple">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-xl font-semibold mb-2">还没有在售商品</h3>
                <p className="text-muted-foreground mb-6">发布您的第一件商品吧</p>
                <Link href="/post">
                  <Button className="rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press">
                    <Plus className="h-4 w-4 mr-2" />
                    发布商品
                  </Button>
                </Link>
              </div>
            )}
          </TabsContent>

          <TabsContent value="sold">
            {soldProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {soldProducts.map((product) => (
                  <div key={product.id} className="relative">
                    <ProductCard product={product} />
                    <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">已售出</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-semibold mb-2">还没有售出商品</h3>
                <p className="text-muted-foreground">继续努力，相信很快就会有成交</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="draft">
            {draftProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {draftProducts.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold mb-2">暂无草稿</h3>
                <p className="text-muted-foreground">发布商品时可以保存为草稿</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
