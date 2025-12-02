'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Users, Package, ShoppingCart, TrendingUp, 
  AlertCircle, CheckCircle, Clock, Eye,
  ChevronRight, BarChart3, Activity
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingReviews: 0,
    activeUsers: 0,
  })

  useEffect(() => {
    // 模拟加载数据
    setStats({
      totalUsers: 1258,
      totalProducts: 3456,
      totalOrders: 892,
      totalRevenue: 156780,
      pendingReviews: 23,
      activeUsers: 342,
    })
  }, [])

  const recentActivities = [
    { type: 'user', action: '新用户注册', user: '张三', time: '2分钟前' },
    { type: 'product', action: '发布新商品', user: '李四', product: 'iPhone 14 Pro', time: '5分钟前' },
    { type: 'order', action: '订单完成', user: '王五', amount: 299, time: '10分钟前' },
    { type: 'report', action: '商品举报', user: '赵六', product: '可疑商品', time: '15分钟前' },
    { type: 'user', action: '用户认证通过', user: '钱七', time: '20分钟前' },
  ]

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
            <Link href="/admin" className="text-white font-medium">仪表盘</Link>
            <Link href="/admin/users" className="text-slate-300 hover:text-white">用户管理</Link>
            <Link href="/admin/products" className="text-slate-300 hover:text-white">商品管理</Link>
            <Link href="/admin/orders" className="text-slate-300 hover:text-white">订单管理</Link>
            <Link href="/admin/reports" className="text-slate-300 hover:text-white">举报处理</Link>
            <Link href="/" className="text-slate-300 hover:text-white">返回前台</Link>
          </nav>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        <h1 className="text-3xl font-bold text-slate-900">仪表盘</h1>

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card className="bg-blue-600 border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">总用户数</p>
                  <p className="text-3xl font-bold mt-1 text-white">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="h-12 w-12 text-blue-200" />
              </div>
              <p className="text-blue-100 text-sm mt-4">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                较上周增长 12%
              </p>
            </CardContent>
          </Card>

          <Card className="bg-green-600 border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">商品总数</p>
                  <p className="text-3xl font-bold mt-1 text-white">{stats.totalProducts.toLocaleString()}</p>
                </div>
                <Package className="h-12 w-12 text-green-200" />
              </div>
              <p className="text-green-100 text-sm mt-4">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                较上周增长 8%
              </p>
            </CardContent>
          </Card>

          <Card className="bg-orange-500 border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">订单总数</p>
                  <p className="text-3xl font-bold mt-1 text-white">{stats.totalOrders.toLocaleString()}</p>
                </div>
                <ShoppingCart className="h-12 w-12 text-orange-200" />
              </div>
              <p className="text-orange-100 text-sm mt-4">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                较上周增长 15%
              </p>
            </CardContent>
          </Card>

          <Card className="bg-purple-600 border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">交易总额</p>
                  <p className="text-3xl font-bold mt-1 text-white">¥{stats.totalRevenue.toLocaleString()}</p>
                </div>
                <BarChart3 className="h-12 w-12 text-purple-200" />
              </div>
              <p className="text-purple-100 text-sm mt-4">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                较上周增长 20%
              </p>
            </CardContent>
          </Card>
        </div>

        {/* 快捷入口和待处理 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 待处理事项 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-500" />
                待处理事项
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/admin/reports" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  </div>
                  <span>待审核举报</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-red-500 text-white text-sm px-2 py-0.5 rounded-full">23</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Link>
              <Link href="/admin/users?status=pending" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-yellow-600" />
                  </div>
                  <span>待认证用户</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-500 text-white text-sm px-2 py-0.5 rounded-full">15</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Link>
              <Link href="/admin/products?status=review" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-blue-500" />
                  </div>
                  <span>待审核商品</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-blue-500 text-white text-sm px-2 py-0.5 rounded-full">8</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Link>
            </CardContent>
          </Card>

          {/* 最近活动 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-500" />
                最近活动
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-2">
                  <div className={`h-2 w-2 rounded-full ${
                    activity.type === 'user' ? 'bg-blue-500' :
                    activity.type === 'product' ? 'bg-green-500' :
                    activity.type === 'order' ? 'bg-orange-500' : 'bg-red-500'
                  }`} />
                  <div className="flex-1">
                    <span className="font-medium">{activity.user}</span>
                    <span className="text-muted-foreground"> {activity.action}</span>
                    {activity.product && <span className="text-muted-foreground">：{activity.product}</span>}
                    {activity.amount && <span className="text-green-600"> ¥{activity.amount}</span>}
                  </div>
                  <span className="text-sm text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* 快捷操作 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/admin/users">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex flex-col items-center gap-3">
                <Users className="h-10 w-10 text-blue-500" />
                <span className="font-medium">用户管理</span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/products">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex flex-col items-center gap-3">
                <Package className="h-10 w-10 text-green-500" />
                <span className="font-medium">商品管理</span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/orders">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex flex-col items-center gap-3">
                <ShoppingCart className="h-10 w-10 text-orange-500" />
                <span className="font-medium">订单管理</span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/reports">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 flex flex-col items-center gap-3">
                <AlertCircle className="h-10 w-10 text-red-500" />
                <span className="font-medium">举报处理</span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  )
}
