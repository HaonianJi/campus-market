'use client'

import Link from 'next/link'
import { ChevronLeft, Palette, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function ColorSystemShowcasePage() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color)
    setCopied(color)
    setTimeout(() => setCopied(null), 2000)
  }

  const colorSystem = {
    primary: [
      { name: 'blue-600', hex: '#2563EB', usage: '主色调、主按钮、价格' },
      { name: 'blue-700', hex: '#1D4ED8', usage: '按钮hover状态' },
      { name: 'blue-500', hex: '#3B82F6', usage: '链接、图标' },
      { name: 'blue-100', hex: '#DBEAFE', usage: '浅色背景、标签' },
      { name: 'blue-50', hex: '#EFF6FF', usage: '极浅背景' },
    ],
    secondary: [
      { name: 'cyan-500', hex: '#06B6D4', usage: '次要色、渐变' },
      { name: 'green-600', hex: '#16A34A', usage: '成功状态、在线' },
      { name: 'emerald-500', hex: '#10B981', usage: '认证徽章' },
    ],
    neutral: [
      { name: 'slate-900', hex: '#0F172A', usage: '主要文字' },
      { name: 'slate-600', hex: '#475569', usage: '次要文字' },
      { name: 'slate-400', hex: '#94A3B8', usage: '辅助文字' },
      { name: 'slate-200', hex: '#E2E8F0', usage: '边框' },
      { name: 'slate-100', hex: '#F1F5F9', usage: '输入框背景' },
      { name: 'slate-50', hex: '#F8FAFC', usage: '卡片背景' },
      { name: 'white', hex: '#FFFFFF', usage: '主背景' },
    ],
    accent: [
      { name: 'purple-600', hex: '#9333EA', usage: 'AI功能、强调' },
      { name: 'orange-500', hex: '#F97316', usage: '警告、热门' },
      { name: 'red-500', hex: '#EF4444', usage: '错误、删除、收藏' },
      { name: 'yellow-500', hex: '#EAB308', usage: '提示' },
    ],
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/components-showcase">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Palette className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold">配色系统 - 蓝色科技简约主题</h1>
          </div>
        </div>
      </header>

      <main className="container py-8 max-w-6xl space-y-8">
        {/* 主题介绍 */}
        <Card className="bg-gradient-to-br from-blue-50 to-slate-50 border-blue-200">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-4">蓝色科技简约主题</h2>
            <p className="text-lg text-muted-foreground mb-6">
              以蓝色为主色调，配合灰色系，打造专业、可信、现代的视觉体验
            </p>
            <div className="flex gap-3 flex-wrap">
              <Badge className="bg-blue-600">主色：蓝色</Badge>
              <Badge variant="outline">背景：纯白</Badge>
              <Badge variant="outline">文字：深灰</Badge>
              <Badge variant="outline">风格：简约科技</Badge>
            </div>
          </CardContent>
        </Card>

        {/* 主色系 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-blue-600" />
              主色系 - 蓝色
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {colorSystem.primary.map((color) => (
                <div key={color.name} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div 
                    className="h-16 w-16 rounded-lg shrink-0 shadow-md"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{color.name}</p>
                    <p className="text-sm text-muted-foreground">{color.usage}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="px-3 py-1 rounded bg-slate-100 text-sm font-mono">
                      {color.hex}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyColor(color.hex)}
                    >
                      {copied === color.hex ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 次要色系 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-cyan-500" />
              次要色系
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {colorSystem.secondary.map((color) => (
                <div key={color.name} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div 
                    className="h-16 w-16 rounded-lg shrink-0 shadow-md"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{color.name}</p>
                    <p className="text-sm text-muted-foreground">{color.usage}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="px-3 py-1 rounded bg-slate-100 text-sm font-mono">
                      {color.hex}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyColor(color.hex)}
                    >
                      {copied === color.hex ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 中性色系 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-slate-500" />
              中性色系 - 灰色
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {colorSystem.neutral.map((color) => (
                <div key={color.name} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div 
                    className="h-16 w-16 rounded-lg shrink-0 shadow-md border border-slate-200"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{color.name}</p>
                    <p className="text-sm text-muted-foreground">{color.usage}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="px-3 py-1 rounded bg-slate-100 text-sm font-mono">
                      {color.hex}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyColor(color.hex)}
                    >
                      {copied === color.hex ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 强调色系 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-purple-600" />
              强调色系
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {colorSystem.accent.map((color) => (
                <div key={color.name} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div 
                    className="h-16 w-16 rounded-lg shrink-0 shadow-md"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{color.name}</p>
                    <p className="text-sm text-muted-foreground">{color.usage}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="px-3 py-1 rounded bg-slate-100 text-sm font-mono">
                      {color.hex}
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyColor(color.hex)}
                    >
                      {copied === color.hex ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 使用示例 */}
        <Card>
          <CardHeader>
            <CardTitle>实际应用示例</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-white border-2 border-slate-200">
                <p className="text-2xl font-bold text-blue-600 mb-2">¥6,500</p>
                <p className="text-sm text-slate-600">商品价格</p>
              </div>
              <div className="p-6 rounded-xl bg-blue-600">
                <p className="text-white font-semibold mb-2">立即发布</p>
                <p className="text-xs text-blue-100">主要操作按钮</p>
              </div>
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-slate-900 font-semibold mb-2">商品标题</p>
                <p className="text-xs text-slate-500">卡片内容</p>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500">
                <p className="text-white font-bold mb-2">找到新主人</p>
                <p className="text-xs text-white/80">渐变文字效果</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 返回 */}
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
