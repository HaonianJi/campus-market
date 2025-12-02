'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Plus, X, Camera, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function PostProductPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [images, setImages] = useState<string[]>([])

  const steps = ['基本信息', '详细描述', '交易设置', '预览发布']

  const handleSaveDraft = () => {
    console.log('[Post] Saving draft')
    router.push('/my-products?tab=draft')
  }

  const handlePublish = () => {
    console.log('[Post] Publishing product')
    router.push('/my-products')
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          
          <h1 className="text-lg font-semibold">发布商品</h1>

          <Button variant="ghost" size="sm" onClick={handleSaveDraft}>
            保存草稿
          </Button>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="border-b bg-background">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            {steps.map((stepName, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className={`flex items-center justify-center h-8 w-8 rounded-full ${
                  step > index + 1 ? 'bg-primary text-primary-foreground' :
                  step === index + 1 ? 'bg-primary text-primary-foreground' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {step > index + 1 ? '✓' : index + 1}
                </div>
                <span className={`text-sm ${
                  step === index + 1 ? 'font-semibold' : 'text-muted-foreground'
                }`}>
                  {stepName}
                </span>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 w-12 mx-2 ${
                    step > index + 1 ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="container py-6 max-w-3xl">
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-6">
            {/* Image Upload */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Label className="text-base font-semibold">
                    添加商品图片 <span className="text-destructive">*</span>
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    {images.length}/9
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {images.map((image, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden border bg-muted">
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`Product ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                      <Button
                        size="icon"
                        variant="destructive"
                        className="absolute top-2 right-2 h-6 w-6"
                        onClick={() => setImages(images.filter((_, i) => i !== index))}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      {index === 0 && (
                        <div className="absolute bottom-2 left-2 right-2 bg-background/80 backdrop-blur text-xs text-center py-1 rounded">
                          主图
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {images.length < 9 && (
                    <button className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary hover:bg-accent transition-colors flex flex-col items-center justify-center gap-2">
                      <Camera className="h-8 w-8 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">添加图片</span>
                    </button>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mt-4">
                  💡 提示: 第一张为主图，可拖拽排序。清晰的图片能提高50%的成交率
                </p>
              </CardContent>
            </Card>

            {/* Title */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="title" className="text-base font-semibold">
                    商品标题 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="title"
                    placeholder="例如: 索尼A7M3微单相机 95新"
                    className="mt-2"
                    maxLength={50}
                  />
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm text-muted-foreground">
                      填写真实准确的标题更容易被搜到
                    </p>
                    <span className="text-sm text-muted-foreground">0/50</span>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <Label htmlFor="category" className="text-base font-semibold">
                    商品分类 <span className="text-destructive">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="选择分类" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="digital">{'数码产品 > 相机摄影 > 微单相机'}</SelectItem>
                      <SelectItem value="phone">{'数码产品 > 手机通讯 > 苹果iPhone'}</SelectItem>
                      <SelectItem value="computer">{'数码产品 > 电脑办公 > 笔记本'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* AI Pricing */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <Label className="text-base font-semibold">AI智能定价建议</Label>
                  </div>
                  <Button variant="ghost" size="sm">刷新</Button>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="text-2xl font-bold text-primary">
                    建议价格区间: ¥8,500 - ¥9,500
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2">
                      <span className="text-muted-foreground">📊 分析依据:</span>
                    </p>
                    <ul className="space-y-1 pl-4">
                      <li className="text-muted-foreground">• 基于28个相似商品成交数据</li>
                      <li className="text-muted-foreground">• 您的成色评估: 95新</li>
                      <li className="text-muted-foreground">• 市场行情: 需求旺盛 ↑</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-background rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">🎯 推荐定价</div>
                    <div className="text-2xl font-bold">¥9,000</div>
                    <div className="text-sm text-muted-foreground mt-1">预计3-7天内售出</div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  采用AI建议价格
                </Button>
              </CardContent>
            </Card>

            {/* Price and Condition */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="price" className="text-base font-semibold">
                      出售价格 <span className="text-destructive">*</span>
                    </Label>
                    <div className="flex items-center gap-2">
                      <Checkbox id="negotiable" />
                      <Label htmlFor="negotiable" className="text-sm font-normal">
                        支持议价
                      </Label>
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      ¥
                    </span>
                    <Input
                      id="price"
                      type="number"
                      placeholder="9000"
                      className="pl-8"
                    />
                  </div>
                  <Button variant="link" size="sm" className="mt-2 h-auto p-0 text-xs">
                    设置最低可接受价格
                  </Button>
                </div>

                {/* Condition */}
                <div>
                  <Label className="text-base font-semibold mb-3 block">
                    商品成色 <span className="text-destructive">*</span>
                  </Label>
                  <RadioGroup defaultValue="95" className="grid grid-cols-3 gap-3">
                    <div>
                      <RadioGroupItem value="new" id="new" className="peer sr-only" />
                      <Label
                        htmlFor="new"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <span className="font-semibold">全新未拆封</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="95" id="95" className="peer sr-only" />
                      <Label
                        htmlFor="95"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <span className="font-semibold">95新</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="90" id="90" className="peer sr-only" />
                      <Label
                        htmlFor="90"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <span className="font-semibold">9成新</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="80" id="80" className="peer sr-only" />
                      <Label
                        htmlFor="80"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <span className="font-semibold">8成新</span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="70" id="70" className="peer sr-only" />
                      <Label
                        htmlFor="70"
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <span className="font-semibold">7成新以下</span>
                      </Label>
                    </div>
                  </RadioGroup>
                  <p className="text-sm text-muted-foreground mt-3">
                    💡 成色说明: 95新 - 功能完好，外观几乎无磨损
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 2: Description */}
        {step === 2 && (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <Label htmlFor="description" className="text-base font-semibold mb-3 block">
                  商品描述
                </Label>
                <Textarea
                  id="description"
                  placeholder="详细描述商品情况，包括使用时长、功能状态、配件等..."
                  className="min-h-[200px]"
                />
                <div className="flex items-center justify-between mt-2">
                  <Button variant="link" size="sm" className="h-auto p-0">
                    使用模板
                  </Button>
                  <span className="text-sm text-muted-foreground">0/1000</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label className="text-base font-semibold mb-3 block">交易方式</Label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Checkbox id="shipping" defaultChecked />
                      <Label htmlFor="shipping" className="font-normal">
                        支持快递（推荐，平台提供运费险）
                      </Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox id="meetup" defaultChecked />
                      <Label htmlFor="meetup" className="font-normal">
                        支持面交（同城交易更便捷）
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="location" className="text-base font-semibold mb-2 block">
                    商品位置
                  </Label>
                  <div className="flex gap-2">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="选择省市" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beijing">北京市</SelectItem>
                        <SelectItem value="shanghai">上海市</SelectItem>
                        <SelectItem value="guangzhou">广州市</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="选择区县" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="haidian">海淀区</SelectItem>
                        <SelectItem value="chaoyang">朝阳区</SelectItem>
                        <SelectItem value="dongcheng">东城区</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline">
                      定位
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 3: Transaction Settings */}
        {step === 3 && (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label className="text-base font-semibold mb-3 block">
                    自提地点设置 <span className="text-destructive">*</span>
                  </Label>
                  <div className="space-y-3">
                    {[
                      { name: '图书馆门口', icon: '📚', detail: '主图书馆正门' },
                      { name: '东门咖啡厅', icon: '☕', detail: '学校东门星巴克' },
                      { name: '体育馆', icon: '🏃', detail: '综合体育馆主入口' },
                      { name: '食堂', icon: '🍜', detail: '第一食堂门口' },
                    ].map((location) => (
                      <div key={location.name} className="flex items-center gap-3 p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                        <Checkbox id={location.name} />
                        <span className="text-2xl">{location.icon}</span>
                        <div className="flex-1">
                          <div className="font-medium">{location.name}</div>
                          <div className="text-sm text-muted-foreground">{location.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="link" size="sm" className="mt-2 h-auto p-0">
                    + 添加自定义地点
                  </Button>
                </div>

                <div>
                  <Label className="text-base font-semibold mb-3 block">
                    可自提时段 <span className="text-destructive">*</span>
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: '工作日上午', time: '9:00-12:00' },
                      { label: '工作日下午', time: '14:00-18:00' },
                      { label: '工作日晚上', time: '18:00-21:00' },
                      { label: '周末全天', time: '9:00-21:00' },
                    ].map((slot) => (
                      <div key={slot.label} className="flex items-center gap-3 p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                        <Checkbox id={slot.label} />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{slot.label}</div>
                          <div className="text-xs text-muted-foreground">{slot.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-base font-semibold mb-3 block">其他设置</Label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Checkbox id="auto-reply" />
                      <Label htmlFor="auto-reply" className="font-normal">
                        开启自动回复（买家咨询时自动发送商品信息）
                      </Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox id="hide-phone" defaultChecked />
                      <Label htmlFor="hide-phone" className="font-normal">
                        隐藏手机号（仅通过平台聊天联系）
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 4: Preview */}
        {step === 4 && (
          <div className="space-y-6">
            <Card className="shadow-apple-lg border-border/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">预览商品</h3>
                <div className="space-y-4">
                  <div className="aspect-square relative rounded-2xl overflow-hidden bg-muted">
                    {images.length > 0 ? (
                      <Image
                        src={images[0] || "/placeholder.svg"}
                        alt="Product preview"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-muted-foreground">
                        暂无图片
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">商品标题</h2>
                    <div className="flex items-baseline gap-3 mb-4">
                      <span className="text-3xl font-bold text-primary">¥9,000</span>
                      <span className="text-lg text-muted-foreground line-through">¥15,000</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-muted text-sm">95新</span>
                      <span className="px-3 py-1 rounded-full bg-muted text-sm">支持议价</span>
                      <span className="px-3 py-1 rounded-full bg-muted text-sm">可面交</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">✅</div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">发布须知</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• 请确保商品信息真实准确，虚假信息将被下架</li>
                      <li>• 商品发布后24小时内可免费修改</li>
                      <li>• 平台将对商品进行审核，通常在1小时内完成</li>
                      <li>• 遵守平台规则，诚信交易</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur">
        <div className="container flex items-center justify-between h-16">
          {step > 1 && (
            <Button variant="outline" onClick={() => setStep(step - 1)}>
              上一步
            </Button>
          )}
          <div className="flex gap-2 ml-auto">
            <Button variant="outline" onClick={handleSaveDraft}>保存草稿</Button>
            {step < 4 ? (
              <Button onClick={() => setStep(step + 1)}>
                下一步
              </Button>
            ) : (
              <Button onClick={handlePublish}>发布商品</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
