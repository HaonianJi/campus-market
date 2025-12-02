'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Star, Camera, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

export default function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [images, setImages] = useState<string[]>([])
  const [formData, setFormData] = useState({
    productConsistency: '',
    condition: '',
    serviceAttitude: '',
    communication: '',
    priceReasonable: '',
    comment: ''
  })

  const order = {
    id: resolvedParams.id,
    product: {
      title: '索尼A7M3微单相机',
      image: '/sony-a7iii.png',
      price: 8800,
    },
    seller: {
      name: '张小雨',
      avatar: '/asian-female-avatar.png',
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[Review] Submitted:', { rating, formData, images })
    router.push('/orders')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/orders">
            <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold tracking-tight">评价订单</h1>
        </div>
      </header>

      <main className="container py-6 max-w-2xl">
        <Card className="shadow-apple border-border/50 mb-6">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="relative h-20 w-20 rounded-xl overflow-hidden border border-border/50 flex-shrink-0">
                <Image
                  src={order.product.image || "/placeholder.svg"}
                  alt={order.product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold mb-2 line-clamp-2">
                  {order.product.title}
                </h3>
                <div className="flex items-center gap-3 mb-2">
                  <Image
                    src={order.seller.avatar || "/placeholder.svg"}
                    alt={order.seller.name}
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="text-sm text-muted-foreground">{order.seller.name}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="shadow-apple border-border/50">
            <CardContent className="p-6">
              <Label className="text-base font-semibold mb-4 block">综合评分 <span className="text-destructive">*</span></Label>
              <div className="flex items-center justify-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-110 active:scale-95"
                  >
                    <Star
                      className={`h-10 w-10 ${
                        star <= (hoverRating || rating)
                          ? 'fill-primary text-primary'
                          : 'text-muted-foreground'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-muted-foreground">
                {rating === 5 && '非常满意'}
                {rating === 4 && '满意'}
                {rating === 3 && '一般'}
                {rating === 2 && '不满意'}
                {rating === 1 && '非常不满意'}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-apple border-border/50">
            <CardContent className="p-6 space-y-6">
              <div>
                <Label className="text-base font-semibold mb-3 block">
                  商品一致性 <span className="text-destructive">*</span>
                </Label>
                <RadioGroup
                  value={formData.productConsistency}
                  onValueChange={(value) => setFormData({ ...formData, productConsistency: value })}
                  className="space-y-3"
                  required
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="consistent" id="consistent" />
                    <Label htmlFor="consistent" className="font-normal cursor-pointer">
                      与描述一致
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="mostly" id="mostly" />
                    <Label htmlFor="mostly" className="font-normal cursor-pointer">
                      基本一致
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="different" id="different" />
                    <Label htmlFor="different" className="font-normal cursor-pointer">
                      与描述不符
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base font-semibold mb-3 block">
                  新旧程度 <span className="text-destructive">*</span>
                </Label>
                <RadioGroup
                  value={formData.condition}
                  onValueChange={(value) => setFormData({ ...formData, condition: value })}
                  className="space-y-3"
                  required
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="as-described" id="as-described" />
                    <Label htmlFor="as-described" className="font-normal cursor-pointer">
                      与描述一致
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="better" id="better" />
                    <Label htmlFor="better" className="font-normal cursor-pointer">
                      比描述更好
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="worse" id="worse" />
                    <Label htmlFor="worse" className="font-normal cursor-pointer">
                      比描述更差
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base font-semibold mb-3 block">服务态度</Label>
                <RadioGroup
                  value={formData.serviceAttitude}
                  onValueChange={(value) => setFormData({ ...formData, serviceAttitude: value })}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="excellent" id="excellent" />
                    <Label htmlFor="excellent" className="font-normal cursor-pointer">
                      非常好
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="good" id="good" />
                    <Label htmlFor="good" className="font-normal cursor-pointer">
                      好
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="average" id="average" />
                    <Label htmlFor="average" className="font-normal cursor-pointer">
                      一般
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="poor" id="poor" />
                    <Label htmlFor="poor" className="font-normal cursor-pointer">
                      差
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base font-semibold mb-3 block">沟通顺畅度</Label>
                <RadioGroup
                  value={formData.communication}
                  onValueChange={(value) => setFormData({ ...formData, communication: value })}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="smooth" id="smooth" />
                    <Label htmlFor="smooth" className="font-normal cursor-pointer">
                      非常顺畅
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ok" id="ok" />
                    <Label htmlFor="ok" className="font-normal cursor-pointer">
                      还可以
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="difficult" id="difficult" />
                    <Label htmlFor="difficult" className="font-normal cursor-pointer">
                      不太顺畅
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base font-semibold mb-3 block">价格合理性</Label>
                <RadioGroup
                  value={formData.priceReasonable}
                  onValueChange={(value) => setFormData({ ...formData, priceReasonable: value })}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="very-reasonable" id="very-reasonable" />
                    <Label htmlFor="very-reasonable" className="font-normal cursor-pointer">
                      非常合理
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="reasonable" id="reasonable" />
                    <Label htmlFor="reasonable" className="font-normal cursor-pointer">
                      合理
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="expensive" id="expensive" />
                    <Label htmlFor="expensive" className="font-normal cursor-pointer">
                      偏贵
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-apple border-border/50">
            <CardContent className="p-6">
              <Label htmlFor="comment" className="text-base font-semibold mb-3 block">
                评价内容
              </Label>
              <Textarea
                id="comment"
                placeholder="分享您的购买体验，帮助其他买家做出更好的选择..."
                className="min-h-[120px] mb-4"
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              />

              <div className="space-y-3">
                <Label className="text-sm font-medium">上传图片（选填）</Label>
                <div className="grid grid-cols-4 gap-3">
                  {images.map((image, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden border bg-muted">
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`Review ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        className="absolute top-2 right-2 h-6 w-6"
                        onClick={() => setImages(images.filter((_, i) => i !== index))}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  
                  {images.length < 6 && (
                    <button
                      type="button"
                      className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary hover:bg-accent transition-colors flex flex-col items-center justify-center gap-2"
                    >
                      <Camera className="h-6 w-6 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">添加图片</span>
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">最多上传6张图片</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1 rounded-full transition-apple hover:shadow-apple active-press"
              onClick={() => router.back()}
            >
              取消
            </Button>
            <Button
              type="submit"
              className="flex-1 rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press"
            >
              提交评价
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
