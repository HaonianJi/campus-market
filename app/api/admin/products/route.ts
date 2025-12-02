import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Product, { ProductStatus } from '@/models/Product'

// 获取所有商品（管理员）
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status')
    const category = searchParams.get('category')

    // 构建查询条件
    const query: Record<string, unknown> = {}
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ]
    }

    if (status) {
      query.status = status
    }

    if (category) {
      query.category = category
    }

    const skip = (page - 1) * limit

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('seller', 'name studentId avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(query),
    ])

    // 统计数据
    const stats = {
      total: await Product.countDocuments(),
      active: await Product.countDocuments({ status: ProductStatus.ACTIVE }),
      review: await Product.countDocuments({ status: ProductStatus.DRAFT }),
      sold: await Product.countDocuments({ status: ProductStatus.SOLD }),
      removed: await Product.countDocuments({ status: ProductStatus.REMOVED }),
    }

    return NextResponse.json({
      success: true,
      data: {
        products,
        stats,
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

// 批量操作商品
export async function PUT(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { action, productIds } = body

    if (!action || !productIds || !Array.isArray(productIds)) {
      return NextResponse.json(
        { success: false, message: '参数错误' },
        { status: 400 }
      )
    }

    let result
    switch (action) {
      case 'approve':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { status: ProductStatus.ACTIVE }
        )
        break
      case 'remove':
        result = await Product.updateMany(
          { _id: { $in: productIds } },
          { status: ProductStatus.REMOVED }
        )
        break
      case 'delete':
        result = await Product.deleteMany({ _id: { $in: productIds } })
        break
      default:
        return NextResponse.json(
          { success: false, message: '不支持的操作' },
          { status: 400 }
        )
    }

    return NextResponse.json({
      success: true,
      message: '操作成功',
      data: { count: 'modifiedCount' in result ? result.modifiedCount : ('deletedCount' in result ? result.deletedCount : 0) },
    })
  } catch (error) {
    console.error('批量操作商品失败:', error)
    return NextResponse.json(
      { success: false, message: '操作失败' },
      { status: 500 }
    )
  }
}
