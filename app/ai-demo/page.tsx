'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Bot, Sparkles, Send, Loader2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function AIDemoPage() {
  const [customerServiceTest, setCustomerServiceTest] = useState({
    input: '如何发布商品？',
    output: '',
    loading: false,
  })

  const [sellerReplyTest, setSellerReplyTest] = useState({
    buyerMessage: '可以便宜点吗？',
    productInfo: 'iPhone 14 Pro, ¥6500, 95新',
    output: '',
    loading: false,
  })

  const [scannerTest, setScannerTest] = useState({
    query: 'iPhone',
    output: '',
    loading: false,
  })

  // 测试AI客服
  const testCustomerService = async () => {
    setCustomerServiceTest({ ...customerServiceTest, loading: true, output: '' })
    
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: customerServiceTest.input }),
      })
      
      const data = await response.json()
      
      if (data.success) {
        setCustomerServiceTest({
          ...customerServiceTest,
          loading: false,
          output: `✅ 回复成功！\n\n${data.data.reply}\n\n模型：${data.data.model}\nToken使用：${data.data.usage?.total_tokens || 0}`,
        })
      } else {
        setCustomerServiceTest({
          ...customerServiceTest,
          loading: false,
          output: `❌ 失败：${data.message}`,
        })
      }
    } catch (error: any) {
      setCustomerServiceTest({
        ...customerServiceTest,
        loading: false,
        output: `❌ 错误：${error.message}`,
      })
    }
  }

  // 测试卖家AI回复（模拟）
  const testSellerReply = async () => {
    setSellerReplyTest({ ...sellerReplyTest, loading: true, output: '' })
    
    setTimeout(() => {
      // 模拟卖家AI回复逻辑
      const replies: Record<string, string> = {
        '可以便宜点吗': '价格已经很实惠了，支持小刀哦~ 最多可以优惠5%',
        '商品还在吗': '在的，商品还在出售中，欢迎咨询！',
        '什么时候可以自提': '工作日14:00-18:00，周末全天都可以，看您方便',
        '在哪里自提': '图书馆门口或东门咖啡厅都可以',
      }
      
      const matchedReply = Object.keys(replies).find(key => 
        sellerReplyTest.buyerMessage.includes(key)
      )
      
      const reply = matchedReply 
        ? replies[matchedReply]
        : '你好！有什么可以帮助你的吗？'
      
      setSellerReplyTest({
        ...sellerReplyTest,
        loading: false,
        output: `✅ AI自动回复（延迟3秒）\n\n${reply}\n\n来源：FAQ匹配\n个性化规则：支持小刀，最多降价5%`,
      })
    }, 1500)
  }

  // 测试AI扫货（模拟）
  const testScanner = async () => {
    setScannerTest({ ...scannerTest, loading: true, output: '' })
    
    setTimeout(() => {
      setScannerTest({
        ...scannerTest,
        loading: false,
        output: `✅ AI分析完成！\n\n找到3个超值好货：\n\n1. iPhone 14 Pro - ¥5500\n   AI评分：95分\n   理由：价格比市场价低30%，卖家信誉好\n\n2. MacBook Pro M2 - ¥9800\n   AI评分：92分\n   理由：几乎全新，配件齐全，性价比高\n\n3. AirPods Pro 2 - ¥1200\n   AI评分：88分\n   理由：热门商品，成色好，价格合理`,
      })
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <h1 className="text-xl font-bold">AI功能测试</h1>
          </div>
        </div>
      </header>

      <main className="container py-6 max-w-4xl space-y-6">
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <h3 className="font-bold">API Key已配置</h3>
                <p className="text-sm text-muted-foreground">SiliconFlow API 已就绪</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="customer-service" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="customer-service">AI客服</TabsTrigger>
            <TabsTrigger value="seller-reply">卖家AI</TabsTrigger>
            <TabsTrigger value="scanner">AI扫货</TabsTrigger>
          </TabsList>

          {/* AI客服测试 */}
          <TabsContent value="customer-service">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-blue-600" />
                  AI客服测试
                </CardTitle>
                <CardDescription>测试AI客服的对话能力</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">用户问题</label>
                  <Input
                    value={customerServiceTest.input}
                    onChange={(e) => setCustomerServiceTest({ ...customerServiceTest, input: e.target.value })}
                    placeholder="输入问题..."
                  />
                </div>
                <Button 
                  onClick={testCustomerService} 
                  disabled={customerServiceTest.loading}
                  className="w-full"
                >
                  {customerServiceTest.loading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      AI思考中...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      测试AI客服
                    </>
                  )}
                </Button>
                {customerServiceTest.output && (
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <pre className="text-sm whitespace-pre-wrap">{customerServiceTest.output}</pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 卖家AI测试 */}
          <TabsContent value="seller-reply">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-green-600" />
                  卖家AI自动回复测试
                </CardTitle>
                <CardDescription>测试卖家AI助手的自动回复功能</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">买家消息</label>
                  <Input
                    value={sellerReplyTest.buyerMessage}
                    onChange={(e) => setSellerReplyTest({ ...sellerReplyTest, buyerMessage: e.target.value })}
                    placeholder="买家发送的消息..."
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">商品信息</label>
                  <Input
                    value={sellerReplyTest.productInfo}
                    onChange={(e) => setSellerReplyTest({ ...sellerReplyTest, productInfo: e.target.value })}
                    placeholder="商品标题, 价格, 成色"
                  />
                </div>
                <Button 
                  onClick={testSellerReply} 
                  disabled={sellerReplyTest.loading}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {sellerReplyTest.loading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      生成回复中...
                    </>
                  ) : (
                    <>
                      <Bot className="h-4 w-4 mr-2" />
                      测试卖家AI
                    </>
                  )}
                </Button>
                {sellerReplyTest.output && (
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                    <pre className="text-sm whitespace-pre-wrap text-green-900">{sellerReplyTest.output}</pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI扫货测试 */}
          <TabsContent value="scanner">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  AI扫货助手测试
                </CardTitle>
                <CardDescription>测试AI发现超值好货的能力</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">搜索关键词</label>
                  <Input
                    value={scannerTest.query}
                    onChange={(e) => setScannerTest({ ...scannerTest, query: e.target.value })}
                    placeholder="如：iPhone、相机、笔记本..."
                  />
                </div>
                <Button 
                  onClick={testScanner} 
                  disabled={scannerTest.loading}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  {scannerTest.loading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      AI分析中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      测试AI扫货
                    </>
                  )}
                </Button>
                {scannerTest.output && (
                  <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                    <pre className="text-sm whitespace-pre-wrap text-purple-900">{scannerTest.output}</pre>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* 快捷链接 */}
        <div className="grid grid-cols-3 gap-4">
          <Link href="/ai-assistant">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 text-center">
                <Bot className="h-10 w-10 text-blue-600 mx-auto mb-2" />
                <div className="font-medium">AI客服</div>
                <div className="text-xs text-muted-foreground">24小时在线</div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/settings/ai-assistant">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 text-center">
                <Bot className="h-10 w-10 text-green-600 mx-auto mb-2" />
                <div className="font-medium">卖家AI</div>
                <div className="text-xs text-muted-foreground">自动回复设置</div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/ai-scanner">
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardContent className="p-6 text-center">
                <Sparkles className="h-10 w-10 text-purple-600 mx-auto mb-2" />
                <div className="font-medium">AI扫货</div>
                <div className="text-xs text-muted-foreground">发现好货</div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  )
}
