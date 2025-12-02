import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { studentId, email, password, name } = body

    // 验证必填字段
    if (!studentId || !email || !password || !name) {
      return NextResponse.json(
        { success: false, message: '请填写所有必填字段' },
        { status: 400 }
      )
    }

    // 检查学号是否已存在
    const existingStudentId = await User.findOne({ studentId })
    if (existingStudentId) {
      return NextResponse.json(
        { success: false, message: '该学号已被注册' },
        { status: 400 }
      )
    }

    // 检查邮箱是否已存在
    const existingEmail = await User.findOne({ email })
    if (existingEmail) {
      return NextResponse.json(
        { success: false, message: '该邮箱已被注册' },
        { status: 400 }
      )
    }

    // 创建用户
    const user = await User.create({
      studentId,
      email,
      password,
      name,
    })

    // 返回用户信息（不包含密码）
    const userResponse = {
      _id: user._id,
      studentId: user.studentId,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      verified: user.verified,
      rating: user.rating,
      createdAt: user.createdAt,
    }

    return NextResponse.json(
      {
        success: true,
        message: '注册成功',
        data: { user: userResponse },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('注册失败:', error)
    return NextResponse.json(
      { success: false, message: '注册失败，请稍后重试' },
      { status: 500 }
    )
  }
}
