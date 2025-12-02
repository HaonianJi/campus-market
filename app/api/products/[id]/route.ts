import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Product from '@/models/Product'

// 获取单个商品
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    const { id } = await params

    const product = await Product.findById(id)
      .populate('seller', 'name avatar rating bio totalSales phone verified')
      .lean()

    if (!product) {
      return NextResponse.json(
        { success: false, message: '商品不存在' },
        { status: 404 }
      )
    }

    // 增加浏览量
    await Product.findByIdAndUpdate(id, { $inc: { views: 1 } })

    return NextResponse.json({
      success: true,
      data: { product },
    })
  } catch (error) {
    console.error('获取商品详情失败:', error)
    return NextResponse.json(
      { success: false, message: '获取商品详情失败' },
      { status: 500 }
    )
  }
}

// 更新商品
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    const { id } = await params
    const body = await request.json()

    // 查找并更新商品
    const product = await Product.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    ).populate('seller', 'name avatar rating')

    if (!product) {
      return NextResponse.json(
        { success: false, message: '商品不存在' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: '商品更新成功',
      data: { product },
    })
  } catch (error) {
    console.error('更新商品失败:', error)
    return NextResponse.json(
      { success: false, message: '更新商品失败' },
      { status: 500 }
    )
  }
}

// 删除商品（软删除）
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB()
    const { id } = await params

    const product = await Product.findByIdAndUpdate(
      id,
      { status: 'removed' },
      { new: true }
    )

    if (!product) {
      return NextResponse.json(
        { success: false, message: '商品不存在' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: '商品删除成功',
    })
  } catch (error) {
    console.error('删除商品失败:', error)
    return NextResponse.json(
      { success: false, message: '删除商品失败' },
      { status: 500 }
    )
  }
}
