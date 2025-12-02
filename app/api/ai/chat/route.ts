import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const SILICONFLOW_API_KEY = process.env.SILICONFLOW_API_KEY || ''

// 初始化OpenAI客户端，指向SiliconFlow API
const client = new OpenAI({
  apiKey: SILICONFLOW_API_KEY,
  baseURL: 'https://api.siliconflow.cn/v1',
})

export async function POST(request: NextRequest) {
  // 重定向到平台客服AI
  const platformSupportUrl = new URL('/api/ai/platform-support', request.url)
  const body = await request.json()
  
  const response = await fetch(platformSupportUrl.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  
  return response
}

// 保留原有逻辑作为备用
export async function POST_OLD(request: NextRequest) {
  try {
    // 检查API Key
    if (!SILICONFLOW_API_KEY || SILICONFLOW_API_KEY === 'your-siliconflow-api-key') {
      return NextResponse.json({
        success: false,
        message: 'AI客服功能未配置，请在.env.local中设置SILICONFLOW_API_KEY',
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

    // 构建消息历史
    const messages = [
      {
        role: 'system',
        content: `你是校园二手交易平台的AI客服助手。你的职责是：
1. 回答用户关于平台使用的问题
2. 帮助用户解决交易中的问题
3. 提供友好、专业的服务
4. 如果遇到复杂问题，建议用户联系人工客服

平台特点：
- 校园实名认证
- 平台担保交易
- 支持自提交易
- 7天退换保障

请用简洁、友好的语气回答用户问题。`,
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

    // 调用SiliconFlow API
    const completion = await client.chat.completions.create({
      model: 'Qwen/Qwen2.5-7B-Instruct', // 使用Qwen模型，速度快且免费
      messages: messages as any,
      temperature: 0.7,
      max_tokens: 1000,
      stream: false,
    })

    const reply = completion.choices[0]?.message?.content || '抱歉，我暂时无法回答这个问题。'

    return NextResponse.json({
      success: true,
      data: {
        reply,
        model: completion.model,
        usage: completion.usage,
      },
    })
  } catch (error: any) {
    console.error('AI客服错误:', error)
    
    // 处理不同类型的错误
    let errorMessage = 'AI客服暂时不可用，请稍后重试'
    
    if (error.status === 401) {
      errorMessage = 'API Key无效，请检查.env.local中的SILICONFLOW_API_KEY配置'
    } else if (error.status === 429) {
      errorMessage = 'API调用次数超限，请稍后重试'
    } else if (error.status === 500) {
      errorMessage = 'AI服务器错误，请稍后重试'
    } else if (!SILICONFLOW_API_KEY) {
      errorMessage = 'AI客服功能未配置，请在.env.local中设置SILICONFLOW_API_KEY'
    }

    return NextResponse.json(
      { 
        success: false, 
        message: errorMessage,
        fallback: true,
        debug: process.env.NODE_ENV === 'development' ? {
          status: error.status,
          message: error.message,
        } : undefined,
      },
      { status: error.status || 500 }
    )
  }
}
