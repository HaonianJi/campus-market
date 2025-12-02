import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const SILICONFLOW_API_KEY = process.env.SILICONFLOW_API_KEY || ''

const client = new OpenAI({
  apiKey: SILICONFLOW_API_KEY,
  baseURL: 'https://api.siliconflow.cn/v1',
})

// 平台客服AI - 回答平台使用问题
export async function POST(request: NextRequest) {
  try {
    if (!SILICONFLOW_API_KEY) {
      return NextResponse.json({
        success: false,
        message: 'AI客服功能未配置',
        fallback: true,
      })
    }

    const body = await request.json()
    const { message, conversationHistory = [] } = body

    if (!message) {
      return NextResponse.json(
        { success: false, message: '请输入消息' },
        { status: 400 }
      )
    }

    const messages = [
      {
        role: 'system',
        content: `你是校园二手交易平台的官方客服AI助手。

你的职责：
1. 回答用户关于平台使用的问题（注册、登录、发布、购买、交易流程等）
2. 解释平台规则和政策
3. 提供交易安全建议
4. 处理用户投诉和建议

平台特点：
- 校园实名认证（学号+邮箱验证）
- 平台担保交易（资金托管）
- 支持自提交易（校内见面）
- 7天退换保障
- 评价系统

回复要求：
- 专业、友好、耐心
- 简洁明了，不超过150字
- 如遇复杂问题，引导用户联系人工客服
- 不要编造不存在的功能

注意：你是平台客服，不是买家也不是卖家，保持中立立场。`,
      },
      ...conversationHistory.map((msg: { role: string; content: string }) => ({
        role: msg.role,
        content: msg.content,
      })),
      {
        role: 'user',
        content: message,
      },
    ]

    const completion = await client.chat.completions.create({
      model: 'Qwen/Qwen2.5-7B-Instruct',
      messages: messages as any,
      temperature: 0.7,
      max_tokens: 300,
    })

    const reply = completion.choices[0]?.message?.content || '抱歉，我暂时无法回答这个问题。'

    return NextResponse.json({
      success: true,
      data: {
        reply,
        model: completion.model,
        usage: completion.usage,
        type: 'platform_support',
      },
    })
  } catch (error: any) {
    console.error('平台客服AI错误:', error)
    
    let errorMessage = 'AI客服暂时不可用'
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
