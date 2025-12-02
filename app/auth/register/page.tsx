'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Mail, Lock, Eye, EyeOff, User, GraduationCap, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    studentId: '',
    email: '',
    name: '',
    password: '',
    confirmPassword: '',
    verificationCode: '',
    agreeTerms: false
  })

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      console.log('[Register] Step 1 completed:', { studentId: formData.studentId, email: formData.email })
      setStep(2)
    } else {
      console.log('[Register] Registration completed:', formData)
      router.push('/auth/verification')
    }
  }

  const sendVerificationCode = () => {
    console.log('[Register] Sending verification code to:', formData.email)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 mb-8 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="h-4 w-4" />
          返回首页
        </Link>

        <Card className="shadow-apple-lg border-border/50">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-apple">
                <span className="text-3xl font-semibold text-primary-foreground">二</span>
              </div>
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">创建账号</CardTitle>
            <CardDescription>
              {step === 1 ? '使用学号和校园邮箱注册' : '完善个人信息'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex items-center justify-center gap-2">
                <div className={`flex items-center justify-center h-8 w-8 rounded-full ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {step > 1 ? '✓' : '1'}
                </div>
                <div className={`h-0.5 w-12 ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
                <div className={`flex items-center justify-center h-8 w-8 rounded-full ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  2
                </div>
              </div>
            </div>

            <form onSubmit={handleNext} className="space-y-4">
              {step === 1 ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="studentId">学号 <span className="text-destructive">*</span></Label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="studentId"
                        type="text"
                        placeholder="请输入学号"
                        className="pl-10"
                        value={formData.studentId}
                        onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                        required
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">学号将用于校园认证</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">校园邮箱 <span className="text-destructive">*</span></Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@university.edu.cn"
                        className="pl-10"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">请使用学校官方邮箱</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="verificationCode">验证码 <span className="text-destructive">*</span></Label>
                    <div className="flex gap-2">
                      <Input
                        id="verificationCode"
                        type="text"
                        placeholder="请输入验证码"
                        value={formData.verificationCode}
                        onChange={(e) => setFormData({ ...formData, verificationCode: e.target.value })}
                        required
                      />
                      <Button type="button" variant="outline" onClick={sendVerificationCode} className="whitespace-nowrap">
                        发送验证码
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-primary mt-0.5" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">校园认证说明</p>
                        <p className="text-xs text-muted-foreground">
                          完成校园认证后，您的头像旁将显示「校园认证」徽章，提高交易可信度
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="name">昵称 <span className="text-destructive">*</span></Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="请输入昵称"
                        className="pl-10"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">密码 <span className="text-destructive">*</span></Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="至少8位，包含字母和数字"
                        className="pl-10 pr-10"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">确认密码 <span className="text-destructive">*</span></Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="再次输入密码"
                        className="pl-10 pr-10"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="agreeTerms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked as boolean })}
                      required
                    />
                    <Label htmlFor="agreeTerms" className="text-sm font-normal cursor-pointer leading-relaxed">
                      我已阅读并同意{' '}
                      <Link href="/terms" className="text-primary hover:underline">
                        用户协议
                      </Link>{' '}
                      和{' '}
                      <Link href="/privacy" className="text-primary hover:underline">
                        隐私政策
                      </Link>
                    </Label>
                  </div>
                </>
              )}

              <div className="flex gap-3">
                {step === 2 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 rounded-full transition-apple hover:shadow-apple active-press"
                    onClick={() => setStep(1)}
                  >
                    上一步
                  </Button>
                )}
                <Button type="submit" className="flex-1 rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press">
                  {step === 1 ? '下一步' : '完成注册'}
                </Button>
              </div>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">已有账号？</span>{' '}
              <Link href="/auth/login" className="text-primary hover:underline font-medium">
                立即登录
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
