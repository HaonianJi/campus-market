'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, Package, Clock, CheckCircle, XCircle, MessageSquare, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('bought')

  const handleConfirmReceipt = (orderId: string) => {
    console.log('[Orders] Confirm receipt:', orderId)
    alert('确认收货成功！')
  }

  const handleConfirmOrder = (orderId: string) => {
    console.log('[Orders] Confirm order:', orderId)
    alert('订单已确认！')
  }

  const handleRejectOrder = (orderId: string) => {
    console.log('[Orders] Reject order:', orderId)
    if (confirm('确定要拒绝这个订单吗？')) {
      alert('订单已拒绝')
    }
  }

  const boughtOrders = [
    {
      id: '1',
      product: {
        id: '1',
        title: 'iPhone 14 Pro 256GB',
        image: '/iphone-14-pro-space-black.jpg',
        price: 4999,
      },
      seller: {
        name: '王先生',
        avatar: '/asian-male-avatar.png',
      },
      status: 'pending_pickup',
      pickupTime: '2024-12-05 14:00',
      pickupLocation: '图书馆门口',
      orderTime: '2024-12-01 10:30',
      orderNumber: 'ORD20241201001'
    },
    {
      id: '2',
      product: {
        id: '2',
        title: '索尼A7M3微单相机',
        image: '/sony-a7iii.png',
        price: 8800,
      },
      seller: {
        name: '张小雨',
        avatar: '/asian-female-avatar.png',
      },
      status: 'completed',
      pickupTime: '2024-11-28 15:00',
      pickupLocation: '东门咖啡厅',
      orderTime: '2024-11-25 16:20',
      orderNumber: 'ORD20241125002',
      canReview: true
    }
  ]

  const soldOrders = [
    {
      id: '3',
      product: {
        id: '10',
        title: '佳能镜头 EF 24-70mm',
        image: '/canon-lens.jpg',
        price: 3999,
      },
      buyer: {
        name: '李明',
        avatar: '/asian-businessman-avatar.jpg',
      },
      status: 'pending_confirm',
      pickupTime: '2024-12-06 10:00',
      pickupLocation: '体育馆',
      orderTime: '2024-12-02 09:15',
      orderNumber: 'ORD20241202003'
    }
  ]

  const getStatusInfo = (status: string) => {
    const statusMap: Record<string, { label: string; color: string; icon: any }> = {
      pending_confirm: { label: '待确认', color: 'bg-primary', icon: Clock },
      pending_pickup: { label: '待自提', color: 'bg-accent', icon: Package },
      completed: { label: '已完成', color: 'bg-secondary', icon: CheckCircle },
      cancelled: { label: '已取消', color: 'bg-muted-foreground', icon: XCircle },
    }
    return statusMap[status] || statusMap.pending_confirm
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold tracking-tight">我的订单</h1>
        </div>
      </header>

      <main className="container py-6 max-w-4xl">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="bought">我买到的</TabsTrigger>
            <TabsTrigger value="sold">我卖出的</TabsTrigger>
          </TabsList>

          <TabsContent value="bought" className="space-y-4">
            {boughtOrders.map((order) => {
              const statusInfo = getStatusInfo(order.status)
              const StatusIcon = statusInfo.icon

              return (
                <Card key={order.id} className="shadow-apple border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${statusInfo.color}`} />
                        <span className="font-semibold">{statusInfo.label}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">订单号: {order.orderNumber}</span>
                    </div>

                    <div className="flex gap-4 mb-4">
                      <Link href={`/product/${order.product.id}`} className="relative h-24 w-24 rounded-xl overflow-hidden border border-border/50 flex-shrink-0">
                        <Image
                          src={order.product.image || "/placeholder.svg"}
                          alt={order.product.title}
                          fill
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${order.product.id}`}>
                          <h3 className="font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors">
                            {order.product.title}
                          </h3>
                        </Link>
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
                        <div className="text-xl font-bold text-primary">
                          ¥{order.product.price.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">下单时间</span>
                        <span>{order.orderTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">自提时间</span>
                        <span className="font-medium">{order.pickupTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">自提地点</span>
                        <span className="font-medium">{order.pickupLocation}</span>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <Link href={`/messages?orderId=${order.id}`} className="flex-1">
                        <Button variant="outline" className="w-full rounded-full transition-apple hover:shadow-apple active-press">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          联系卖家
                        </Button>
                      </Link>
                      {order.status === 'pending_pickup' && (
                        <Button 
                          className="flex-1 rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press"
                          onClick={() => handleConfirmReceipt(order.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          确认收货
                        </Button>
                      )}
                      {order.status === 'completed' && order.canReview && (
                        <Link href={`/orders/${order.id}/review`} className="flex-1">
                          <Button className="w-full rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press">
                            <Star className="h-4 w-4 mr-2" />
                            评价
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="sold" className="space-y-4">
            {soldOrders.map((order) => {
              const statusInfo = getStatusInfo(order.status)
              const StatusIcon = statusInfo.icon

              return (
                <Card key={order.id} className="shadow-apple border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${statusInfo.color}`} />
                        <span className="font-semibold">{statusInfo.label}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">订单号: {order.orderNumber}</span>
                    </div>

                    <div className="flex gap-4 mb-4">
                      <Link href={`/product/${order.product.id}`} className="relative h-24 w-24 rounded-xl overflow-hidden border border-border/50 flex-shrink-0">
                        <Image
                          src={order.product.image || "/placeholder.svg"}
                          alt={order.product.title}
                          fill
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${order.product.id}`}>
                          <h3 className="font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors">
                            {order.product.title}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-3 mb-2">
                          <Image
                            src={order.buyer.avatar || "/placeholder.svg"}
                            alt={order.buyer.name}
                            width={24}
                            height={24}
                            className="rounded-full"
                          />
                          <span className="text-sm text-muted-foreground">买家: {order.buyer.name}</span>
                        </div>
                        <div className="text-xl font-bold text-primary">
                          ¥{order.product.price.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">下单时间</span>
                        <span>{order.orderTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">自提时间</span>
                        <span className="font-medium">{order.pickupTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">自提地点</span>
                        <span className="font-medium">{order.pickupLocation}</span>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <Link href={`/messages?orderId=${order.id}`} className="flex-1">
                        <Button variant="outline" className="w-full rounded-full transition-apple hover:shadow-apple active-press">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          联系买家
                        </Button>
                      </Link>
                      {order.status === 'pending_confirm' && (
                        <>
                          <Button 
                            variant="outline" 
                            className="flex-1 rounded-full transition-apple hover:shadow-apple active-press"
                            onClick={() => handleRejectOrder(order.id)}
                          >
                            拒绝订单
                          </Button>
                          <Button 
                            className="flex-1 rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press"
                            onClick={() => handleConfirmOrder(order.id)}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            确认订单
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
