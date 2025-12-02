'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChevronLeft, MapPin, Clock, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'

export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [selectedLocation, setSelectedLocation] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [note, setNote] = useState('')

  const product = {
    id: resolvedParams.id,
    title: '索尼A7M3微单相机',
    image: '/sony-a7iii.png',
    price: 8800,
    condition: '95新',
    seller: {
      name: '张小雨',
      avatar: '/asian-female-avatar.png',
    }
  }

  const pickupLocations = [
    { id: '1', name: '图书馆门口', detail: '主图书馆正门，靠近咖啡厅', icon: '📚' },
    { id: '2', name: '东门咖啡厅', detail: '学校东门星巴克咖啡厅', icon: '☕' },
    { id: '3', name: '体育馆', detail: '综合体育馆主入口', icon: '🏃' },
  ]

  const pickupTimes = [
    { id: '1', label: '今天 14:00-16:00', available: true },
    { id: '2', label: '今天 18:00-20:00', available: true },
    { id: '3', label: '明天 10:00-12:00', available: true },
    { id: '4', label: '明天 14:00-16:00', available: true },
    { id: '5', label: '后天 10:00-12:00', available: false },
  ]

  const handleSubmit = () => {
    if (!selectedLocation || !selectedTime) {
      alert('请选择自提地点和时间')
      return
    }
    console.log('[Order] Submitting:', { selectedLocation, selectedTime, note })
    router.push('/orders')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pb-24">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex h-16 items-center gap-4">
          <Link href={`/product/${resolvedParams.id}`}>
            <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold tracking-tight">确认订单</h1>
        </div>
      </header>

      <main className="container py-6 max-w-2xl space-y-6">
        <Card className="shadow-apple border-border/50">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">商品信息</h3>
            <div className="flex gap-4">
              <div className="relative h-24 w-24 rounded-xl overflow-hidden border border-border/50 flex-shrink-0">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold mb-2 line-clamp-2">{product.title}</h4>
                <div className="flex items-center gap-3 mb-2">
                  <Image
                    src={product.seller.avatar || "/placeholder.svg"}
                    alt={product.seller.name}
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="text-sm text-muted-foreground">{product.seller.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm px-2 py-1 rounded-full bg-muted">{product.condition}</span>
                  <span className="text-xl font-bold text-primary">¥{product.price.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-apple border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">选择自提地点 <span className="text-destructive">*</span></h3>
            </div>
            <RadioGroup value={selectedLocation} onValueChange={setSelectedLocation}>
              <div className="space-y-3">
                {pickupLocations.map((location) => (
                  <div key={location.id} className="relative">
                    <RadioGroupItem
                      value={location.id}
                      id={location.id}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={location.id}
                      className="flex items-center gap-4 p-4 rounded-xl border-2 border-muted bg-background hover:bg-accent hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                    >
                      <span className="text-3xl">{location.icon}</span>
                      <div className="flex-1">
                        <div className="font-semibold">{location.name}</div>
                        <div className="text-sm text-muted-foreground">{location.detail}</div>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        <Card className="shadow-apple border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">选择自提时间 <span className="text-destructive">*</span></h3>
            </div>
            <RadioGroup value={selectedTime} onValueChange={setSelectedTime}>
              <div className="grid grid-cols-2 gap-3">
                {pickupTimes.map((time) => (
                  <div key={time.id} className="relative">
                    <RadioGroupItem
                      value={time.id}
                      id={time.id}
                      className="peer sr-only"
                      disabled={!time.available}
                    />
                    <Label
                      htmlFor={time.id}
                      className={`flex items-center justify-center p-4 rounded-xl border-2 border-muted bg-background hover:bg-accent hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all text-center ${
                        !time.available ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      <div className="font-medium text-sm">{time.label}</div>
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
            <p className="text-xs text-muted-foreground mt-3">
              💡 提示：请与卖家协商好具体时间，准时到达自提地点
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-apple border-border/50">
          <CardContent className="p-6">
            <Label htmlFor="note" className="text-base font-semibold mb-3 block">
              备注信息（选填）
            </Label>
            <Textarea
              id="note"
              placeholder="给卖家留言，例如：穿什么颜色的衣服、具体等待位置等..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[100px]"
            />
          </CardContent>
        </Card>

        <Card className="shadow-apple border-border/50">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">订单信息</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">商品金额</span>
                <span className="font-medium">¥{product.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">交易方式</span>
                <span className="font-medium">校园自提（免运费）</span>
              </div>
              <Separator />
              <div className="flex justify-between text-base">
                <span className="font-semibold">实付款</span>
                <span className="text-2xl font-bold text-primary">¥{product.price.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <div className="text-xl">ℹ️</div>
              <div className="flex-1 space-y-2 text-sm text-muted-foreground">
                <p><strong>交易流程：</strong></p>
                <ol className="space-y-1 pl-4">
                  <li>1. 提交订单后，卖家将在12小时内确认</li>
                  <li>2. 双方沟通自提细节</li>
                  <li>3. 按约定时间地点自提商品</li>
                  <li>4. 确认收货后完成交易</li>
                </ol>
                <p className="pt-2"><strong>温馨提示：</strong>自提时请仔细检查商品，确认无误后再确认收货</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 glass-effect shadow-apple-xl">
        <div className="container flex items-center justify-between h-20 gap-4">
          <Link href={`/messages?sellerId=${product.seller.name}`}>
            <Button variant="outline" size="lg" className="rounded-full transition-apple hover:shadow-apple active-press">
              <MessageSquare className="h-5 w-5 mr-2" />
              联系卖家
            </Button>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-muted-foreground">实付款</div>
              <div className="text-2xl font-bold text-primary">¥{product.price.toLocaleString()}</div>
            </div>
            <Button
              size="lg"
              className="rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press px-8"
              onClick={handleSubmit}
            >
              提交订单
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
