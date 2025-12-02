'use client'

import Link from 'next/link'
import { ChevronLeft, Heart, Eye, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/product-card'

export default function ProductCardShowcasePage() {
  const sampleProduct = {
    id: '1',
    title: 'iPhone 14 Pro 256GB 深空黑',
    price: 6500,
    originalPrice: 8000,
    image: '/iphone-14-pro-space-black.jpg',
    condition: '95新',
    location: '北京·海淀区',
    views: 234,
    seller: {
      name: '张三',
      rating: 4.8,
      avatar: '/avatar.jpg',
    },
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/components-showcase">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">商品卡片 - 详细展示</h1>
        </div>
      </header>

      <main className="container py-8 max-w-6xl space-y-8">
        {/* 组件信息 */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">ProductCard 组件</h2>
            <p className="text-muted-foreground mb-4">
              核心业务组件，用于展示商品信息。在首页、浏览页、搜索结果等多处使用。
            </p>
            <div className="flex gap-2 flex-wrap">
              <Badge>components/product-card.tsx</Badge>
              <Badge variant="outline">业务组件</Badge>
              <Badge variant="outline">可复用</Badge>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="preview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="preview">实际预览</TabsTrigger>
            <TabsTrigger value="code">真实代码</TabsTrigger>
            <TabsTrigger value="design">设计逻辑</TabsTrigger>
            <TabsTrigger value="interaction">交互逻辑</TabsTrigger>
            <TabsTrigger value="colors">配色方案</TabsTrigger>
          </TabsList>

          {/* 实际预览 - 放在最前面 */}
          <TabsContent value="preview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>实际效果预览（可交互）</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <ProductCard product={sampleProduct} />
                  <ProductCard product={{...sampleProduct, id: '2', title: 'MacBook Pro M2 14寸', price: 12000, originalPrice: 16000}} />
                  <ProductCard product={{...sampleProduct, id: '3', title: 'AirPods Pro 2', price: 1200, condition: '99新'}} />
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-center">
                  悬停查看交互效果，点击收藏按钮测试功能
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 真实代码 */}
          <TabsContent value="code" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>真实代码（从 components/product-card.tsx 提取）</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">文件位置：</p>
                      <code className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">components/product-card.tsx:31-110</code>
                    </div>
                    <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-xs overflow-x-auto leading-relaxed">
{`export function ProductCard({ product }: ProductCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)

  return (
    <Card className="group overflow-hidden border-border/50 
      shadow-apple hover-lift transition-apple">
      
      <Link href={\`/product/\${product.id}\`}>
        <div className="relative aspect-square overflow-hidden bg-muted/50">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover transition-all duration-500 
              group-hover:scale-110"
          />
          
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-3 right-3 h-9 w-9 rounded-full 
              opacity-0 group-hover:opacity-100"
            onClick={(e) => {
              e.preventDefault()
              setIsFavorited(!isFavorited)
            }}
          >
            <Heart className={isFavorited && "fill-current"} />
          </Button>
        </div>
      </Link>

      <CardContent className="p-4">
        <h3 className="font-semibold mb-2 line-clamp-2 
          group-hover:text-primary">
          {product.title}
        </h3>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-2xl font-bold text-[#2563eb]">
            ¥{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">
              ¥{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary">{product.condition}</Badge>
          <div className="flex items-center gap-1 text-xs">
            <MapPin className="h-3 w-3" />
            {product.location}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-2">
            <Image src={product.seller.avatar} className="h-6 w-6 rounded-full" />
            <span className="text-sm">{product.seller.name}</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <Eye className="h-3 w-3" />
            {product.views}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}`}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 设计逻辑 */}
          <TabsContent value="design" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>设计逻辑</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">组件结构</h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-slate-50 border">
                      <p className="font-medium mb-2">1. 图片区域</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>• aspect-square 正方形比例</p>
                        <p>• 图片填充容器，object-cover裁剪</p>
                        <p>• hover时scale-110放大效果</p>
                        <p>• 右上角收藏按钮（悬停显示）</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border">
                      <p className="font-medium mb-2">2. 信息区域</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>• 标题：font-semibold，line-clamp-2限制2行</p>
                        <p>• 价格：text-2xl大字号，蓝色突出</p>
                        <p>• 原价：删除线，灰色</p>
                        <p>• 标签：成色badge</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border">
                      <p className="font-medium mb-2">3. 底部信息</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>• 位置：MapPin图标+文字</p>
                        <p>• 浏览量：Eye图标+数字</p>
                        <p>• 卖家：头像+昵称+评分</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">设计原则</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="font-medium mb-1">信息层次</p>
                      <p className="text-sm text-muted-foreground">图片 → 标题 → 价格 → 标签 → 卖家</p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <p className="font-medium mb-1">视觉焦点</p>
                      <p className="text-sm text-muted-foreground">价格用蓝色突出显示</p>
                    </div>
                    <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                      <p className="font-medium mb-1">空间利用</p>
                      <p className="text-sm text-muted-foreground">紧凑但不拥挤，留白适当</p>
                    </div>
                    <div className="p-4 rounded-lg bg-orange-50 border border-orange-200">
                      <p className="font-medium mb-1">一致性</p>
                      <p className="text-sm text-muted-foreground">所有卡片样式统一</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 交互逻辑 */}
          <TabsContent value="interaction" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>交互逻辑</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">交互行为</h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="font-medium mb-2">1. 整体点击</p>
                      <div className="text-sm space-y-1">
                        <p>• <strong>行为：</strong>点击卡片任意位置</p>
                        <p>• <strong>效果：</strong>跳转到商品详情页</p>
                        <p>• <strong>实现：</strong>Link包裹整个Card组件</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <p className="font-medium mb-2">2. 收藏按钮</p>
                      <div className="text-sm space-y-1">
                        <p>• <strong>行为：</strong>点击右上角心形图标</p>
                        <p>• <strong>效果：</strong>切换收藏状态，阻止卡片点击</p>
                        <p>• <strong>实现：</strong>e.preventDefault() + 状态管理</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                      <p className="font-medium mb-2">3. Hover效果</p>
                      <div className="text-sm space-y-1">
                        <p>• <strong>卡片：</strong>轻微上浮（-translate-y-1）</p>
                        <p>• <strong>图片：</strong>放大110%（scale-110）</p>
                        <p>• <strong>标题：</strong>变为蓝色</p>
                        <p>• <strong>收藏按钮：</strong>显示出来</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">状态管理</h3>
                  <div className="p-4 rounded-lg bg-slate-50 border">
                    <pre className="text-xs">
{`const [isFavorited, setIsFavorited] = useState(false)

const handleFavorite = (e: React.MouseEvent) => {
  e.preventDefault() // 阻止卡片点击
  e.stopPropagation() // 阻止事件冒泡
  setIsFavorited(!isFavorited)
  console.log('收藏状态:', !isFavorited)
}`}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 配色方案 */}
          <TabsContent value="colors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>配色方案</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">主要颜色</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg bg-blue-600 flex items-center justify-center">
                        <span className="text-white font-bold">¥6,500</span>
                      </div>
                      <p className="text-sm font-medium">价格 - blue-600</p>
                      <p className="text-xs text-muted-foreground">#2563EB</p>
                      <p className="text-xs">最醒目的元素</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg bg-white border-2 border-slate-200 flex items-center justify-center">
                        <span className="font-semibold">卡片背景</span>
                      </div>
                      <p className="text-sm font-medium">white</p>
                      <p className="text-xs text-muted-foreground">#FFFFFF</p>
                      <p className="text-xs">纯净背景</p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg bg-slate-100 flex items-center justify-center">
                        <span className="text-slate-600">95新</span>
                      </div>
                      <p className="text-sm font-medium">badge - slate-100</p>
                      <p className="text-xs text-muted-foreground">#F1F5F9</p>
                      <p className="text-xs">标签背景</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">状态颜色</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                        <Heart className="h-6 w-6 text-red-500 fill-red-500" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">已收藏</p>
                        <p className="text-sm text-muted-foreground">red-500 填充心形图标</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center">
                        <Heart className="h-6 w-6 text-slate-400" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">未收藏</p>
                        <p className="text-sm text-muted-foreground">slate-400 空心图标</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Hover状态</h3>
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <p className="text-sm mb-2">悬停时的颜色变化：</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>• 标题：text-slate-900 → text-blue-600</p>
                      <p>• 卡片：shadow-md → shadow-lg</p>
                      <p>• 图片：scale-100 → scale-110</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 交互逻辑 */}
          <TabsContent value="interaction" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>交互逻辑详解</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">点击事件处理</h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-slate-50 border">
                      <p className="font-medium mb-2">事件冒泡控制</p>
                      <pre className="text-xs bg-slate-900 text-slate-100 p-3 rounded mt-2 overflow-x-auto">
{`// 收藏按钮点击
const handleFavorite = (e: React.MouseEvent) => {
  e.preventDefault()      // 阻止Link跳转
  e.stopPropagation()     // 阻止事件冒泡
  setIsFavorited(!isFavorited)
}

// 整体卡片点击
<Link href="/product/1">  // 跳转到详情页
  <Card>...</Card>
</Link>`}
                      </pre>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">动画效果</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="font-medium mb-2">图片缩放</p>
                      <p className="text-sm text-muted-foreground">
                        transition-transform + group-hover:scale-110
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <p className="font-medium mb-2">卡片上浮</p>
                      <p className="text-sm text-muted-foreground">
                        hover:-translate-y-1 + transition-all
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                      <p className="font-medium mb-2">阴影变化</p>
                      <p className="text-sm text-muted-foreground">
                        shadow-md → shadow-lg
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-orange-50 border border-orange-200">
                      <p className="font-medium mb-2">收藏按钮</p>
                      <p className="text-sm text-muted-foreground">
                        opacity-0 → opacity-100
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 配色方案 */}
          <TabsContent value="colors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>配色方案</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">颜色使用规范</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-24 rounded bg-blue-600 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium">blue-600 (#2563EB)</p>
                        <p className="text-sm text-muted-foreground">用于：价格、主要操作按钮</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-24 rounded bg-slate-900 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium">slate-900 (#0F172A)</p>
                        <p className="text-sm text-muted-foreground">用于：标题文字</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-24 rounded bg-slate-500 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium">slate-500 (#64748B)</p>
                        <p className="text-sm text-muted-foreground">用于：次要信息（位置、浏览量）</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-24 rounded bg-red-500 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium">red-500 (#EF4444)</p>
                        <p className="text-sm text-muted-foreground">用于：收藏图标</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 返回 */}
        <div className="flex justify-center">
          <Link href="/components-showcase">
            <Button variant="outline" size="lg">
              <ChevronLeft className="h-4 w-4 mr-2" />
              返回组件列表
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
