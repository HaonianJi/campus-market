'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function BindPhonePage() {
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [countdown, setCountdown] = useState(0)

  const sendCode = () => {
    if (!phone || phone.length !== 11) {
      alert('请输入正确的手机号')
      return
    }
    console.log('[Settings] Sending verification code to:', phone)
    setCountdown(60)
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleBind = () => {
    if (!phone || !code) {
      alert('请填写完整信息')
      return
    }
    console.log('[Settings] Binding phone:', phone, code)
    alert('绑定成功！')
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
          <h1 className="text-xl font-bold">绑定手机</h1>
        </div>
      </header>

      <main className="container py-6 max-w-md space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              绑定手机号
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">手机号</Label>
              <Input 
                id="phone" 
                type="tel"
                placeholder="请输入手机号"
                maxLength={11}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">验证码</Label>
              <div className="flex gap-3">
                <Input 
                  id="code" 
                  placeholder="请输入验证码"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                />
                <Button 
                  variant="outline" 
                  onClick={sendCode}
                  disabled={countdown > 0}
                  className="shrink-0"
                >
                  {countdown > 0 ? `${countdown}s` : '发送验证码'}
                </Button>
              </div>
            </div>
            <Button onClick={handleBind} className="w-full">
              确认绑定
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-sm text-muted-foreground">
            <p>绑定手机号后，您可以：</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>使用手机号登录</li>
              <li>找回密码</li>
              <li>接收交易通知</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
