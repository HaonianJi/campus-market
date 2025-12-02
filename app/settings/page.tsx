'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  ChevronLeft, 
  User, 
  Bell, 
  Shield, 
  Moon, 
  Globe, 
  HelpCircle, 
  FileText, 
  LogOut,
  ChevronRight,
  Smartphone,
  Lock,
  Bot,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

export default function SettingsPage() {
  const router = useRouter()
  const [notifications, setNotifications] = useState({
    message: true,
    order: true,
    promotion: false,
    system: true,
  })
  const [darkMode, setDarkMode] = useState(false)

  const handleLogout = () => {
    console.log('[Settings] Logging out')
    // TODO: 清除token和用户状态
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">设置</h1>
        </div>
      </header>

      <main className="container py-6 max-w-2xl space-y-6">
        {/* 账号与安全 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-500" />
              账号与安全
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            <Link href="/settings/account" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <span>账号信息</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/settings/password" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <Lock className="h-5 w-5 text-muted-foreground" />
                <span>修改密码</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/settings/bindphone" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-muted-foreground" />
                <span>绑定手机</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-sm">未绑定</span>
                <ChevronRight className="h-5 w-5" />
              </div>
            </Link>
          </CardContent>
        </Card>

        {/* AI助手 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bot className="h-5 w-5 text-purple-500" />
              AI智能助手
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            <Link href="/settings/ai-assistant" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <Bot className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">卖家AI助手</div>
                  <div className="text-sm text-muted-foreground">自动回复买家消息</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/ai-scanner" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">AI扫货助手</div>
                  <div className="text-sm text-muted-foreground">发现超值好货</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
          </CardContent>
        </Card>

        {/* 通知设置 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="h-5 w-5 text-blue-500" />
              通知设置
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="notification-message">私信通知</Label>
              <Switch
                id="notification-message"
                checked={notifications.message}
                onCheckedChange={(checked) => setNotifications({ ...notifications, message: checked })}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="notification-order">订单通知</Label>
              <Switch
                id="notification-order"
                checked={notifications.order}
                onCheckedChange={(checked) => setNotifications({ ...notifications, order: checked })}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="notification-promotion">优惠活动</Label>
              <Switch
                id="notification-promotion"
                checked={notifications.promotion}
                onCheckedChange={(checked) => setNotifications({ ...notifications, promotion: checked })}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="notification-system">系统通知</Label>
              <Switch
                id="notification-system"
                checked={notifications.system}
                onCheckedChange={(checked) => setNotifications({ ...notifications, system: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* 通用设置 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-500" />
              通用设置
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-muted-foreground" />
                <Label htmlFor="dark-mode">深色模式</Label>
              </div>
              <Switch
                id="dark-mode"
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>
            <Separator />
            <Link href="/settings/language" className="flex items-center justify-between py-1 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <span>语言</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-sm">简体中文</span>
                <ChevronRight className="h-5 w-5" />
              </div>
            </Link>
          </CardContent>
        </Card>

        {/* 帮助与反馈 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-blue-500" />
              帮助与反馈
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            <Link href="/help" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-muted-foreground" />
                <span>帮助中心</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/feedback" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <span>意见反馈</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/about" className="flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 -mx-2">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <span>关于我们</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-sm">v1.0.0</span>
                <ChevronRight className="h-5 w-5" />
              </div>
            </Link>
          </CardContent>
        </Card>

        {/* 退出登录 */}
        <Button 
          variant="outline" 
          className="w-full h-12 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/30"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5 mr-2" />
          退出登录
        </Button>

        {/* 版本信息 */}
        <p className="text-center text-sm text-muted-foreground">
          校园二手交易平台 v1.0.0
        </p>
      </main>
    </div>
  )
}
