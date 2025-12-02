import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import connectDB from '@/lib/mongodb'
import SellerAIConfig from '@/models/SellerAIConfig'

const SILICONFLOW_API_KEY = process.env.SILICONFLOW_API_KEY || ''

const client = new OpenAI({
  apiKey: SILICONFLOW_API_KEY,
  baseURL: 'https://api.siliconflow.cn/v1',
})

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { sellerId, buyerMessage, productInfo } = body

    if (!sellerId || !buyerMessage) {
      return NextResponse.json(
        { success: false, message: '参数错误' },
        { status: 400 }
      )
    }

    // 获取卖家AI配置
    const aiConfig = await SellerAIConfig.findOne({ seller: sellerId })

    if (!aiConfig || !aiConfig.enabled) {
      return NextResponse.json({
        success: false,
        message: '卖家未启用AI助手',
      })
    }

    // 检查是否有匹配的FAQ
    const matchedFAQ = aiConfig.faqReplies.find(faq => 
      buyerMessage.includes(faq.question) || faq.question.includes(buyerMessage)
    )

    if (matchedFAQ) {
      return NextResponse.json({
        success: true,
        data: {
          reply: matchedFAQ.answer,
          source: 'faq',
          delay: aiConfig.replyDelay,
        },
      })
    }

    // 构建系统提示词
    const systemPrompt = `你是卖家本人，你在出售二手商品，现在需要回复买家的咨询。

卖家个性化设置：
- 是否接受砍价：${aiConfig.personality.noBargin ? '不接受' : '可以适当议价'}
- 语气风格：${aiConfig.personality.friendlyTone ? '友好亲切' : ''}${aiConfig.personality.professionalTone ? '专业正式' : ''}

交易规则：
- 价格规则：${aiConfig.customRules.priceRule || '未设置'}
- 交易方式：${aiConfig.customRules.tradeRule || '未设置'}
- 可交易时间：${aiConfig.customRules.timeRule || '未设置'}
- 交易地点：${aiConfig.customRules.locationRule || '未设置'}

商品信息：
${productInfo ? `- 标题：${productInfo.title}
- 价格：¥${productInfo.price}
- 成色：${productInfo.condition}
- 位置：${productInfo.location}` : ''}

回复模板参考：
- 打招呼：${aiConfig.templates.greeting || ''}
- 询价：${aiConfig.templates.priceInquiry || ''}
- 是否在售：${aiConfig.templates.availability || ''}

你的回复要求：
1. 以第一人称回复（我、我的商品）
2. 直接回答买家问题
3. 严格遵守你设置的规则（如不砍价就拒绝）
4. 不超过100字
5. 语气自然，像真人聊天
6. 不要说“我是AI”或“我是助手”`

    // 调用AI生成回复
    if (!SILICONFLOW_API_KEY) {
      // 如果没有API Key，使用模板回复
      return NextResponse.json({
        success: true,
        data: {
          reply: aiConfig.templates.greeting || '你好！有什么可以帮助你的吗？',
          source: 'template',
          delay: aiConfig.replyDelay,
        },
      })
    }

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: buyerMessage },
    ]

    const completion = await client.chat.completions.create({
      model: 'Qwen/Qwen2.5-7B-Instruct',
      messages: messages as any,
      temperature: 0.8,
      max_tokens: 150,
    })

    const reply = completion.choices[0]?.message?.content || aiConfig.templates.greeting || '你好！'

    return NextResponse.json({
      success: true,
      data: {
        reply: reply.trim(),
        source: 'ai',
        delay: aiConfig.replyDelay,
        model: completion.model,
      },
    })
  } catch (error: any) {
    console.error('卖家AI回复错误:', error)
    return NextResponse.json(
      { 
        success: false, 
        message: 'AI回复失败',
        error: error.message,
      },
      { status: 500 }
    )
  }
}
