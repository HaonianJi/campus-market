import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Product, { ProductStatus } from '@/models/Product'

// 获取商品列表
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    
    // 解析查询参数
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const condition = searchParams.get('condition')
    const sort = searchParams.get('sort') || 'newest'

    // 构建查询条件
    const query: Record<string, unknown> = { status: ProductStatus.ACTIVE }

    if (category) {
      query.category = category
    }

    if (search) {
      query.$text = { $search: search }
    }

    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) (query.price as Record<string, number>).$gte = parseFloat(minPrice)
      if (maxPrice) (query.price as Record<string, number>).$lte = parseFloat(maxPrice)
    }

    if (condition) {
      query.condition = condition
    }

    // 排序选项
    let sortOption: Record<string, 1 | -1> = { createdAt: -1 }
    switch (sort) {
      case 'price_asc':
        sortOption = { price: 1 }
        break
      case 'price_desc':
        sortOption = { price: -1 }
        break
      case 'views':
        sortOption = { views: -1 }
        break
      default:
        sortOption = { createdAt: -1 }
    }

    // 计算跳过数量
    const skip = (page - 1) * limit

    // 查询商品
    const [products, total] = await Promise.all([
      Product.find(query)
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .populate('seller', 'name avatar rating')
        .lean(),
      Product.countDocuments(query),
    ])

    return NextResponse.json({
      success: true,
      data: {
        products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    })
  } catch (error) {
    console.error('获取商品列表失败:', error)
    return NextResponse.json(
      { success: false, message: '获取商品列表失败' },
      { status: 500 }
    )
  }
}

// 创建商品
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    
    // TODO: 从JWT中获取用户ID
    // 这里暂时使用请求体中的seller字段
    const {
      title,
      description,
      price,
      originalPrice,
      images,
      category,
      subcategory,
      condition,
      location,
      tradeMethod,
      pickupLocations,
      seller,
      status = ProductStatus.ACTIVE,
    } = body

    // 验证必填字段
    if (!title || !description || !price || !images || !category || !condition || !location || !seller) {
      return NextResponse.json(
        { success: false, message: '请填写所有必填字段' },
        { status: 400 }
      )
    }

    // 创建商品
    const product = await Product.create({
      title,
      description,
      price,
      originalPrice,
      images,
      category,
      subcategory,
      condition,
      location,
      tradeMethod,
      pickupLocations,
      seller,
      status,
    })

    // 填充卖家信息
    await product.populate('seller', 'name avatar rating')

    return NextResponse.json(
      {
        success: true,
        message: '商品发布成功',
        data: { product },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('创建商品失败:', error)
    return NextResponse.json(
      { success: false, message: '创建商品失败，请稍后重试' },
      { status: 500 }
    )
  }
}
