'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Package, Search, Filter, MoreVertical, 
  CheckCircle, XCircle, Eye, Trash2, AlertTriangle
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

interface Product {
  _id: string
  title: string
  price: number
  category: string
  condition: string
  status: 'active' | 'review' | 'removed' | 'sold'
  seller: { name: string; studentId: string }
  views: number
  favorites: number
  createdAt: string
  image: string
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setProducts([
      { _id: '1', title: 'iPhone 14 Pro 256GB', price: 6500, category: '数码产品', condition: '95新', status: 'active', seller: { name: '张三', studentId: '2021001' }, views: 234, favorites: 45, createdAt: '2024-11-25', image: '/iphone.jpg' },
      { _id: '2', title: 'MacBook Pro M2 14寸', price: 12000, category: '数码产品', condition: '99新', status: 'active', seller: { name: '李四', studentId: '2021002' }, views: 567, favorites: 89, createdAt: '2024-11-20', image: '/macbook.jpg' },
      { _id: '3', title: '高等数学教材', price: 25, category: '图书教材', condition: '9成新', status: 'review', seller: { name: '王五', studentId: '2021003' }, views: 12, favorites: 3, createdAt: '2024-11-28', image: '/book.jpg' },
      { _id: '4', title: '可疑电子产品', price: 100, category: '数码产品', condition: '全新', status: 'removed', seller: { name: '赵六', studentId: '2021004' }, views: 45, favorites: 2, createdAt: '2024-11-15', image: '/suspicious.jpg' },
      { _id: '5', title: 'AirPods Pro 2', price: 1200, category: '数码产品', condition: '99新', status: 'sold', seller: { name: '钱七', studentId: '2021005' }, views: 890, favorites: 156, createdAt: '2024-11-10', image: '/airpods.jpg' },
    ])
    setLoading(false)
  }, [])

  const handleApprove = async (productId: string) => {
    console.log('[Admin] Approve product:', productId)
    setProducts(products.map(p => p._id === productId ? { ...p, status: 'active' as const } : p))
  }

  const handleRemove = async (productId: string) => {
    console.log('[Admin] Remove product:', productId)
    setProducts(products.map(p => p._id === productId ? { ...p, status: 'removed' as const } : p))
  }

  const handleDelete = async (productId: string) => {
    console.log('[Admin] Delete product:', productId)
    setProducts(products.filter(p => p._id !== productId))
  }

  const filteredProducts = products.filter(p => 
    p.title.includes(search) || p.category.includes(search) || p.seller.name.includes(search)
  )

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
            <Link href="/admin/products" className="text-white font-medium">商品管理</Link>
            <Link href="/admin/orders" className="text-slate-300 hover:text-white">订单管理</Link>
            <Link href="/" className="text-slate-300 hover:text-white">返回前台</Link>
          </nav>
        </div>
      </header>

      <main className="container py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">商品管理</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索商品..." 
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
                <Package className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{products.length}</p>
                <p className="text-sm text-muted-foreground">总商品</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{products.filter(p => p.status === 'active').length}</p>
                <p className="text-sm text-muted-foreground">在售中</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{products.filter(p => p.status === 'review').length}</p>
                <p className="text-sm text-muted-foreground">待审核</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{products.filter(p => p.status === 'removed').length}</p>
                <p className="text-sm text-muted-foreground">已下架</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 商品列表 */}
        <Card>
          <CardHeader>
            <CardTitle>商品列表</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>商品</TableHead>
                  <TableHead>价格</TableHead>
                  <TableHead>分类</TableHead>
                  <TableHead>卖家</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>数据</TableHead>
                  <TableHead>发布时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                          <Package className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium line-clamp-1 max-w-[200px]">{product.title}</p>
                          <p className="text-sm text-muted-foreground">{product.condition}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-bold text-blue-600">¥{product.price}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{product.seller.name}</p>
                        <p className="text-sm text-muted-foreground">{product.seller.studentId}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        product.status === 'active' ? 'default' :
                        product.status === 'review' ? 'secondary' :
                        product.status === 'sold' ? 'outline' : 'destructive'
                      }>
                        {product.status === 'active' ? '在售' :
                         product.status === 'review' ? '待审核' :
                         product.status === 'sold' ? '已售' : '已下架'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>浏览 {product.views}</p>
                        <p className="text-muted-foreground">收藏 {product.favorites}</p>
                      </div>
                    </TableCell>
                    <TableCell>{product.createdAt}</TableCell>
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
                          {product.status === 'review' && (
                            <DropdownMenuItem onClick={() => handleApprove(product._id)}>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              通过审核
                            </DropdownMenuItem>
                          )}
                          {product.status === 'active' && (
                            <DropdownMenuItem onClick={() => handleRemove(product._id)} className="text-orange-600">
                              <XCircle className="h-4 w-4 mr-2" />
                              下架商品
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleDelete(product._id)} className="text-red-600">
                            <Trash2 className="h-4 w-4 mr-2" />
                            删除商品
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
