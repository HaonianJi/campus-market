import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const SILICONFLOW_API_KEY = process.env.SILICONFLOW_API_KEY || ''

const client = new OpenAI({
  apiKey: SILICONFLOW_API_KEY,
  baseURL: 'https://api.siliconflow.cn/v1',
})

// 卖家AI助手 - 简化版，不依赖MongoDB
export async function POST(request: NextRequest) {
  try {
    if (!SILICONFLOW_API_KEY) {
      return NextResponse.json({
        success: false,
        message: 'AI功能未配置',
        fallback: true,
      })
    }

    const body = await request.json()
    const { buyerMessage, productInfo, sellerConfig } = body

    if (!buyerMessage) {
      return NextResponse.json(
        { success: false, message: '请提供买家消息' },
        { status: 400 }
      )
    }

    // 使用默认配置或前端传来的配置
    const config = sellerConfig || {
      noBargin: false,
      friendlyTone: true,
      priceRule: '支持小刀，最多降价5%',
      tradeRule: '仅支持校内自提',
      timeRule: '工作日14:00-18:00，周末全天',
      locationRule: '图书馆门口或东门咖啡厅',
    }

    const systemPrompt = `你是卖家本人，你在出售二手商品，现在需要回复买家的咨询。

你的个性和规则：
- 是否接受砍价：${config.noBargin ? '不接受，价格已经很实惠' : '可以适当议价'}
- 语气：${config.friendlyTone ? '友好亲切' : '专业正式'}
- 价格规则：${config.priceRule}
- 交易方式：${config.tradeRule}
- 可交易时间：${config.timeRule}
- 交易地点：${config.locationRule}

${productInfo ? `你正在出售的商品：
- 标题：${productInfo.title}
- 价格：¥${productInfo.price}
- 成色：${productInfo.condition}
- 位置：${productInfo.location}` : ''}

回复要求：
1. 以第一人称回复（"我"、"我的商品"）
2. 直接回答买家问题
3. 严格遵守你的规则（如不砍价就礼貌拒绝）
4. 不超过80字
5. 语气自然，像真人聊天
6. 绝对不要说"我是AI"或"我是助手"

示例：
- 买家："可以便宜吗？" 
  你（不砍价）："不好意思，价格已经很实惠了，不支持议价哦"
  你（可砍价）："可以的，支持小刀，最多可以优惠5%左右"
- 买家："什么时候可以看货？"
  你："工作日下午2点到6点都可以，周末全天有空，看您方便"`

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

    const reply = completion.choices[0]?.message?.content || '你好！有什么可以帮助你的吗？'

    return NextResponse.json({
      success: true,
      data: {
        reply: reply.trim(),
        source: 'ai',
        model: completion.model,
        usage: completion.usage,
      },
    })
  } catch (error: any) {
    console.error('卖家AI回复错误:', error)
    
    let errorMessage = 'AI回复失败'
    if (error.status === 401) {
      errorMessage = 'API Key无效'
    }

    return NextResponse.json(
      { 
        success: false, 
        message: errorMessage,
        fallback: true,
      },
      { status: error.status || 500 }
    )
  }
}
