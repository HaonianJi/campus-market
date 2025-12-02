import mongoose, { Schema, Document, Model } from 'mongoose'
import bcrypt from 'bcryptjs'

// 用户接口
export interface IUser extends Document {
  _id: mongoose.Types.ObjectId
  studentId: string
  email: string
  password: string
  name: string
  avatar?: string
  phone?: string
  bio?: string
  verified: boolean
  rating: number
  totalSales: number
  totalPurchases: number
  favoriteProducts: mongoose.Types.ObjectId[]
  addresses: {
    name: string
    location: string
    isDefault: boolean
  }[]
  createdAt: Date
  updatedAt: Date
  comparePassword(candidatePassword: string): Promise<boolean>
}

// 用户Schema
const UserSchema = new Schema<IUser>(
  {
    studentId: {
      type: String,
      required: [true, '请输入学号'],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, '请输入邮箱'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, '请输入有效的邮箱地址'],
    },
    password: {
      type: String,
      required: [true, '请输入密码'],
      minlength: [6, '密码至少6个字符'],
      select: false, // 默认查询不返回密码
    },
    name: {
      type: String,
      required: [true, '请输入昵称'],
      trim: true,
      maxlength: [20, '昵称最多20个字符'],
    },
    avatar: {
      type: String,
      default: '/default-avatar.png',
    },
    phone: {
      type: String,
      trim: true,
    },
    bio: {
      type: String,
      maxlength: [200, '个人简介最多200个字符'],
      default: '这个人很懒，什么都没写~',
    },
    verified: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 0,
      max: 5,
    },
    totalSales: {
      type: Number,
      default: 0,
    },
    totalPurchases: {
      type: Number,
      default: 0,
    },
    favoriteProducts: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
    addresses: [
      {
        name: { type: String, required: true },
        location: { type: String, required: true },
        isDefault: { type: Boolean, default: false },
      },
    ],
  },
  {
    timestamps: true, // 自动添加 createdAt 和 updatedAt
  }
)

// 密码加密中间件
UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return

  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

// 密码比较方法
UserSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password)
}

// 创建索引
UserSchema.index({ email: 1 })
UserSchema.index({ studentId: 1 })

// 导出模型
const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', UserSchema)

export default User
