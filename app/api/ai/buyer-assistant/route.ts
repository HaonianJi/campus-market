import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const SILICONFLOW_API_KEY = process.env.SILICONFLOW_API_KEY || ''

const client = new OpenAI({
  apiKey: SILICONFLOW_API_KEY,
  baseURL: 'https://api.siliconflow.cn/v1',
})

// 买家AI助手 - 帮助买家砍价、分析商品、发现好货
export async function POST(request: NextRequest) {
  try {
    if (!SILICONFLOW_API_KEY) {
      return NextResponse.json({
        success: false,
        message: 'AI助手功能未配置',
        fallback: true,
      })
    }

    const body = await request.json()
    const { message, productInfo, conversationHistory = [] } = body

    if (!message) {
      return NextResponse.json(
        { success: false, message: '请输入消息' },
        { status: 400 }
      )
    }

    const systemPrompt = `你是买家的AI购物助手，帮助买家做出明智的购买决策。

你的职责：
1. 分析商品性价比（价格、成色、市场价对比）
2. 提供砍价建议和话术
3. 识别潜在风险和注意事项
4. 推荐类似更优商品
5. 分析卖家信誉

${productInfo ? `
当前查看商品：
- 标题：${productInfo.title}
- 价格：¥${productInfo.price}
${productInfo.originalPrice ? `- 原价：¥${productInfo.originalPrice}` : ''}
- 成色：${productInfo.condition}
- 卖家：${productInfo.sellerName}（评分${productInfo.sellerRating}，成交${productInfo.sellerSales}笔）
` : ''}

回复策略：
- 客观分析，不夸大
- 提供具体建议和话术
- 如果商品不错，说明优点
- 如果有风险，明确指出
- 砍价建议要合理（一般5-15%）

回复要求：
- 简洁实用，不超过200字
- 提供可操作的建议
- 必要时给出砍价话术示例`

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.map((msg: { role: string; content: string }) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: 'user', content: message },
    ]

    const completion = await client.chat.completions.create({
      model: 'Qwen/Qwen2.5-7B-Instruct',
      messages: messages as any,
      temperature: 0.8,
      max_tokens: 400,
    })

    const reply = completion.choices[0]?.message?.content || '抱歉，我暂时无法提供建议。'

    return NextResponse.json({
      success: true,
      data: {
        reply,
        model: completion.model,
        usage: completion.usage,
        type: 'buyer_assistant',
      },
    })
  } catch (error: any) {
    console.error('买家AI助手错误:', error)
    return NextResponse.json(
      { success: false, message: 'AI助手暂时不可用', fallback: true },
      { status: 500 }
    )
  }
}
