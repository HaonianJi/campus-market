'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Trash2, Grid3x3, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { ProductCard } from '@/components/product-card'

export default function FavoritesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [isSelecting, setIsSelecting] = useState(false)

  const favorites = [
    {
      id: '1',
      title: 'iPhone 14 Pro 256GB',
      price: 4999,
      originalPrice: 7999,
      image: '/iphone-14-pro-space-black.jpg',
      location: '北京·海淀区',
      condition: '9成新',
      views: 1234,
      seller: { name: '王先生', rating: 4.9, avatar: '/asian-male-avatar.png' }
    },
    {
      id: '2',
      title: '索尼A7M3微单相机',
      price: 8800,
      originalPrice: 15000,
      image: '/sony-a7iii.png',
      location: '上海·浦东新区',
      condition: '95新',
      views: 856,
      seller: { name: '张小雨', rating: 4.8, avatar: '/asian-female-avatar.png' }
    },
    {
      id: '3',
      title: 'MacBook Pro M2 16寸',
      price: 12999,
      originalPrice: 19999,
      image: '/macbook-pro-laptop-silver.jpg',
      location: '深圳·南山区',
      condition: '全新',
      views: 2103,
      seller: { name: '李明', rating: 5.0, avatar: '/asian-businessman-avatar.jpg' }
    },
  ]

  const handleSelectAll = () => {
    if (selectedIds.length === favorites.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(favorites.map(f => f.id))
    }
  }

  const handleDelete = () => {
    console.log('[Favorites] Deleting:', selectedIds)
    setSelectedIds([])
    setIsSelecting(false)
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
            <h1 className="text-xl font-bold tracking-tight">我的收藏</h1>
          </div>

          <div className="flex items-center gap-2">
            {isSelecting ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSelectAll}
                  className="rounded-full transition-apple hover:bg-muted/80 active-press"
                >
                  {selectedIds.length === favorites.length ? '取消全选' : '全选'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsSelecting(false)
                    setSelectedIds([])
                  }}
                  className="rounded-full transition-apple hover:bg-muted/80 active-press"
                >
                  取消
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSelecting(true)}
                  className="rounded-full transition-apple hover:bg-muted/80 active-press"
                >
                  管理
                </Button>
                <div className="hidden md:flex items-center gap-1 border border-border/50 rounded-full p-1 bg-muted/30">
                  <Button
                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                    size="icon"
                    className="h-8 w-8 rounded-full transition-apple active-press"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                    size="icon"
                    className="h-8 w-8 rounded-full transition-apple active-press"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="container py-6">
        <div className="mb-4 text-sm text-muted-foreground">
          共收藏 <span className="font-semibold text-foreground">{favorites.length}</span> 件商品
          {selectedIds.length > 0 && (
            <span className="ml-2">
              已选择 <span className="font-semibold text-primary">{selectedIds.length}</span> 件
            </span>
          )}
        </div>

        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
          : 'space-y-4'
        }>
          {favorites.map((product) => (
            <div key={product.id} className="relative">
              {isSelecting && (
                <div className="absolute top-3 left-3 z-10">
                  <Checkbox
                    checked={selectedIds.includes(product.id)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedIds([...selectedIds, product.id])
                      } else {
                        setSelectedIds(selectedIds.filter(id => id !== product.id))
                      }
                    }}
                    className="h-6 w-6 rounded-full bg-background/80 backdrop-blur-sm border-2"
                  />
                </div>
              )}
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {favorites.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">💝</div>
            <h3 className="text-xl font-semibold mb-2">还没有收藏商品</h3>
            <p className="text-muted-foreground mb-6">快去发现心仪的宝贝吧</p>
            <Link href="/browse">
              <Button className="rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press">
                去逛逛
              </Button>
            </Link>
          </div>
        )}
      </main>

      {isSelecting && selectedIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 glass-effect shadow-apple-xl">
          <div className="container flex items-center justify-between h-16">
            <span className="text-sm">
              已选择 <span className="font-semibold text-primary">{selectedIds.length}</span> 件商品
            </span>
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="rounded-full shadow-apple transition-apple hover:shadow-apple-lg active-press"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              删除
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
