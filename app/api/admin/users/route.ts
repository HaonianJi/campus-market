import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'

// 获取所有用户（管理员）
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status')

    // 构建查询条件
    const query: Record<string, unknown> = {}
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
      ]
    }

    if (status === 'pending') {
      query.verified = false
    } else if (status === 'verified') {
      query.verified = true
    }

    const skip = (page - 1) * limit

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(query),
    ])

    // 统计数据
    const stats = {
      total: await User.countDocuments(),
      verified: await User.countDocuments({ verified: true }),
      pending: await User.countDocuments({ verified: false }),
    }

    return NextResponse.json({
      success: true,
      data: {
        users,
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
    console.error('获取用户列表失败:', error)
    return NextResponse.json(
      { success: false, message: '获取用户列表失败' },
      { status: 500 }
    )
  }
}

// 批量操作用户
export async function PUT(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { action, userIds } = body

    if (!action || !userIds || !Array.isArray(userIds)) {
      return NextResponse.json(
        { success: false, message: '参数错误' },
        { status: 400 }
      )
    }

    let result
    switch (action) {
      case 'verify':
        result = await User.updateMany(
          { _id: { $in: userIds } },
          { verified: true }
        )
        break
      case 'ban':
        result = await User.updateMany(
          { _id: { $in: userIds } },
          { verified: false }
        )
        break
      case 'delete':
        result = await User.deleteMany({ _id: { $in: userIds } })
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
    console.error('批量操作用户失败:', error)
    return NextResponse.json(
      { success: false, message: '操作失败' },
      { status: 500 }
    )
  }
}
