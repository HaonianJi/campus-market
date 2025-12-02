'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, SlidersHorizontal, Grid3x3, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { ProductCard } from '@/components/product-card'

export default function BrowsePage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [priceRange, setPriceRange] = useState([0, 20000])

  const products = [
    {
      id: '1',
      title: 'iPhone 14 Pro 256GB',
      price: 4999,
      originalPrice: 7999,
      image: '/iphone-14-pro-space-black.jpg',
      location: '北京·海淀区',
      condition: '9成新',
      views: 1234,
      seller: { name: '王先生', rating: 4.9, avatar: '/asian-male-avatar.png' }
    },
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
      id: '3',
      title: 'MacBook Pro M2 16寸',
      price: 12999,
      originalPrice: 19999,
      image: '/macbook-pro-laptop-silver.jpg',
      location: '深圳·南山区',
      condition: '全新',
      views: 2103,
      seller: { name: '李明', rating: 5.0, avatar: '/asian-businessman-avatar.jpg' }
    },
    {
      id: '4',
      title: '戴森吹风机HD08',
      price: 1299,
      originalPrice: 2990,
      image: '/dyson-hair-dryer-pink.jpg',
      location: '杭州·西湖区',
      condition: '9成新',
      views: 543,
      seller: { name: '陈小姐', rating: 4.7, avatar: '/asian-woman-avatar.png' }
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>

          <Input
            type="search"
            placeholder="搜索商品..."
            className="flex-1 max-w-2xl rounded-full bg-muted/50 border-muted transition-apple focus:bg-background"
            onChange={(e) => console.log('[v0] Search input:', e.target.value)}
          />

          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-full transition-apple hover:shadow-apple active-press" onClick={() => console.log('[v0] Filter button clicked')}>
                  <SlidersHorizontal className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[400px]">
                <SheetHeader>
                  <SheetTitle>筛选条件</SheetTitle>
                </SheetHeader>

                <div className="py-6 space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-4 block">价格区间</Label>
                    <Slider
                      value={priceRange}
                      onValueChange={(value) => {
                        console.log('[v0] Price range changed:', value)
                        setPriceRange(value)
                      }}
                      max={20000}
                      step={100}
                      className="mb-4"
                    />
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => {
                          console.log('[v0] Min price changed:', e.target.value)
                          setPriceRange([Number(e.target.value), priceRange[1]])
                        }}
                        className="flex-1 rounded-xl"
                      />
                      <span className="text-muted-foreground">-</span>
                      <Input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => {
                          console.log('[v0] Max price changed:', e.target.value)
                          setPriceRange([priceRange[0], Number(e.target.value)])
                        }}
                        className="flex-1 rounded-xl"
                      />
                    </div>
                  </div>

                  {/* Condition */}
                  <div>
                    <Label className="text-base font-semibold mb-3 block">商品成色</Label>
                    <div className="space-y-3">
                      {['全新', '95新', '9成新', '8成新', '7成新以下'].map((condition) => (
                        <div key={condition} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-apple">
                          <Checkbox id={condition} onCheckedChange={(checked) => console.log('[v0] Condition filter:', condition, checked)} />
                          <Label htmlFor={condition} className="font-normal flex-1 cursor-pointer">
                            {condition}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <Label className="text-base font-semibold mb-3 block">所在地区</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="选择城市" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部地区</SelectItem>
                        <SelectItem value="beijing">北京</SelectItem>
                        <SelectItem value="shanghai">上海</SelectItem>
                        <SelectItem value="guangzhou">广州</SelectItem>
                        <SelectItem value="shenzhen">深圳</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Transaction Type */}
                  <div>
                    <Label className="text-base font-semibold mb-3 block">交易方式</Label>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Checkbox id="shipping" defaultChecked />
                        <Label htmlFor="shipping" className="font-normal">
                          支持快递
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox id="meetup" />
                        <Label htmlFor="meetup" className="font-normal">
                          支持面交
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" className="flex-1 rounded-full transition-apple hover:shadow-apple active-press" onClick={() => console.log('[v0] Reset filters clicked')}>
                      重置
                    </Button>
                    <Button className="flex-1 rounded-full transition-apple hover:shadow-apple-lg active-press" onClick={() => console.log('[v0] Apply filters clicked')}>
                      应用筛选
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <div className="hidden md:flex items-center gap-1 border border-border/50 rounded-full p-1 bg-muted/30">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-8 w-8 rounded-full transition-apple active-press"
                onClick={() => {
                  console.log('[v0] View mode changed to grid')
                  setViewMode('grid')
                }}
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-8 w-8 rounded-full transition-apple active-press"
                onClick={() => {
                  console.log('[v0] View mode changed to list')
                  setViewMode('list')
                }}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-6">
        {/* Breadcrumb & Sort */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-muted-foreground">
            共找到 <span className="font-semibold text-foreground">1,234</span> 件商品
          </div>

          <Select defaultValue="recommended">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recommended">综合推荐</SelectItem>
              <SelectItem value="latest">最新发布</SelectItem>
              <SelectItem value="price-asc">价格从低到高</SelectItem>
              <SelectItem value="price-desc">价格从高到低</SelectItem>
              <SelectItem value="popular">最受欢迎</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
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
