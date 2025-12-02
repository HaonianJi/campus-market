import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import connectDB from '@/lib/mongodb'
import Product, { ProductStatus } from '@/models/Product'

const SILICONFLOW_API_KEY = process.env.SILICONFLOW_API_KEY || ''

const client = new OpenAI({
  apiKey: SILICONFLOW_API_KEY,
  baseURL: 'https://api.siliconflow.cn/v1',
})

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { query, category, maxPrice } = body

    if (!query) {
      return NextResponse.json(
        { success: false, message: '请输入搜索关键词' },
        { status: 400 }
      )
    }

    // 构建查询条件
    const searchQuery: Record<string, unknown> = {
      status: ProductStatus.ACTIVE,
      $text: { $search: query },
    }

    if (category) {
      searchQuery.category = category
    }

    if (maxPrice) {
      searchQuery.price = { $lte: parseFloat(maxPrice) }
    }

    // 获取商品列表
    const products = await Product.find(searchQuery)
      .populate('seller', 'name rating totalSales verified')
      .limit(20)
      .lean()

    if (products.length === 0) {
      return NextResponse.json({
        success: true,
        data: {
          recommendations: [],
          message: '未找到相关商品',
        },
      })
    }

    // 如果没有API Key，使用简单的评分算法
    if (!SILICONFLOW_API_KEY) {
      const scoredProducts = products.map((product: any) => {
        // 简单评分算法
        let score = 50
        
        // 价格因素（有原价且折扣大）
        if (product.originalPrice) {
          const discount = (product.originalPrice - product.price) / product.originalPrice
          score += discount * 30
        }
        
        // 卖家信誉
        score += (product.seller.rating - 3) * 10
        
        // 成色
        if (product.condition === '全新' || product.condition === '99新') score += 10
        if (product.condition === '95新') score += 5
        
        // 浏览量（热度）
        if (product.views > 500) score += 10
        else if (product.views > 200) score += 5
        
        return {
          ...product,
          aiScore: Math.min(Math.round(score), 100),
          aiReason: `${product.originalPrice ? '价格优惠' : ''}${product.seller.rating > 4.5 ? '，卖家信誉好' : ''}`,
        }
      })

      // 按评分排序
      scoredProducts.sort((a, b) => b.aiScore - a.aiScore)

      return NextResponse.json({
        success: true,
        data: {
          recommendations: scoredProducts.slice(0, 10),
          source: 'algorithm',
        },
      })
    }

    // 使用AI分析商品
    const productsInfo = products.map((p: any) => ({
      id: p._id,
      title: p.title,
      price: p.price,
      originalPrice: p.originalPrice,
      condition: p.condition,
      views: p.views,
      sellerRating: p.seller.rating,
      sellerSales: p.seller.totalSales,
    }))

    const aiPrompt = `分析以下二手商品列表，为买家推荐最值得购买的商品。

商品列表：
${JSON.stringify(productsInfo, null, 2)}

请为每个商品评分（0-100），并给出推荐理由。评分标准：
1. 性价比（价格vs原价，折扣力度）
2. 成色（全新>99新>95新>9成新）
3. 卖家信誉（评分、成交数）
4. 热度（浏览量）

返回JSON格式：
[
  {
    "id": "商品ID",
    "score": 评分,
    "reason": "推荐理由（20字以内）"
  }
]`

    const completion = await client.chat.completions.create({
      model: 'Qwen/Qwen2.5-7B-Instruct',
      messages: [
        { role: 'system', content: '你是一个专业的二手商品分析助手。' },
        { role: 'user', content: aiPrompt },
      ],
      temperature: 0.3,
      max_tokens: 1000,
    })

    const aiResponse = completion.choices[0]?.message?.content || '[]'
    let aiScores: { id: string; score: number; reason: string }[] = []

    try {
      aiScores = JSON.parse(aiResponse)
    } catch {
      // AI返回格式错误，使用简单算法
      return NextResponse.json({
        success: true,
        data: {
          recommendations: products.slice(0, 10),
          source: 'fallback',
        },
      })
    }

    // 合并AI评分和商品信息
    const recommendations = products.map((product: any) => {
      const aiScore = aiScores.find(s => s.id === product._id.toString())
      return {
        ...product,
        aiScore: aiScore?.score || 50,
        aiReason: aiScore?.reason || '性价比不错',
      }
    }).sort((a, b) => b.aiScore - a.aiScore)

    return NextResponse.json({
      success: true,
      data: {
        recommendations: recommendations.slice(0, 10),
        source: 'ai',
        model: completion.model,
      },
    })
  } catch (error: any) {
    console.error('AI扫货错误:', error)
    return NextResponse.json(
      { success: false, message: 'AI分析失败' },
      { status: 500 }
    )
  }
}
