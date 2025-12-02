'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ShoppingCart, Search, Filter, MoreVertical, 
  CheckCircle, XCircle, Eye, Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface Order {
  _id: string
  orderNumber: string
  product: { title: string; price: number }
  buyer: { name: string; studentId: string }
  seller: { name: string; studentId: string }
  status: 'pending_confirm' | 'pending_pickup' | 'completed' | 'cancelled'
  pickupLocation: string
  pickupTime: string
  createdAt: string
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    setOrders([
      { _id: '1', orderNumber: 'ORD202411250001', product: { title: 'iPhone 14 Pro', price: 6500 }, buyer: { name: '张三', studentId: '2021001' }, seller: { name: '李四', studentId: '2021002' }, status: 'pending_confirm', pickupLocation: '教学楼A', pickupTime: '2024-11-26 14:00', createdAt: '2024-11-25 10:30' },
      { _id: '2', orderNumber: 'ORD202411240002', product: { title: 'MacBook Pro', price: 12000 }, buyer: { name: '王五', studentId: '2021003' }, seller: { name: '赵六', studentId: '2021004' }, status: 'pending_pickup', pickupLocation: '图书馆', pickupTime: '2024-11-25 16:00', createdAt: '2024-11-24 09:15' },
      { _id: '3', orderNumber: 'ORD202411230003', product: { title: '高等数学教材', price: 25 }, buyer: { name: '钱七', studentId: '2021005' }, seller: { name: '张三', studentId: '2021001' }, status: 'completed', pickupLocation: '宿舍楼', pickupTime: '2024-11-24 12:00', createdAt: '2024-11-23 18:45' },
      { _id: '4', orderNumber: 'ORD202411220004', product: { title: 'AirPods Pro', price: 1200 }, buyer: { name: '李四', studentId: '2021002' }, seller: { name: '王五', studentId: '2021003' }, status: 'cancelled', pickupLocation: '食堂', pickupTime: '2024-11-23 11:00', createdAt: '2024-11-22 14:20' },
    ])
  }, [])

  const filteredOrders = orders.filter(o => 
    o.orderNumber.includes(search) || 
    o.product.title.includes(search) || 
    o.buyer.name.includes(search) ||
    o.seller.name.includes(search)
  )

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'pending_confirm':
        return <Badge variant="secondary"><Clock className="h-3 w-3 mr-1" />待确认</Badge>
      case 'pending_pickup':
        return <Badge className="bg-blue-500"><Clock className="h-3 w-3 mr-1" />待自提</Badge>
      case 'completed':
        return <Badge className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" />已完成</Badge>
      case 'cancelled':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />已取消</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 bg-slate-900 text-white">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <span className="text-xl font-bold">二</span>
            </div>
            <span className="text-lg font-semibold">管理后台</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/admin" className="text-slate-300 hover:text-white">仪表盘</Link>
            <Link href="/admin/users" className="text-slate-300 hover:text-white">用户管理</Link>
            <Link href="/admin/products" className="text-slate-300 hover:text-white">商品管理</Link>
            <Link href="/admin/orders" className="text-white font-medium">订单管理</Link>
            <Link href="/" className="text-slate-300 hover:text-white">返回前台</Link>
          </nav>
        </div>
      </header>

      <main className="container py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">订单管理</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索订单..." 
                className="pl-10 w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              筛选
            </Button>
          </div>
        </div>

        {/* 统计 */}
        <div className="grid grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <ShoppingCart className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.length}</p>
                <p className="text-sm text-muted-foreground">总订单</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.filter(o => o.status === 'pending_confirm' || o.status === 'pending_pickup').length}</p>
                <p className="text-sm text-muted-foreground">进行中</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.filter(o => o.status === 'completed').length}</p>
                <p className="text-sm text-muted-foreground">已完成</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.filter(o => o.status === 'cancelled').length}</p>
                <p className="text-sm text-muted-foreground">已取消</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 订单列表 */}
        <Card>
          <CardHeader>
            <CardTitle>订单列表</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>订单号</TableHead>
                  <TableHead>商品</TableHead>
                  <TableHead>买家</TableHead>
                  <TableHead>卖家</TableHead>
                  <TableHead>金额</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>交易信息</TableHead>
                  <TableHead>下单时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order._id}>
                    <TableCell className="font-mono text-sm">{order.orderNumber}</TableCell>
                    <TableCell className="max-w-[150px] truncate">{order.product.title}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.buyer.name}</p>
                        <p className="text-sm text-muted-foreground">{order.buyer.studentId}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.seller.name}</p>
                        <p className="text-sm text-muted-foreground">{order.seller.studentId}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-bold text-blue-600">¥{order.product.price}</TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{order.pickupLocation}</p>
                        <p className="text-muted-foreground">{order.pickupTime}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{order.createdAt}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            查看详情
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
