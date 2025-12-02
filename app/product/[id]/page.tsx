'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, Share2, MoreVertical, MapPin, Eye, Clock, Heart, MessageSquare, ShoppingBag, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ProductCard } from '@/components/product-card'

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [isFavorited, setIsFavorited] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [showImageViewer, setShowImageViewer] = useState(false)

  const handleFavorite = () => {
    setIsFavorited(!isFavorited)
    console.log('[ProductDetail] Favorited:', !isFavorited)
  }

  // Mock product data
  const product = {
    id: resolvedParams.id,
    title: '索尼A7M3微单相机 全画幅 95新 配件齐全',
    price: 9000,
    originalPrice: 15000,
    images: [
      '/sony-a7iii-camera-front.jpg',
      '/sony-a7iii-camera-back.jpg',
      '/sony-a7iii-camera-side.jpg',
      '/sony-a7iii-camera-accessories.jpg',
    ],
    condition: '95新',
    location: '北京市·海淀区',
    views: 2345,
    publishedAt: '2天前',
    description: `功能完好，成色95新，附送相机包、备用电池

✓ 快门次数约5000次(低快门)
✓ 电池健康度85%(官方检测)
✓ 配件齐全: 充电器、数据线、说明书、原装盒
✓ 赠送: 64GB SD卡 + 相机包 + UV镜

📦 包装情况: 原装包装盒完好，配件未拆封
🚫 出售原因: 升级全画幅，闲置转让

💡 支持当面验货，微信视频看货`,
    tags: ['支持议价', '可面交', '包邮', '支持验货'],
    seller: {
      id: '2',
      name: '张小雨',
      avatar: '/asian-female-avatar.png',
      rating: 4.9,
      totalSales: 15,
      responseRate: 98,
      responseTime: '平均5分钟',
      shippingSpeed: 5,
      verified: true,
      otherProducts: 3
    }
  }

  const relatedProducts = [
    {
      id: '10',
      title: '佳能5D Mark IV',
      price: 8999,
      originalPrice: 18000,
      image: '/canon-5d-mark-iv.jpg',
      location: '上海·徐汇区',
      condition: '9成新',
      views: 1543,
      seller: {
        name: '李摄影',
        rating: 4.8,
        avatar: '/asian-male-photographer-avatar.jpg'
      }
    },
    {
      id: '11',
      title: '尼康Z6II微单',
      price: 9500,
      originalPrice: 14000,
      image: '/nikon-z6ii.jpg',
      location: '广州·天河区',
      condition: '95新',
      views: 1876,
      seller: {
        name: '王先生',
        rating: 4.9,
        avatar: '/asian-businessman-avatar.jpg'
      }
    },
    {
      id: '12',
      title: '富士XT4',
      price: 6800,
      originalPrice: 10000,
      image: '/placeholder.svg?height=300&width=300',
      location: '深圳·南山区',
      condition: '9成新',
      views: 987,
      seller: {
        name: '赵小姐',
        rating: 4.7,
        avatar: '/asian-woman-avatar.png'
      }
    },
    {
      id: '13',
      title: '索尼镜头套装',
      price: 2999,
      originalPrice: 5000,
      image: '/placeholder.svg?height=300&width=300',
      location: '杭州·西湖区',
      condition: '95新',
      views: 654,
      seller: {
        name: '陈先生',
        rating: 5.0,
        avatar: '/asian-male-avatar.png'
      }
    }
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 w-full glass-effect border-b border-border/50">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full transition-apple hover:bg-muted/50 active-press">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full transition-apple hover:bg-muted/50 active-press">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full transition-apple hover:bg-muted/50 active-press">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl overflow-hidden bg-muted/30 shadow-apple-lg">
              <div 
                className="aspect-square relative bg-gradient-to-br from-muted/50 to-muted/30 cursor-pointer"
                onClick={() => setShowImageViewer(true)}
              >
                <Image
                  src={product.images[selectedImageIndex] || "/placeholder.svg"}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-3 p-4 bg-background/50 backdrop-blur-sm">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square relative rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index 
                        ? 'border-blue-500 shadow-lg scale-105' 
                        : 'border-border hover:border-blue-300'
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`Product image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
              <div className="p-4 bg-background/50 backdrop-blur-sm text-center">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full transition-apple active-press"
                  onClick={() => setShowImageViewer(true)}
                >
                  查看大图
                </Button>
              </div>
            </div>

            <Card className="shadow-apple border-border/50">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h1 className="text-3xl font-bold flex-1 text-balance tracking-tight leading-tight">
                    {product.title}
                  </h1>
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full transition-apple hover:bg-muted/50 active-press">
                    <Heart className="h-5 w-5" />
                  </Button>
                </div>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-5xl font-bold text-primary tracking-tight">
                    ¥{product.price.toLocaleString()}
                  </span>
                  <span className="text-xl text-muted-foreground line-through">
                    原价: ¥{product.originalPrice?.toLocaleString()}
                  </span>
                  <Badge variant="destructive" className="text-sm rounded-full shadow-apple">
                    省{((product.originalPrice! - product.price) / 1000).toFixed(1)}k
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="rounded-full bg-muted/50 px-3 py-1">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Separator className="my-6 bg-border/50" />

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted/50">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="text-muted-foreground">{product.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted/50">
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="text-muted-foreground">{product.views}次浏览</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted/50">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="text-muted-foreground">{product.publishedAt}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-apple border-border/50">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 tracking-tight">商品描述</h2>
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-foreground leading-relaxed bg-muted/30 rounded-2xl p-4">
                    {product.description}
                  </pre>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-apple border-border/50">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-6 tracking-tight">交易保障</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-apple">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold tracking-tight">平台担保交易</div>
                      <div className="text-sm text-muted-foreground">资金安全有保障</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent shadow-apple">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold tracking-tight">7天无理由退货</div>
                      <div className="text-sm text-muted-foreground">不满意可退换</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-apple">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold tracking-tight">假一赔三</div>
                      <div className="text-sm text-muted-foreground">品质有保证</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent shadow-apple">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold tracking-tight">包邮险</div>
                      <div className="text-sm text-muted-foreground">运费有保障</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Seller Info */}
          <div className="space-y-6">
            <Card className="sticky top-20 shadow-apple-lg border-border/50">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 tracking-tight">卖家信息</h2>
                
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-16 w-16 ring-2 ring-border/50 shadow-apple">
                    <AvatarImage src={product.seller.avatar || "/placeholder.svg"} alt={product.seller.name} />
                    <AvatarFallback>{product.seller.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold tracking-tight">{product.seller.name}</span>
                      {product.seller.verified && (
                        <Badge variant="secondary" className="text-xs rounded-full bg-primary/10 text-primary gap-1">
                          <Shield className="h-3 w-3" />
                          校园认证
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">个人卖家</div>
                  </div>
                </div>

                <div className="space-y-4 mb-6 p-4 rounded-2xl bg-muted/30">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">信誉评分</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold tracking-tight">{product.seller.rating}</span>
                      <span className="text-primary">★★★★★</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">成交次数</span>
                    <span className="font-bold tracking-tight">{product.seller.totalSales}笔</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">好评率</span>
                    <span className="font-bold tracking-tight">{product.seller.responseRate}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">响应速度</span>
                    <span className="font-bold tracking-tight">{product.seller.responseTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">发货速度</span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">{'★'.repeat(product.seller.shippingSpeed)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button variant="outline" className="w-full rounded-full transition-apple hover:bg-muted/50 active-press" asChild>
                    <Link href={`/seller/${product.seller.id}`}>
                      查看主页
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full rounded-full transition-apple hover:bg-muted/50 active-press" asChild>
                    <Link href={`/seller/${product.seller.id}/products`}>
                      TA的其他商品 ({product.seller.otherProducts})
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight">猜你喜欢</h2>
            <Button variant="ghost" className="rounded-full transition-apple hover:bg-muted/50 active-press">
              换一换
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 glass-effect shadow-apple-xl">
        <div className="container flex items-center justify-between h-16 gap-3">
          <Link href="/messages" className="flex-1">
            <Button variant="outline" size="lg" className="w-full rounded-full transition-apple hover:bg-muted/50 active-press h-11">
              <MessageSquare className="mr-2 h-5 w-5" />
              <span className="font-medium tracking-tight">联系卖家</span>
            </Button>
          </Link>
          <Button 
            variant="outline" 
            size="lg" 
            className="flex-1 rounded-full transition-apple hover:bg-muted/50 active-press h-11"
            onClick={handleFavorite}
          >
            <Heart className={`mr-2 h-5 w-5 ${isFavorited ? 'fill-current text-destructive' : ''}`} />
            <span className="font-medium tracking-tight">{isFavorited ? '已收藏' : '收藏'}(125)</span>
          </Button>
          <Link href={`/product/${product.id}/order`} className="flex-1">
            <Button size="lg" className="w-full rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press h-11">
              <ShoppingBag className="mr-2 h-5 w-5" />
              <span className="font-medium tracking-tight">我想要</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* 图片查看器 */}
      {showImageViewer && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setShowImageViewer(false)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-white/70 transition-colors"
            onClick={() => setShowImageViewer(false)}
          >
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="relative w-full h-full max-w-5xl max-h-[90vh] p-8" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full h-full">
              <Image
                src={product.images[selectedImageIndex] || "/placeholder.svg"}
                alt={product.title}
                fill
                className="object-contain"
              />
            </div>
            
            {/* 缩略图导航 */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-black/50 backdrop-blur-sm p-2 rounded-full">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    selectedImageIndex === index 
                      ? 'bg-white w-6' 
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            
            {/* 左右箭头 */}
            {selectedImageIndex > 0 && (
              <button
                onClick={() => setSelectedImageIndex(selectedImageIndex - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors flex items-center justify-center"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            {selectedImageIndex < product.images.length - 1 && (
              <button
                onClick={() => setSelectedImageIndex(selectedImageIndex + 1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors flex items-center justify-center"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
