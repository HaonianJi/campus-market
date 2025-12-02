'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Camera, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function EditProfilePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '张小雨',
    bio: '热爱摄影的二手数码爱好者，诚信交易',
    avatar: '/asian-female-avatar.png'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[EditProfile] Saving:', formData)
    router.push('/profile')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold tracking-tight">编辑资料</h1>
        </div>
      </header>

      <main className="container py-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="shadow-apple border-border/50">
            <CardContent className="p-6">
              <div className="flex flex-col items-center gap-4 mb-6">
                <div className="relative">
                  <Avatar className="h-32 w-32 ring-4 ring-background shadow-apple-lg">
                    <AvatarImage src={formData.avatar || "/placeholder.svg"} alt={formData.name} />
                    <AvatarFallback className="text-3xl">{formData.name[0]}</AvatarFallback>
                  </Avatar>
                  <button
                    type="button"
                    className="absolute bottom-0 right-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-apple transition-apple hover:shadow-apple-lg active-press"
                  >
                    <Camera className="h-5 w-5" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">点击更换头像</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">昵称 <span className="text-destructive">*</span></Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="请输入昵称"
                    className="mt-2"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="bio">个性签名</Label>
                  <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="介绍一下自己..."
                    className="mt-2 min-h-[100px]"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    {formData.bio.length}/100
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-apple border-border/50">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">账号信息</h3>
              <div className="space-y-4">
                <div>
                  <Label>学号</Label>
                  <div className="mt-2 p-3 rounded-lg bg-muted text-muted-foreground">
                    2021****123（已认证，不可修改）
                  </div>
                </div>
                <div>
                  <Label>校园邮箱</Label>
                  <div className="mt-2 p-3 rounded-lg bg-muted text-muted-foreground">
                    zhang****@university.edu.cn（已认证，不可修改）
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1 rounded-full transition-apple hover:shadow-apple active-press"
              onClick={() => router.back()}
            >
              取消
            </Button>
            <Button
              type="submit"
              className="flex-1 rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press"
            >
              保存
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
