'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, MapPin, Plus, Edit, Trash2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

export default function AddressesPage() {
  const [addresses, setAddresses] = useState([
    {
      id: '1',
      name: '图书馆门口',
      detail: '主图书馆正门，靠近咖啡厅',
      isDefault: true,
      type: 'preset',
      icon: '📚'
    },
    {
      id: '2',
      name: '东门咖啡厅',
      detail: '学校东门星巴克咖啡厅',
      isDefault: false,
      type: 'preset',
      icon: '☕'
    },
    {
      id: '3',
      name: '体育馆',
      detail: '综合体育馆主入口',
      isDefault: false,
      type: 'preset',
      icon: '🏃'
    },
    {
      id: '4',
      name: '宿舍楼下',
      detail: '12号宿舍楼一楼大厅',
      isDefault: false,
      type: 'custom',
      icon: '🏠'
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    detail: '',
    icon: '📍'
  })

  const presetLocations = [
    { name: '图书馆门口', detail: '主图书馆正门，靠近咖啡厅', icon: '📚' },
    { name: '东门咖啡厅', detail: '学校东门星巴克咖啡厅', icon: '☕' },
    { name: '体育馆', detail: '综合体育馆主入口', icon: '🏃' },
    { name: '西门便利店', detail: '西门7-11便利店门口', icon: '🏪' },
    { name: '食堂', detail: '第一食堂门口', icon: '🍜' },
    { name: '教学楼', detail: 'A栋教学楼大厅', icon: '🏫' },
  ]

  const handleSetDefault = (id: string) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })))
  }

  const handleDelete = (id: string) => {
    setAddresses(addresses.filter(addr => addr.id !== id))
  }

  const handleSave = () => {
    if (editingAddress) {
      setAddresses(addresses.map(addr => 
        addr.id === editingAddress.id 
          ? { ...addr, ...formData }
          : addr
      ))
    } else {
      const newAddress = {
        id: Date.now().toString(),
        ...formData,
        isDefault: addresses.length === 0,
        type: 'custom'
      }
      setAddresses([...addresses, newAddress])
    }
    setIsAddDialogOpen(false)
    setEditingAddress(null)
    setFormData({ name: '', detail: '', icon: '📍' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="rounded-full transition-apple hover:bg-muted/80 active-press">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold tracking-tight">地址管理</h1>
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button
                size="sm"
                className="rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press"
                onClick={() => {
                  setEditingAddress(null)
                  setFormData({ name: '', detail: '', icon: '📍' })
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                添加地址
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{editingAddress ? '编辑地址' : '添加自提地址'}</DialogTitle>
                <DialogDescription>
                  选择预设地点或添加自定义校园地址
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>快速选择预设地点</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {presetLocations.map((location) => (
                      <Button
                        key={location.name}
                        variant="outline"
                        className="justify-start h-auto py-3 px-4"
                        onClick={() => setFormData(location)}
                      >
                        <span className="text-2xl mr-2">{location.icon}</span>
                        <div className="text-left">
                          <div className="font-medium text-sm">{location.name}</div>
                          <div className="text-xs text-muted-foreground line-clamp-1">{location.detail}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">或自定义</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">地点名称 <span className="text-destructive">*</span></Label>
                  <Input
                    id="name"
                    placeholder="例如：图书馆门口"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="detail">详细说明</Label>
                  <Textarea
                    id="detail"
                    placeholder="补充详细位置信息，方便交易双方找到..."
                    value={formData.detail}
                    onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>选择图标</Label>
                  <div className="flex gap-2 flex-wrap">
                    {['📍', '📚', '☕', '🏃', '🏪', '🍜', '🏫', '🏠', '🎓', '🚪'].map((icon) => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setFormData({ ...formData, icon })}
                        className={`text-2xl p-2 rounded-lg border-2 transition-all ${
                          formData.icon === icon
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 rounded-full"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  取消
                </Button>
                <Button
                  className="flex-1 rounded-full shadow-apple"
                  onClick={handleSave}
                  disabled={!formData.name}
                >
                  保存
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="container py-6 max-w-3xl">
        <div className="mb-4 text-sm text-muted-foreground">
          共 <span className="font-semibold text-foreground">{addresses.length}</span> 个自提地址
        </div>

        <div className="space-y-3">
          {addresses.map((address) => (
            <Card key={address.id} className="shadow-apple border-border/50">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{address.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{address.name}</h3>
                      {address.isDefault && (
                        <Badge variant="secondary" className="rounded-full">
                          <Check className="h-3 w-3 mr-1" />
                          默认
                        </Badge>
                      )}
                      {address.type === 'preset' && (
                        <Badge variant="outline" className="rounded-full text-xs">
                          热门地点
                        </Badge>
                      )}
                    </div>
                    {address.detail && (
                      <p className="text-sm text-muted-foreground mb-3">{address.detail}</p>
                    )}
                    <div className="flex gap-2">
                      {!address.isDefault && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 rounded-full"
                          onClick={() => handleSetDefault(address.id)}
                        >
                          设为默认
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 rounded-full"
                        onClick={() => {
                          setEditingAddress(address)
                          setFormData({
                            name: address.name,
                            detail: address.detail,
                            icon: address.icon
                          })
                          setIsAddDialogOpen(true)
                        }}
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        编辑
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 rounded-full text-destructive hover:text-destructive"
                        onClick={() => handleDelete(address.id)}
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        删除
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {addresses.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📍</div>
            <h3 className="text-xl font-semibold mb-2">还没有自提地址</h3>
            <p className="text-muted-foreground mb-6">添加常用自提地点，交易更便捷</p>
          </div>
        )}
      </main>
    </div>
  )
}
