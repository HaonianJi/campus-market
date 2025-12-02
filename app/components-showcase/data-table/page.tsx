'use client'

import Link from 'next/link'
import { ChevronLeft, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function DataTableShowcase() {
  const sampleData = [
    { id: '1', name: '张三', email: 'zhang@edu.cn', status: '正常', sales: 15 },
    { id: '2', name: '李四', email: 'li@edu.cn', status: '正常', sales: 23 },
    { id: '3', name: '王五', email: 'wang@edu.cn', status: '待认证', sales: 0 },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/components-showcase">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">数据表格 - 详细展示</h1>
        </div>
      </header>

      <main className="container py-8 max-w-6xl space-y-8">
        <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">数据表格组件</h2>
            <p className="text-muted-foreground mb-4">
              管理后台的核心组件，用于展示和操作数据
            </p>
            <Badge>app/admin/users/page.tsx</Badge>
          </CardContent>
        </Card>

        {/* 真实表格演示 */}
        <Card>
          <CardHeader>
            <CardTitle>用户管理表格（真实示例）</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>用户</TableHead>
                  <TableHead>邮箱</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>成交</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={user.status === '正常' ? 'default' : 'secondary'}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{user.sales}笔</TableCell>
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
                            编辑
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="h-4 w-4 mr-2" />
                            删除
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

        {/* 设计说明 */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>配色方案</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>• 表头：bg-slate-50 font-medium</p>
              <p>• 行：hover:bg-slate-50</p>
              <p>• 边框：border-slate-200</p>
              <p>• 状态badge：根据状态变色</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>交互逻辑</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>• 行hover：背景变浅灰</p>
              <p>• 操作菜单：点击展开</p>
              <p>• 删除操作：红色文字警告</p>
              <p>• 排序：点击表头排序</p>
            </CardContent>
          </Card>
        </div>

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
