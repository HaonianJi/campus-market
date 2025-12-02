import Link from 'next/link'
import { Search, MessageSquare, User, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/product-card'
import { CategoryNav } from '@/components/category-nav'

export default function HomePage() {
  // Mock data for demonstration
  const featuredProducts = [
    {
      id: '1',
      title: 'iPhone 14 Pro 256GB',
      price: 4999,
      originalPrice: 7999,
      image: '/iphone-14-pro-space-black.jpg',
      location: '北京·海淀区',
      condition: '9成新',
      views: 1234,
      seller: {
        name: '王先生',
        rating: 4.9,
        avatar: '/asian-male-avatar.png'
      }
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
      seller: {
        name: '张小雨',
        rating: 4.8,
        avatar: '/asian-female-avatar.png'
      }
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
      seller: {
        name: '李明',
        rating: 5.0,
        avatar: '/asian-businessman-avatar.jpg'
      }
    },
    {
      id: '4',
      title: '戴森吹风机HD08',
      price: 1299,
      originalPrice: 2990,
      image: '/dyson-hair-dryer-pink.jpg',
      location: '杭州·西湖区',
      condition: '9成新',
      views: 543,
      seller: {
        name: '陈小姐',
        rating: 4.7,
        avatar: '/asian-woman-avatar.png'
      }
    },
    {
      id: '5',
      title: 'AirPods Pro 2代',
      price: 1299,
      originalPrice: 1899,
      image: '/airpods-pro-white.jpg',
      location: '广州·天河区',
      condition: '95新',
      views: 876,
      seller: {
        name: '刘先生',
        rating: 4.9,
        avatar: '/asian-male-young-avatar.jpg'
      }
    },
    {
      id: '6',
      title: 'iPad Pro 12.9寸',
      price: 5499,
      originalPrice: 9299,
      image: '/ipad-pro-with-keyboard.jpg',
      location: '成都·武侯区',
      condition: '9成新',
      views: 1432,
      seller: {
        name: '赵女士',
        rating: 4.8,
        avatar: '/asian-professional-woman-avatar.jpg'
      }
    }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-[60] w-full glass-effect border-b border-border/50">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 transition-all hover:opacity-80">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563eb] shadow-md shadow-blue-500/20">
              <span className="text-lg font-bold text-white">二</span>
            </div>
            <span className="text-lg font-semibold tracking-tight hidden sm:inline text-slate-900">二手交易平台</span>
          </Link>

          <div className="flex flex-1 items-center justify-center px-4 sm:px-8 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="搜索商品、品牌、分类..."
                className="w-full pl-10 pr-4 h-9 rounded-full bg-muted/50 border-0 focus-visible:ring-2 focus-visible:ring-primary/20 transition-apple"
              />
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <Link href="/messages">
              <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-full transition-apple hover:bg-muted/50">
                <MessageSquare className="h-4 w-4" />
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground flex items-center justify-center shadow-apple">
                  3
                </span>
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full transition-apple hover:bg-muted/50">
                <User className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/login" className="hidden md:block">
              <Button variant="ghost" size="sm" className="h-9 rounded-full transition-apple hover:bg-muted/50 active-press">
                登录
              </Button>
            </Link>
            <Link href="/post" className="hidden sm:block">
              <Button size="sm" className="h-9 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] shadow-md shadow-blue-500/20 transition-all">
                发布商品
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Category Navigation - Global Navigation */}
      <CategoryNav />

      {/* Main Content */}
      <main className="flex-1">
        <div className="container py-8 sm:py-12">
          {/* 🔵 Hero区域 - 蓝色科技简约（浅色版） */}
          <section className="mb-16 rounded-2xl overflow-hidden relative p-8 sm:p-12 bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-200">
            {/* 网格背景 */}
            <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)', backgroundSize: '24px 24px'}} />
            {/* 蓝色光效 */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-400/10 rounded-full blur-[80px]" />
            
            <div className="max-w-2xl relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6 border border-blue-200">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                校园二手交易平台
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-slate-900 leading-tight">
                让闲置物品<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">找到新主人</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg">
                安全可靠的二手交易平台，买卖更放心。平台担保、实名认证、7天退换。
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/post">
                  <Button size="lg" className="h-12 px-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30">
                    立即发布
                  </Button>
                </Link>
                <Link href="/browse">
                  <Button size="lg" variant="outline" className="h-12 px-8 rounded-lg bg-white border-2 border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all">
                    浏览商品
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold tracking-tight">热门推荐</h2>
              <Link href="/browse">
                <Button variant="ghost" className="group rounded-full transition-apple hover:bg-muted/50">
                  查看更多
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* 🔵 特色功能区 - 蓝色科技简约 */}
          <section className="mb-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* 平台担保 */}
            <div className="group p-6 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-200 hover:bg-blue-50/50 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 mb-4 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">平台担保</h3>
              <p className="text-sm text-slate-500">交易资金平台托管</p>
            </div>

            {/* 实名认证 */}
            <div className="group p-6 rounded-xl bg-slate-50 border border-slate-200 hover:border-cyan-200 hover:bg-cyan-50/50 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-100 text-cyan-600 mb-4 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">实名认证</h3>
              <p className="text-sm text-slate-500">用户身份真实可靠</p>
            </div>

            {/* 7天退换 */}
            <div className="group p-6 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">7天退换</h3>
              <p className="text-sm text-slate-500">不满意可退换货</p>
            </div>

            {/* 客服支持 */}
            <div className="group p-6 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">客服支持</h3>
              <p className="text-sm text-slate-500">7x24小时在线服务</p>
            </div>
          </section>

          {/* Featured Products */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold tracking-tight">精选好物</h2>
              <Link href="/browse">
                <Button variant="ghost" className="group rounded-full transition-apple hover:bg-muted/50">
                  查看更多
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {featuredProducts.slice(4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-border/50 bg-muted/20 mt-20">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <h3 className="font-semibold mb-4 tracking-tight">关于我们</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground transition-colors">平台介绍</Link></li>
                <li><Link href="/terms" className="hover:text-foreground transition-colors">用户协议</Link></li>
                <li><Link href="/privacy" className="hover:text-foreground transition-colors">隐私政策</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 tracking-tight">帮助中心</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><Link href="/help/buy" className="hover:text-foreground transition-colors">购买帮助</Link></li>
                <li><Link href="/help/sell" className="hover:text-foreground transition-colors">发布帮助</Link></li>
                <li><Link href="/help/safety" className="hover:text-foreground transition-colors">安全交易</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 tracking-tight">商家服务</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li><Link href="/merchant" className="hover:text-foreground transition-colors">商家入驻</Link></li>
                <li><Link href="/merchant/center" className="hover:text-foreground transition-colors">商家中心</Link></li>
                <li><Link href="/merchant/rules" className="hover:text-foreground transition-colors">平台规则</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 tracking-tight">联系我们</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>客服热线: 400-888-8888</li>
                <li>工作时间: 9:00-21:00</li>
                <li>邮箱: support@secondhand.com</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
            <p>© 2025 二手交易平台. All rights reserved. 京ICP备XXXXXXXX号</p>
          </div>
        </div>
      </footer>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 glass-effect md:hidden safe-area-inset">
        <div className="grid grid-cols-5 h-16">
          <Link href="/" className="flex flex-col items-center justify-center gap-1 text-primary transition-apple active-press">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-[10px] font-medium">首页</span>
          </Link>
          
          <Link href="/browse" className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-apple active-press">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span className="text-[10px]">分类</span>
          </Link>
          
          <Link href="/post" className="flex flex-col items-center justify-center -mt-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-apple-lg active-press">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="text-[10px] text-muted-foreground mt-1">发布</span>
          </Link>
          
          <Link href="/messages" className="flex flex-col items-center justify-center gap-1 text-muted-foreground relative transition-apple active-press">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="absolute top-1 right-6 h-4 w-4 rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground flex items-center justify-center shadow-apple">
              3
            </span>
            <span className="text-[10px]">消息</span>
          </Link>
          
          <Link href="/profile" className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-apple active-press">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-[10px]">我的</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
