'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  AlertCircle, Search, Filter, MoreVertical, 
  CheckCircle, XCircle, Eye, Ban, Clock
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

interface Report {
  _id: string
  type: 'product' | 'user'
  reason: string
  target: { id: string; name: string }
  reporter: { name: string; studentId: string }
  status: 'pending' | 'resolved' | 'dismissed'
  description: string
  createdAt: string
}

export default function AdminReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    setReports([
      { _id: '1', type: 'product', reason: '虚假商品信息', target: { id: 'p1', name: 'iPhone 14 Pro 全新' }, reporter: { name: '张三', studentId: '2021001' }, status: 'pending', description: '商品描述与实际不符', createdAt: '2024-11-28 10:30' },
      { _id: '2', type: 'user', reason: '恶意刷单', target: { id: 'u1', name: '李四' }, reporter: { name: '王五', studentId: '2021003' }, status: 'pending', description: '多次虚假交易刷好评', createdAt: '2024-11-27 15:20' },
      { _id: '3', type: 'product', reason: '违禁品', target: { id: 'p2', name: '电子烟' }, reporter: { name: '赵六', studentId: '2021004' }, status: 'resolved', description: '出售违禁电子烟产品', createdAt: '2024-11-26 09:45' },
      { _id: '4', type: 'user', reason: '骚扰他人', target: { id: 'u2', name: '钱七' }, reporter: { name: '孙八', studentId: '2021006' }, status: 'dismissed', description: '发送骚扰信息', createdAt: '2024-11-25 14:10' },
    ])
  }, [])

  const handleResolve = async (reportId: string) => {
    console.log('[Admin] Resolve report:', reportId)
    setReports(reports.map(r => r._id === reportId ? { ...r, status: 'resolved' as const } : r))
  }

  const handleDismiss = async (reportId: string) => {
    console.log('[Admin] Dismiss report:', reportId)
    setReports(reports.map(r => r._id === reportId ? { ...r, status: 'dismissed' as const } : r))
  }

  const filteredReports = reports.filter(r => 
    r.target.name.includes(search) || r.reporter.name.includes(search) || r.reason.includes(search)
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
            <Link href="/admin/products" className="text-slate-300 hover:text-white">商品管理</Link>
            <Link href="/admin/orders" className="text-slate-300 hover:text-white">订单管理</Link>
            <Link href="/admin/reports" className="text-white font-medium">举报处理</Link>
            <Link href="/" className="text-slate-300 hover:text-white">返回前台</Link>
          </nav>
        </div>
      </header>

      <main className="container py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">举报处理</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索举报..." 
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
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{reports.length}</p>
                <p className="text-sm text-muted-foreground">总举报</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{reports.filter(r => r.status === 'pending').length}</p>
                <p className="text-sm text-muted-foreground">待处理</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{reports.filter(r => r.status === 'resolved').length}</p>
                <p className="text-sm text-muted-foreground">已处理</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{reports.filter(r => r.status === 'dismissed').length}</p>
                <p className="text-sm text-muted-foreground">已驳回</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 举报列表 */}
        <Card>
          <CardHeader>
            <CardTitle>举报列表</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>类型</TableHead>
                  <TableHead>被举报对象</TableHead>
                  <TableHead>举报原因</TableHead>
                  <TableHead>举报人</TableHead>
                  <TableHead>描述</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>时间</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow key={report._id}>
                    <TableCell>
                      <Badge variant={report.type === 'product' ? 'default' : 'secondary'}>
                        {report.type === 'product' ? '商品' : '用户'}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{report.target.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-red-600 border-red-200">
                        {report.reason}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{report.reporter.name}</p>
                        <p className="text-sm text-muted-foreground">{report.reporter.studentId}</p>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-muted-foreground">{report.description}</TableCell>
                    <TableCell>
                      <Badge variant={
                        report.status === 'pending' ? 'secondary' :
                        report.status === 'resolved' ? 'default' : 'outline'
                      }>
                        {report.status === 'pending' ? '待处理' :
                         report.status === 'resolved' ? '已处理' : '已驳回'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{report.createdAt}</TableCell>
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
                          {report.status === 'pending' && (
                            <>
                              <DropdownMenuItem onClick={() => handleResolve(report._id)}>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                确认处理
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDismiss(report._id)}>
                                <XCircle className="h-4 w-4 mr-2" />
                                驳回举报
                              </DropdownMenuItem>
                              {report.type === 'user' && (
                                <DropdownMenuItem className="text-red-600">
                                  <Ban className="h-4 w-4 mr-2" />
                                  封禁用户
                                </DropdownMenuItem>
                              )}
                            </>
                          )}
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
