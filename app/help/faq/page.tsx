'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: '如何注册账号？',
      answer: '使用校园邮箱注册，填写学号和基本信息，验证邮箱后即可完成注册。'
    },
    {
      question: '如何发布商品？',
      answer: '登录后点击"发布商品"，上传商品图片，填写商品信息（标题、描述、价格、成色等），选择交易方式后提交即可。'
    },
    {
      question: '交易是否安全？',
      answer: '平台提供担保交易服务，交易资金会由平台托管，确认收货后才会打款给卖家。同时我们要求用户实名认证，保障交易安全。'
    },
    {
      question: '如何联系卖家？',
      answer: '在商品详情页点击"联系卖家"即可发起私信对话，与卖家沟通商品详情或议价。'
    },
    {
      question: '支持哪些交易方式？',
      answer: '目前支持校内自提，您可以与卖家约定时间地点进行当面交易。'
    },
    {
      question: '商品出现问题怎么办？',
      answer: '在交易完成后7天内，如商品与描述严重不符，可申请退换货。请保留好交易记录和商品照片作为凭证。'
    },
    {
      question: '如何提现？',
      answer: '在"我的钱包"页面点击"提现"，绑定银行卡后可将余额提现到银行卡，一般1-3个工作日到账。'
    },
    {
      question: '忘记密码怎么办？',
      answer: '在登录页面点击"忘记密码"，通过注册邮箱验证后可重置密码。'
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/help">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">常见问题</h1>
        </div>
      </header>

      <main className="container py-6 max-w-2xl space-y-3">
        {faqs.map((faq, index) => (
          <Card key={index}>
            <CardContent className="p-0">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="font-medium pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 text-muted-foreground">
                  {faq.answer}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  )
}
