import mongoose, { Schema, Document, Model } from 'mongoose'

// 订单状态枚举
export enum OrderStatus {
  PENDING_CONFIRM = 'pending_confirm',  // 待确认
  PENDING_PICKUP = 'pending_pickup',    // 待自提
  COMPLETED = 'completed',              // 已完成
  CANCELLED = 'cancelled',              // 已取消
  REFUNDED = 'refunded',                // 已退款
}

// 订单接口
export interface IOrder extends Document {
  _id: mongoose.Types.ObjectId
  orderNumber: string
  product: mongoose.Types.ObjectId
  buyer: mongoose.Types.ObjectId
  seller: mongoose.Types.ObjectId
  price: number
  status: OrderStatus
  pickupLocation: string
  pickupTime: string
  note?: string
  review?: {
    rating: number
    comment: string
    images: string[]
    createdAt: Date
  }
  createdAt: Date
  updatedAt: Date
}

// 订单Schema
const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    buyer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    seller: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: Object.values(OrderStatus),
      default: OrderStatus.PENDING_CONFIRM,
    },
    pickupLocation: {
      type: String,
      required: [true, '请选择自提地点'],
    },
    pickupTime: {
      type: String,
      required: [true, '请选择自提时间'],
    },
    note: {
      type: String,
      maxlength: [500, '备注最多500个字符'],
    },
    review: {
      rating: { type: Number, min: 1, max: 5 },
      comment: { type: String, maxlength: 500 },
      images: [String],
      createdAt: { type: Date },
    },
  },
  {
    timestamps: true,
  }
)

// 生成订单号
OrderSchema.pre('save', async function () {
  if (!this.orderNumber) {
    const date = new Date()
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '')
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    this.orderNumber = `ORD${dateStr}${random}`
  }
})

// 创建索引
OrderSchema.index({ buyer: 1 })
OrderSchema.index({ seller: 1 })
OrderSchema.index({ status: 1 })
OrderSchema.index({ createdAt: -1 })

// 导出模型
const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema)

export default Order
