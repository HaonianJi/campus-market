'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'

export default function FormElementsShowcase() {
  const [showPassword, setShowPassword] = useState(false)
  const [switchOn, setSwitchOn] = useState(false)
  const [checked, setChecked] = useState(false)

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/components-showcase">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">表单元素 - 详细展示</h1>
        </div>
      </header>

      <main className="container py-8 max-w-4xl space-y-8">
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">表单元素组件</h2>
            <p className="text-muted-foreground mb-4">
              输入框、按钮、开关等表单组件，支持多种状态和交互
            </p>
            <Badge>components/ui/*</Badge>
          </CardContent>
        </Card>

        {/* 输入框 */}
        <Card>
          <CardHeader>
            <CardTitle>输入框（Input）</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>默认输入框</Label>
              <Input placeholder="请输入..." className="mt-2" />
              <p className="text-xs text-muted-foreground mt-1">border-slate-200 + focus:ring-blue-500</p>
            </div>
            <div>
              <Label>圆形输入框</Label>
              <Input placeholder="搜索..." className="mt-2 rounded-full bg-slate-100 border-0" />
              <p className="text-xs text-muted-foreground mt-1">用于搜索框，无边框设计</p>
            </div>
            <div>
              <Label>密码输入框</Label>
              <div className="relative mt-2">
                <Input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="请输入密码" 
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">带显示/隐藏切换</p>
            </div>
          </CardContent>
        </Card>

        {/* 文本域 */}
        <Card>
          <CardHeader>
            <CardTitle>文本域（Textarea）</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>多行文本输入</Label>
              <Textarea placeholder="请输入商品描述..." className="mt-2" rows={4} />
              <p className="text-xs text-muted-foreground mt-1">用于商品描述、评价等</p>
            </div>
          </CardContent>
        </Card>

        {/* 开关和复选框 */}
        <Card>
          <CardHeader>
            <CardTitle>开关和复选框</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label>开关（Switch）</Label>
                <p className="text-sm text-muted-foreground">当前状态：{switchOn ? '开启' : '关闭'}</p>
              </div>
              <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
            </div>
            <div className="flex items-center gap-3">
              <Checkbox checked={checked} onCheckedChange={(c) => setChecked(c as boolean)} />
              <Label>复选框（Checkbox）</Label>
            </div>
          </CardContent>
        </Card>

        {/* 配色说明 */}
        <Card>
          <CardHeader>
            <CardTitle>表单配色规范</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-slate-100 border border-slate-200">
                <p className="font-medium mb-2">默认状态</p>
                <code className="text-xs">bg-white border-slate-200</code>
              </div>
              <div className="p-4 rounded-lg bg-blue-50 border-2 border-blue-500">
                <p className="font-medium mb-2">Focus状态</p>
                <code className="text-xs">ring-2 ring-blue-500</code>
              </div>
              <div className="p-4 rounded-lg bg-red-50 border-2 border-red-500">
                <p className="font-medium mb-2">Error状态</p>
                <code className="text-xs">ring-2 ring-red-500</code>
              </div>
              <div className="p-4 rounded-lg bg-slate-100">
                <p className="font-medium mb-2">Disabled状态</p>
                <code className="text-xs">opacity-50 cursor-not-allowed</code>
              </div>
            </div>
          </CardContent>
        </Card>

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
