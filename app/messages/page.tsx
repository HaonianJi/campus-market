'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, Search, MoreVertical, Phone, Send, ImageIcon, Smile, Bot, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

interface ChatMessage {
  id: string
  sender: 'me' | 'other'
  content: string
  time: string
}

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState('1')
  const [message, setMessage] = useState('')
  const [showAIHelper, setShowAIHelper] = useState(false)
  const [aiSuggestion, setAiSuggestion] = useState('')
  const [loadingAI, setLoadingAI] = useState(false)
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>({
    '1': [
      { id: '1', sender: 'other', content: '相机还在吗？', time: '14:20' },
      { id: '2', sender: 'me', content: '在的，有什么问题可以问我', time: '14:21' },
      { id: '3', sender: 'other', content: '成色怎么样？有什么问题吗？', time: '14:22' },
      { id: '4', sender: 'me', content: '95新，功能完好，只有成色使用痕迹，不影响使用', time: '14:23' },
      { id: '5', sender: 'other', content: '那机器还在吗？可以预约看货吗', time: '14:25' },
    ],
    '2': [
      { id: '1', sender: 'other', content: '好的，什么时候可以面交', time: '10:30' },
      { id: '2', sender: 'me', content: '今天下午或明天都可以', time: '10:32' },
    ],
    '3': [
      { id: '1', sender: 'other', content: '我已经付款了', time: '09:15' },
      { id: '2', sender: 'me', content: '收到了，谢谢！', time: '09:20' },
    ],
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const aiSuggestions = [
    { question: '商品还在吗？', answer: '在的，商品还在出售中，欢迎咨询！' },
    { question: '可以便宜点吗？', answer: '价格已经很实惠了，支持小刀哦~' },
    { question: '什么时候可以自提？', answer: '工作日下午和周末都可以，具体时间可以协商。' },
    { question: '在哪里自提？', answer: '图书馆门口或东门咖啡厅都可以，看您方便。' },
  ]

  const chats = [
    {
      id: '1',
      user: { name: '张小雨', avatar: '/asian-female-avatar.png' },
      lastMessage: '相机还在吗？可以便宜点吗',
      time: '5分钟前',
      unread: 2,
      product: { id: '2', title: '索尼A7M3微单相机', image: '/sony-a7iii.png' }
    },
    {
      id: '2',
      user: { name: '李明', avatar: '/asian-businessman-avatar.jpg' },
      lastMessage: '好的，什么时候可以面交',
      time: '1小时前',
      unread: 0,
      product: { id: '3', title: 'MacBook Pro M2', image: '/macbook-pro-laptop-silver.jpg' }
    },
    {
      id: '3',
      user: { name: '王先生', avatar: '/asian-male-avatar.png' },
      lastMessage: '我已经付款了',
      time: '3小时前',
      unread: 1,
      product: { id: '1', title: 'iPhone 14 Pro', image: '/iphone-14-pro-space-black.jpg' }
    }
  ]

  const currentChat = chats.find(chat => chat.id === selectedChat)
  const currentMessages = chatMessages[selectedChat] || []

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentMessages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'me',
      content: message.trim(),
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    }

    setChatMessages(prev => ({
      ...prev,
      [selectedChat]: [...(prev[selectedChat] || []), newMessage],
    }))

    setMessage('')
    setAiSuggestion('')
  }

  // 获取AI建议回复
  const getAISuggestion = async () => {
    const currentChat = chats.find(c => c.id === selectedChat)
    if (!currentChat) return

    setLoadingAI(true)
    setAiSuggestion('')

    try {
      const lastBuyerMessage = currentMessages.filter(m => m.sender === 'other').pop()
      
      const response = await fetch('/api/ai/seller-reply-simple', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerMessage: lastBuyerMessage?.content || '你好',
          productInfo: {
            title: currentChat.product.title,
            price: 9000,
            condition: '95新',
            location: '北京·海淀区',
          },
          sellerConfig: {
            noBargin: false,
            friendlyTone: true,
            priceRule: '支持小刀，最多降价5%',
            tradeRule: '仅支持校内自提',
            timeRule: '工作日14:00-18:00，周末全天',
            locationRule: '图书馆门口或东门咖啡厅',
          },
        }),
      })

      const data = await response.json()

      if (data.success) {
        setAiSuggestion(data.data.reply)
      } else {
        setAiSuggestion('获取AI建议失败，请稍后重试')
      }
    } catch (error) {
      console.error('AI建议错误:', error)
      setAiSuggestion('网络错误，请稍后重试')
    } finally {
      setLoadingAI(false)
    }
  }

  // 使用AI建议
  const useAISuggestion = () => {
    setMessage(aiSuggestion)
    setShowAIHelper(false)
    setAiSuggestion('')
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">消息</h1>
          </div>
          
          <div className="relative flex-1 max-w-md mx-8">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="搜索聊天记录..."
              className="pl-10 rounded-full bg-muted/50 border-0"
            />
          </div>

          <div className="text-sm text-muted-foreground">
            未读: <span className="font-semibold text-blue-600">3</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* 左侧聊天列表 */}
        <div className="w-80 border-r border-border/50 flex flex-col bg-slate-50">
          {/* AI客服入口 */}
          <Link href="/ai-assistant" className="p-4 border-b border-border/50 hover:bg-white transition-colors">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-md">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">AI客服助手</span>
                  <Badge className="text-xs bg-blue-100 text-blue-700">智能</Badge>
                </div>
                <p className="text-sm text-muted-foreground">24小时在线，即时响应</p>
              </div>
            </div>
          </Link>
          
          {/* 聊天列表 */}
          <ScrollArea className="flex-1">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`w-full p-4 flex items-start gap-3 transition-colors hover:bg-white ${
                  selectedChat === chat.id ? 'bg-white border-l-4 border-blue-500' : ''
                }`}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={chat.user.avatar} />
                    <AvatarFallback>{chat.user.name[0]}</AvatarFallback>
                  </Avatar>
                  {chat.unread > 0 && (
                    <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-xs text-white flex items-center justify-center font-medium">
                      {chat.unread}
                    </div>
                  )}
                </div>

                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold">{chat.user.name}</span>
                    <span className="text-xs text-muted-foreground">{chat.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate mb-2">
                    {chat.lastMessage}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded bg-muted flex items-center justify-center overflow-hidden">
                      <Image
                        src={chat.product.image}
                        alt={chat.product.title}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground truncate flex-1">
                      {chat.product.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </ScrollArea>
        </div>

        {/* 右侧聊天窗口 */}
        <div className="flex-1 flex flex-col">
          {/* 聊天头部 */}
          <div className="border-b border-border/50 px-6 py-4 bg-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={currentChat?.user.avatar} />
                  <AvatarFallback>{currentChat?.user.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{currentChat?.user.name}</div>
                  <div className="text-sm text-green-600">在线</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* 商品卡片 */}
            {currentChat?.product && (
              <Link href={`/product/${currentChat.product.id}`}>
                <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-3 hover:bg-slate-100 transition-colors border border-slate-200">
                  <div className="w-14 h-14 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                    <Image
                      src={currentChat.product.image}
                      alt={currentChat.product.title}
                      width={56}
                      height={56}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm mb-1">聊天商品</div>
                    <div className="text-sm text-muted-foreground truncate">{currentChat.product.title}</div>
                  </div>
                  <Button size="sm" variant="outline" className="rounded-full shrink-0">
                    查看详情
                  </Button>
                </div>
              </Link>
            )}
          </div>

          {/* 消息区域 */}
          <ScrollArea className="flex-1 p-6 bg-slate-50">
            <div className="space-y-4 max-w-4xl mx-auto">
              {currentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[70%] ${msg.sender === 'me' ? 'flex-row-reverse' : ''}`}>
                    {msg.sender === 'other' && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={currentChat?.user.avatar} />
                        <AvatarFallback>{currentChat?.user.name[0]}</AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                      <div className={`rounded-2xl px-4 py-2.5 ${
                        msg.sender === 'me' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white border border-slate-200'
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                      </div>
                      <span className="text-xs text-muted-foreground mt-1 px-1">{msg.time}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* 输入区域 */}
          <div className="border-t border-border/50 p-4 bg-white">
            {/* 工具栏 */}
            <div className="flex items-center gap-2 mb-3">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ImageIcon className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Smile className="h-5 w-5" />
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <Button 
                variant={showAIHelper ? "secondary" : "ghost"} 
                size="sm" 
                className="rounded-full gap-1.5"
                onClick={() => setShowAIHelper(!showAIHelper)}
              >
                <Bot className="h-4 w-4" />
                AI智能回复
              </Button>
            </div>

            {/* 卖家AI建议 */}
            {showAIHelper && (
              <div className="mb-3 p-4 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-bold text-green-900">卖家AI建议回复</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowAIHelper(false)}
                  >
                    关闭
                  </Button>
                </div>
                
                {!aiSuggestion && !loadingAI && (
                  <Button 
                    onClick={getAISuggestion}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <Bot className="h-4 w-4 mr-2" />
                    生成AI回复
                  </Button>
                )}
                
                {loadingAI && (
                  <div className="flex items-center justify-center gap-2 py-4">
                    <Loader2 className="h-5 w-5 animate-spin text-green-600" />
                    <span className="text-sm text-green-700">AI正在生成回复...</span>
                  </div>
                )}
                
                {aiSuggestion && (
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-white border border-green-200">
                      <p className="text-sm text-slate-700 leading-relaxed">{aiSuggestion}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={useAISuggestion}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        使用此回复
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={getAISuggestion}
                      >
                        重新生成
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 输入框 */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                placeholder="输入消息..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 rounded-full bg-slate-100 border-0 focus-visible:ring-2 focus-visible:ring-blue-500"
              />
              <Button 
                type="submit"
                className="rounded-full px-6 bg-blue-600 hover:bg-blue-700"
                disabled={!message.trim()}
              >
                <Send className="h-4 w-4 mr-2" />
                发送
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
