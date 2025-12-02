'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Users, Search, Filter, MoreVertical, 
  CheckCircle, XCircle, Ban, Eye, Edit, Trash2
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface User {
  _id: string
  studentId: string
  email: string
  name: string
  avatar: string
  verified: boolean
  rating: number
  totalSales: number
  totalPurchases: number
  status: 'active' | 'banned' | 'pending'
  createdAt: string
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 模拟加载用户数据
    setUsers([
      { _id: '1', studentId: '2021001', email: 'zhang@edu.cn', name: '张三', avatar: '', verified: true, rating: 4.8, totalSales: 15, totalPurchases: 8, status: 'active', createdAt: '2024-01-15' },
      { _id: '2', studentId: '2021002', email: 'li@edu.cn', name: '李四', avatar: '', verified: true, rating: 4.5, totalSales: 23, totalPurchases: 12, status: 'active', createdAt: '2024-02-20' },
      { _id: '3', studentId: '2021003', email: 'wang@edu.cn', name: '王五', avatar: '', verified: false, rating: 0, totalSales: 0, totalPurchases: 0, status: 'pending', createdAt: '2024-11-28' },
      { _id: '4', studentId: '2021004', email: 'zhao@edu.cn', name: '赵六', avatar: '', verified: true, rating: 3.2, totalSales: 5, totalPurchases: 2, status: 'banned', createdAt: '2024-03-10' },
      { _id: '5', studentId: '2021005', email: 'qian@edu.cn', name: '钱七', avatar: '', verified: true, rating: 4.9, totalSales: 45, totalPurchases: 20, status: 'active', createdAt: '2024-01-05' },
    ])
    setLoading(false)
  }, [])

  const handleVerify = async (userId: string) => {
    console.log('[Admin] Verify user:', userId)
    setUsers(users.map(u => u._id === userId ? { ...u, verified: true, status: 'active' as const } : u))
  }

  const handleBan = async (userId: string) => {
    console.log('[Admin] Ban user:', userId)
    setUsers(users.map(u => u._id === userId ? { ...u, status: 'banned' as const } : u))
  }

  const handleDelete = async (userId: string) => {
    console.log('[Admin] Delete user:', userId)
    setUsers(users.filter(u => u._id !== userId))
  }

  const filteredUsers = users.filter(u => 
    u.name.includes(search) || u.email.includes(search) || u.studentId.includes(search)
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
            <Link href="/admin/users" className="text-white font-medium">用户管理</Link>
            <Link href="/admin/products" className="text-slate-300 hover:text-white">商品管理</Link>
            <Link href="/admin/orders" className="text-slate-300 hover:text-white">订单管理</Link>
            <Link href="/" className="text-slate-300 hover:text-white">返回前台</Link>
          </nav>
        </div>
      </header>

      <main className="container py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">用户管理</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索用户..." 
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
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{users.length}</p>
                <p className="text-sm text-muted-foreground">总用户</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{users.filter(u => u.status === 'active').length}</p>
                <p className="text-sm text-muted-foreground">活跃用户</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{users.filter(u => u.status === 'pending').length}</p>
                <p className="text-sm text-muted-foreground">待认证</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                <Ban className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{users.filter(u => u.status === 'banned').length}</p>
                <p className="text-sm text-muted-foreground">已封禁</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 用户列表 */}
        <Card>
          <CardHeader>
            <CardTitle>用户列表</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>用户</TableHead>
                  <TableHead>学号</TableHead>
                  <TableHead>邮箱</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>评分</TableHead>
                  <TableHead>交易</TableHead>
                  <TableHead>注册时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          {user.verified && (
                            <Badge variant="secondary" className="text-xs">已认证</Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.studentId}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={
                        user.status === 'active' ? 'default' :
                        user.status === 'pending' ? 'secondary' : 'destructive'
                      }>
                        {user.status === 'active' ? '正常' :
                         user.status === 'pending' ? '待认证' : '已封禁'}
                      </Badge>
                    </TableCell>
                    <TableCell>{user.rating > 0 ? user.rating.toFixed(1) : '-'}</TableCell>
                    <TableCell>卖{user.totalSales}/买{user.totalPurchases}</TableCell>
                    <TableCell>{user.createdAt}</TableCell>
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
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            编辑信息
                          </DropdownMenuItem>
                          {user.status === 'pending' && (
                            <DropdownMenuItem onClick={() => handleVerify(user._id)}>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              通过认证
                            </DropdownMenuItem>
                          )}
                          {user.status !== 'banned' && (
                            <DropdownMenuItem onClick={() => handleBan(user._id)} className="text-red-600">
                              <Ban className="h-4 w-4 mr-2" />
                              封禁用户
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleDelete(user._id)} className="text-red-600">
                            <Trash2 className="h-4 w-4 mr-2" />
                            删除用户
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
