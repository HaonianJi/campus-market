'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Sparkles, Search, TrendingUp, DollarSign, Star, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/product-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function AIScannerPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)

  // Mock AI推荐结果
  const aiRecommendations = {
    hotDeals: [
      { id: '1', title: 'iPhone 14 Pro 256GB', price: 5500, originalPrice: 8000, image: '/iphone.jpg', condition: '95新', location: '北京·海淀区', views: 234, seller: { name: '张三', rating: 4.8, avatar: '/avatar1.jpg' }, aiScore: 95, aiReason: '价格比市场价低30%，卖家信誉好' },
      { id: '2', title: 'MacBook Pro M2', price: 9800, originalPrice: 14000, image: '/macbook.jpg', condition: '99新', location: '上海·徐汇区', views: 456, seller: { name: '李四', rating: 4.9, avatar: '/avatar2.jpg' }, aiScore: 92, aiReason: '几乎全新，配件齐全，性价比高' },
    ],
    trending: [
      { id: '3', title: 'AirPods Pro 2', price: 1200, originalPrice: 1800, image: '/airpods.jpg', condition: '99新', location: '广州·天河区', views: 789, seller: { name: '王五', rating: 4.7, avatar: '/avatar3.jpg' }, aiScore: 88, aiReason: '热门商品，成色好，价格合理' },
    ],
    undervalued: [
      { id: '4', title: '索尼相机镜头', price: 2500, originalPrice: 5000, image: '/lens.jpg', condition: '9成新', location: '深圳·南山区', views: 123, seller: { name: '赵六', rating: 5.0, avatar: '/avatar4.jpg' }, aiScore: 90, aiReason: '专业镜头，价格远低于市场价' },
    ],
  }

  const handleAISearch = async () => {
    if (!searchQuery.trim()) return
    setLoading(true)
    console.log('[AI Scanner] Searching:', searchQuery)
    // TODO: 调用AI API分析商品
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <h1 className="text-xl font-bold">AI扫货助手</h1>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* AI搜索 */}
        <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="h-6 w-6 text-purple-600" />
              <div>
                <h3 className="font-bold text-lg">AI智能扫货</h3>
                <p className="text-sm text-muted-foreground">让AI帮你发现超值好货</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="输入你想要的商品，如：iPhone、相机、笔记本..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAISearch()}
                className="flex-1"
              />
              <Button onClick={handleAISearch} disabled={loading} className="bg-purple-600 hover:bg-purple-700">
                {loading ? '分析中...' : 'AI搜索'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI推荐 */}
        <Tabs defaultValue="hotDeals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="hotDeals" className="gap-2">
              <DollarSign className="h-4 w-4" />
              超值好货
            </TabsTrigger>
            <TabsTrigger value="trending" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              热门推荐
            </TabsTrigger>
            <TabsTrigger value="undervalued" className="gap-2">
              <Zap className="h-4 w-4" />
              低估商品
            </TabsTrigger>
          </TabsList>

          <TabsContent value="hotDeals" className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="h-5 w-5 text-green-600" />
              <h3 className="font-bold text-lg">AI发现的超值好货</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {aiRecommendations.hotDeals.map((product) => (
                <div key={product.id} className="relative">
                  <Badge className="absolute top-2 left-2 z-10 bg-green-600">
                    <Star className="h-3 w-3 mr-1" />
                    AI推荐 {product.aiScore}分
                  </Badge>
                  <ProductCard product={product} />
                  <div className="mt-2 p-2 rounded-lg bg-green-50 border border-green-200">
                    <p className="text-xs text-green-800">
                      <Sparkles className="h-3 w-3 inline mr-1" />
                      {product.aiReason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trending" className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              <h3 className="font-bold text-lg">热门趋势商品</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {aiRecommendations.trending.map((product) => (
                <div key={product.id} className="relative">
                  <Badge className="absolute top-2 left-2 z-10 bg-orange-600">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    热门 {product.aiScore}分
                  </Badge>
                  <ProductCard product={product} />
                  <div className="mt-2 p-2 rounded-lg bg-orange-50 border border-orange-200">
                    <p className="text-xs text-orange-800">
                      <Sparkles className="h-3 w-3 inline mr-1" />
                      {product.aiReason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="undervalued" className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-5 w-5 text-purple-600" />
              <h3 className="font-bold text-lg">被低估的宝藏</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {aiRecommendations.undervalued.map((product) => (
                <div key={product.id} className="relative">
                  <Badge className="absolute top-2 left-2 z-10 bg-purple-600">
                    <Zap className="h-3 w-3 mr-1" />
                    潜力 {product.aiScore}分
                  </Badge>
                  <ProductCard product={product} />
                  <div className="mt-2 p-2 rounded-lg bg-purple-50 border border-purple-200">
                    <p className="text-xs text-purple-800">
                      <Sparkles className="h-3 w-3 inline mr-1" />
                      {product.aiReason}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
