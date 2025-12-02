'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, Send, HelpCircle, User, Loader2, Sparkles, Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function PlatformSupportPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '你好！我是校园二手交易平台的官方客服。有什么可以帮助你的吗？',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const quickQuestions = [
    '如何注册账号？',
    '如何发布商品？',
    '交易是否安全？',
    '如何联系卖家？',
    '支持哪些交易方式？',
    '如何申请退换货？',
  ]

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return

    const userMessage: Message = {
      role: 'user',
      content: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/ai/platform-support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          conversationHistory: messages.slice(-6).map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      const data = await response.json()

      if (data.success) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.data.reply,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, assistantMessage])
      } else {
        // 如果API失败，使用预设回复
        const fallbackMessage: Message = {
          role: 'assistant',
          content: data.fallback 
            ? '抱歉，AI客服暂时不可用。你可以查看帮助中心或联系人工客服。'
            : data.message,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, fallbackMessage])
      }
    } catch (error) {
      console.error('发送消息失败:', error)
      const errorMessage: Message = {
        role: 'assistant',
        content: '抱歉，发送消息失败。请检查网络连接后重试。',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleQuickQuestion = (question: string) => {
    sendMessage(question)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 bg-blue-600">
              <AvatarFallback className="bg-transparent">
                <HelpCircle className="h-6 w-6 text-white" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-lg font-semibold">平台客服</h1>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">官方</Badge>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  AI驱动
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-hidden bg-slate-50">
        <div className="h-full overflow-y-auto p-6">
          <div className="container max-w-3xl space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <Avatar className={`h-8 w-8 shrink-0 ${
                  message.role === 'assistant' 
                    ? 'bg-blue-600' 
                    : 'bg-slate-600'
                }`}>
                  <AvatarFallback className="bg-transparent text-white">
                    {message.role === 'assistant' ? (
                      <HelpCircle className="h-5 w-5" />
                    ) : (
                      <User className="h-5 w-5" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div className={`flex flex-col gap-1 max-w-[75%] ${message.role === 'user' ? 'items-end' : ''}`}>
                  <Card className={`${
                    message.role === 'user' 
                      ? 'bg-blue-600 text-white border-0' 
                      : 'bg-white border-slate-200'
                  }`}>
                    <CardContent className="p-3">
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    </CardContent>
                  </Card>
                  <span className="text-xs text-muted-foreground px-1">
                    {message.timestamp.toLocaleTimeString('zh-CN', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            ))}

          {loading && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-500">
                <AvatarFallback className="bg-transparent text-white">
                  <Bot className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <Card className="bg-muted">
                <CardContent className="p-3 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm text-muted-foreground">AI正在思考...</span>
                </CardContent>
              </Card>
            </div>
          )}

          {/* 快捷问题 */}
          {messages.length === 1 && !loading && (
            <div className="space-y-3 pt-4">
              <p className="text-sm text-muted-foreground text-center">你可以问我：</p>
              <div className="grid grid-cols-2 gap-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto py-3 px-4 text-sm text-left justify-start whitespace-normal"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          )}
            <div ref={scrollRef} />
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border/50 bg-white p-4">
        <form onSubmit={handleSubmit} className="container max-w-3xl">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="输入你的问题..."
              disabled={loading}
              className="flex-1 rounded-full bg-slate-100 border-0 focus-visible:ring-2 focus-visible:ring-blue-500"
            />
            <Button 
              type="submit" 
              disabled={!input.trim() || loading}
              className="rounded-full px-6 bg-blue-600 hover:bg-blue-700"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  发送
                </>
              )}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            平台官方客服 · 回答平台使用问题
          </p>
        </form>
      </div>
    </div>
  )
}
