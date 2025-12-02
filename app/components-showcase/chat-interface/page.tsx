'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Send, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export default function ChatInterfaceShowcase() {
  const [testMessage, setTestMessage] = useState('')
  const [messages, setMessages] = useState([
    { sender: 'other', content: '相机还在吗？', time: '14:20' },
    { sender: 'me', content: '在的，有什么问题可以问我', time: '14:21' },
  ])

  const sendTestMessage = () => {
    if (!testMessage.trim()) return
    setMessages([...messages, { 
      sender: 'me', 
      content: testMessage, 
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }])
    setTestMessage('')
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
          <h1 className="text-xl font-bold">聊天界面 - 详细展示</h1>
        </div>
      </header>

      <main className="container py-8 max-w-4xl space-y-8">
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">聊天界面组件</h2>
            <p className="text-muted-foreground mb-4">
              实时消息聊天系统，支持文本、图片、AI建议等功能
            </p>
            <div className="flex gap-2">
              <Badge>app/messages/page.tsx</Badge>
              <Badge variant="outline">业务组件</Badge>
            </div>
          </CardContent>
        </Card>

        {/* 真实聊天界面演示 */}
        <Card>
          <CardHeader>
            <CardTitle>实际效果演示（可交互）</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-[400px] overflow-y-auto p-4 bg-slate-50 rounded-lg">
              {messages.map((msg, index) => (
                <div key={index} className={`flex gap-3 ${msg.sender === 'me' ? 'flex-row-reverse' : ''}`}>
                  <Avatar className={`h-8 w-8 ${msg.sender === 'me' ? 'bg-slate-600' : 'bg-blue-600'}`}>
                    <AvatarFallback className="bg-transparent text-white text-xs">
                      {msg.sender === 'me' ? '我' : 'TA'}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`flex flex-col gap-1 max-w-[70%] ${msg.sender === 'me' ? 'items-end' : ''}`}>
                    <Card className={msg.sender === 'me' ? 'bg-blue-600 text-white border-0' : 'bg-white border-slate-200'}>
                      <CardContent className="p-3">
                        <p className="text-sm">{msg.content}</p>
                      </CardContent>
                    </Card>
                    <span className="text-xs text-muted-foreground px-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <Input
                value={testMessage}
                onChange={(e) => setTestMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendTestMessage()}
                placeholder="输入消息测试..."
                className="flex-1 rounded-full bg-slate-100 border-0"
              />
              <Button onClick={sendTestMessage} className="rounded-full px-6 bg-blue-600 hover:bg-blue-700">
                <Send className="h-4 w-4 mr-2" />
                发送
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 设计说明 */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>配色方案</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-600" />
                <div>
                  <p className="font-medium text-sm">用户消息</p>
                  <code className="text-xs text-muted-foreground">bg-blue-600</code>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-white border-2 border-slate-200" />
                <div>
                  <p className="font-medium text-sm">对方消息</p>
                  <code className="text-xs text-muted-foreground">bg-white</code>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>交互逻辑</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• 输入消息按Enter发送</p>
              <p>• 消息自动添加到列表</p>
              <p>• 自动滚动到最新消息</p>
              <p>• 时间戳自动生成</p>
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
