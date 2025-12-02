'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

export default function FeedbackPage() {
  const [type, setType] = useState('suggestion')
  const [content, setContent] = useState('')

  const handleSubmit = () => {
    console.log('[Feedback] Submitting:', { type, content })
    alert('感谢您的反馈！')
    setContent('')
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/settings">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">意见反馈</h1>
        </div>
      </header>

      <main className="container py-8 max-w-2xl space-y-6">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-3">
              <Label>反馈类型</Label>
              <RadioGroup value={type} onValueChange={setType} className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="suggestion" id="suggestion" />
                  <Label htmlFor="suggestion">功能建议</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="bug" id="bug" />
                  <Label htmlFor="bug">问题反馈</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other">其他</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-3">
              <Label htmlFor="content">反馈内容</Label>
              <Textarea
                id="content"
                placeholder="请详细描述您的建议或遇到的问题..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[200px]"
              />
            </div>

            <Button onClick={handleSubmit} disabled={!content.trim()} className="w-full">
              <Send className="h-4 w-4 mr-2" />
              提交反馈
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
