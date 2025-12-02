'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Grid3x3, List, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/product-card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function SellerProductsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')

  // Mock seller data
  const seller = {
    id: resolvedParams.id,
    name: '张小雨',
    avatar: '/asian-female-avatar.png',
    totalProducts: 12,
  }

  // Mock products
  const products = Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1),
    title: `商品 ${i + 1}`,
    price: 1000 + i * 500,
    originalPrice: i % 2 === 0 ? 2000 + i * 500 : undefined,
    image: '/placeholder.svg',
    condition: ['全新', '99新', '95新', '9成新'][i % 4],
    location: '北京·海淀区',
    views: 100 + i * 20,
    seller: { name: seller.name, rating: 4.8, avatar: seller.avatar },
  }))

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href={`/seller/${seller.id}`}>
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <Avatar className="h-8 w-8">
            <AvatarImage src={seller.avatar} />
            <AvatarFallback>{seller.name[0]}</AvatarFallback>
          </Avatar>
          <h1 className="text-lg font-semibold">{seller.name}的商品</h1>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* 工具栏 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">共</span>
            <span className="font-bold text-blue-600">{seller.totalProducts}</span>
            <span className="text-muted-foreground">件商品</span>
          </div>

          <div className="flex items-center gap-3">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">最新发布</SelectItem>
                <SelectItem value="price_asc">价格从低到高</SelectItem>
                <SelectItem value="price_desc">价格从高到低</SelectItem>
                <SelectItem value="views">浏览最多</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-1 border rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewMode('grid')}
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* 商品列表 */}
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
          : 'space-y-4'
        }>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  )
}
