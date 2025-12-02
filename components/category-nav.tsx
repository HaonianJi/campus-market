'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

const categories = [
  {
    name: '数码产品',
    icon: '📱',
    subcategories: ['手机', '平板', '电脑', '相机', '耳机', '智能设备']
  },
  {
    name: '服装鞋帽',
    icon: '👔',
    subcategories: ['男装', '女装', '童装', '鞋子', '包包', '配饰']
  },
  {
    name: '图书教材',
    icon: '📚',
    subcategories: ['文学', '教材', '考试', '儿童', '杂志', '漫画']
  },
  {
    name: '家居用品',
    icon: '🏠',
    subcategories: ['家具', '厨具', '装饰', '收纳', '清洁', '园艺']
  },
  {
    name: '美妆个护',
    icon: '💄',
    subcategories: ['护肤', '彩妆', '香水', '美发', '美甲', '个护']
  },
  {
    name: '运动户外',
    icon: '⚽',
    subcategories: ['健身', '球类', '户外', '骑行', '游泳', '运动服']
  },
  {
    name: '游戏娱乐',
    icon: '🎮',
    subcategories: ['游戏机', '游戏', '手办', '模型', '桌游', '乐器']
  },
  {
    name: '汽车配件',
    icon: '🚗',
    subcategories: ['轮胎', '装饰', '电子', '保养', '工具', '改装']
  }
]

export function CategoryNav() {
  const [openCategory, setOpenCategory] = useState<string | null>(null)

  const handleCategoryClick = (categoryName: string) => {
    console.log('[v0] Category clicked:', categoryName)
    setOpenCategory(openCategory === categoryName ? null : categoryName)
  }

  const handleSubcategoryClick = (category: string, subcategory: string) => {
    console.log('[v0] Subcategory clicked:', category, subcategory)
    setOpenCategory(null)
  }

  return (
    <>
      {openCategory && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" 
          onClick={() => setOpenCategory(null)}
          style={{ top: '112px' }}
        />
      )}
      
      <nav className="border-b border-border/50 glass-effect sticky top-14 z-50">
        <div className="container">
          <div className="flex items-center gap-1 py-2.5 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <div key={category.name} className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCategoryClick(category.name)}
                  className={`h-9 rounded-full transition-apple hover:bg-muted/80 active-press gap-1.5 ${
                    openCategory === category.name ? 'bg-muted/80' : ''
                  }`}
                >
                  <span className="text-base">{category.icon}</span>
                  <span className="font-medium tracking-tight whitespace-nowrap">{category.name}</span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${
                    openCategory === category.name ? 'rotate-180' : ''
                  }`} />
                </Button>
                
                {openCategory === category.name && (
                  <div className="fixed z-50 mt-2" style={{
                    left: `${Math.max(16, Math.min(window.innerWidth - 436, (category.name === '数码产品' ? 16 : category.name === '服装鞋帽' ? 120 : category.name === '图书教材' ? 224 : category.name === '家居用品' ? 360 : category.name === '美妆个护' ? 496 : category.name === '运动户外' ? 632 : category.name === '游戏娱乐' ? 768 : 904)))}px`,
                    top: '112px'
                  }}>
                    <div className="w-[420px] glass-effect border border-border/50 rounded-2xl shadow-apple-lg p-4 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="grid grid-cols-3 gap-2">
                        {category.subcategories.map((sub) => (
                          <Link 
                            key={sub} 
                            href={`/browse?category=${encodeURIComponent(category.name)}&sub=${encodeURIComponent(sub)}`}
                            onClick={() => handleSubcategoryClick(category.name, sub)}
                          >
                            <div className="block select-none rounded-xl p-3 leading-none transition-apple hover:bg-primary/5 active-press cursor-pointer">
                              <div className="text-sm font-medium leading-none tracking-tight">{sub}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      
                      <Link 
                        href={`/browse?category=${encodeURIComponent(category.name)}`}
                        onClick={() => setOpenCategory(null)}
                        className="block mt-3 pt-3 border-t border-border/50"
                      >
                        <div className="text-sm font-medium text-primary hover:text-primary/80 transition-colors text-center">
                          查看全部 {category.name}
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            <Link href="/browse">
              <Button 
                variant="ghost" 
                size="sm" 
                className="rounded-full gap-1 whitespace-nowrap transition-apple hover:bg-muted/80 active-press"
                onClick={() => console.log('[v0] More categories clicked')}
              >
                <span className="font-medium tracking-tight">更多分类</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
