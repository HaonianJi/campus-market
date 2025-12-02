'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Bot, Save, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'

export default function AIAssistantSettingsPage() {
  const [config, setConfig] = useState({
    enabled: true,
    autoReply: true,
    replyDelay: 3,
    personality: {
      noBargin: false,
      quickResponse: true,
      friendlyTone: true,
      professionalTone: false,
    },
    customRules: {
      priceRule: '支持小刀，最多降价5%',
      tradeRule: '仅支持校内自提',
      timeRule: '工作日14:00-18:00，周末全天',
      locationRule: '图书馆门口或东门咖啡厅',
    },
    faqReplies: [
      { question: '商品还在吗？', answer: '在的，商品还在出售中，欢迎咨询！' },
      { question: '可以便宜点吗？', answer: '价格已经很实惠了，支持小刀哦~' },
    ],
    templates: {
      greeting: '你好！有什么可以帮助你的吗？',
      priceInquiry: '价格已经很实惠了，支持小刀哦~',
      availability: '商品还在，欢迎咨询！',
      meetup: '可以约在图书馆门口或东门咖啡厅，看您方便。',
      closing: '好的，期待与您的交易！',
    },
  })

  const [newFAQ, setNewFAQ] = useState({ question: '', answer: '' })

  const handleSave = async () => {
    console.log('[AI Settings] Saving config:', config)
    // TODO: 调用API保存配置
    alert('AI助手配置已保存！')
  }

  const addFAQ = () => {
    if (!newFAQ.question.trim() || !newFAQ.answer.trim()) return
    setConfig({
      ...config,
      faqReplies: [...config.faqReplies, { ...newFAQ }],
    })
    setNewFAQ({ question: '', answer: '' })
  }

  const removeFAQ = (index: number) => {
    setConfig({
      ...config,
      faqReplies: config.faqReplies.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/settings">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-blue-600" />
              <h1 className="text-xl font-bold">AI助手设置</h1>
            </div>
          </div>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Save className="h-4 w-4 mr-2" />
            保存设置
          </Button>
        </div>
      </header>

      <main className="container py-6 max-w-3xl space-y-6">
        {/* 基础设置 */}
        <Card>
          <CardHeader>
            <CardTitle>基础设置</CardTitle>
            <CardDescription>配置AI助手的基本行为</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enabled">启用AI助手</Label>
                <p className="text-sm text-muted-foreground">自动回复买家消息</p>
              </div>
              <Switch
                id="enabled"
                checked={config.enabled}
                onCheckedChange={(checked) => setConfig({ ...config, enabled: checked })}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoReply">自动回复</Label>
                <p className="text-sm text-muted-foreground">收到消息后自动回复</p>
              </div>
              <Switch
                id="autoReply"
                checked={config.autoReply}
                onCheckedChange={(checked) => setConfig({ ...config, autoReply: checked })}
              />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="replyDelay">回复延迟（秒）</Label>
              <p className="text-sm text-muted-foreground">模拟真人回复，避免过于机械</p>
              <Input
                id="replyDelay"
                type="number"
                min="0"
                max="60"
                value={config.replyDelay}
                onChange={(e) => setConfig({ ...config, replyDelay: parseInt(e.target.value) })}
              />
            </div>
          </CardContent>
        </Card>

        {/* 个性化设置 */}
        <Card>
          <CardHeader>
            <CardTitle>个性化设置</CardTitle>
            <CardDescription>设置AI的回复风格和规则</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>不接受砍价</Label>
                <p className="text-sm text-muted-foreground">AI会礼貌拒绝议价请求</p>
              </div>
              <Switch
                checked={config.personality.noBargin}
                onCheckedChange={(checked) => setConfig({
                  ...config,
                  personality: { ...config.personality, noBargin: checked }
                })}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>友好语气</Label>
                <p className="text-sm text-muted-foreground">使用亲切友好的语气</p>
              </div>
              <Switch
                checked={config.personality.friendlyTone}
                onCheckedChange={(checked) => setConfig({
                  ...config,
                  personality: { ...config.personality, friendlyTone: checked }
                })}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>专业语气</Label>
                <p className="text-sm text-muted-foreground">使用正式专业的语气</p>
              </div>
              <Switch
                checked={config.personality.professionalTone}
                onCheckedChange={(checked) => setConfig({
                  ...config,
                  personality: { ...config.personality, professionalTone: checked }
                })}
              />
            </div>
          </CardContent>
        </Card>

        {/* 交易规则 */}
        <Card>
          <CardHeader>
            <CardTitle>交易规则</CardTitle>
            <CardDescription>设置你的交易偏好，AI会自动告知买家</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="priceRule">价格规则</Label>
              <Input
                id="priceRule"
                placeholder="如：支持小刀，最多降价5%"
                value={config.customRules.priceRule}
                onChange={(e) => setConfig({
                  ...config,
                  customRules: { ...config.customRules, priceRule: e.target.value }
                })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tradeRule">交易方式</Label>
              <Input
                id="tradeRule"
                placeholder="如：仅支持校内自提"
                value={config.customRules.tradeRule}
                onChange={(e) => setConfig({
                  ...config,
                  customRules: { ...config.customRules, tradeRule: e.target.value }
                })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeRule">可交易时间</Label>
              <Input
                id="timeRule"
                placeholder="如：工作日14:00-18:00"
                value={config.customRules.timeRule}
                onChange={(e) => setConfig({
                  ...config,
                  customRules: { ...config.customRules, timeRule: e.target.value }
                })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="locationRule">交易地点</Label>
              <Input
                id="locationRule"
                placeholder="如：图书馆门口"
                value={config.customRules.locationRule}
                onChange={(e) => setConfig({
                  ...config,
                  customRules: { ...config.customRules, locationRule: e.target.value }
                })}
              />
            </div>
          </CardContent>
        </Card>

        {/* 常见问题 */}
        <Card>
          <CardHeader>
            <CardTitle>常见问题自动回复</CardTitle>
            <CardDescription>设置常见问题的自动回复内容</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {config.faqReplies.map((faq, index) => (
              <div key={index} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 space-y-1">
                    <div className="font-medium text-sm">Q: {faq.question}</div>
                    <div className="text-sm text-muted-foreground">A: {faq.answer}</div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="shrink-0"
                    onClick={() => removeFAQ(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}

            <div className="space-y-3 p-4 rounded-lg border-2 border-dashed border-slate-300">
              <Input
                placeholder="问题（如：商品还在吗？）"
                value={newFAQ.question}
                onChange={(e) => setNewFAQ({ ...newFAQ, question: e.target.value })}
              />
              <Textarea
                placeholder="回复内容"
                value={newFAQ.answer}
                onChange={(e) => setNewFAQ({ ...newFAQ, answer: e.target.value })}
                rows={2}
              />
              <Button onClick={addFAQ} variant="outline" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                添加问答
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 回复模板 */}
        <Card>
          <CardHeader>
            <CardTitle>回复模板</CardTitle>
            <CardDescription>自定义不同场景的回复模板</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="greeting">打招呼</Label>
              <Textarea
                id="greeting"
                placeholder="你好！有什么可以帮助你的吗？"
                value={config.templates.greeting}
                onChange={(e) => setConfig({
                  ...config,
                  templates: { ...config.templates, greeting: e.target.value }
                })}
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceInquiry">询价回复</Label>
              <Textarea
                id="priceInquiry"
                placeholder="价格已经很实惠了..."
                value={config.templates.priceInquiry}
                onChange={(e) => setConfig({
                  ...config,
                  templates: { ...config.templates, priceInquiry: e.target.value }
                })}
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="availability">是否在售</Label>
              <Textarea
                id="availability"
                placeholder="商品还在，欢迎咨询！"
                value={config.templates.availability}
                onChange={(e) => setConfig({
                  ...config,
                  templates: { ...config.templates, availability: e.target.value }
                })}
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* 预览 */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">AI助手预览</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Badge variant={config.enabled ? "default" : "secondary"}>
                {config.enabled ? '已启用' : '已禁用'}
              </Badge>
              {config.personality.noBargin && <Badge variant="outline">不砍价</Badge>}
              {config.personality.friendlyTone && <Badge variant="outline">友好</Badge>}
              {config.personality.professionalTone && <Badge variant="outline">专业</Badge>}
            </div>
            <p className="text-sm text-blue-900">
              当买家发送消息时，AI将在 {config.replyDelay} 秒后自动回复。
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
