import mongoose, { Schema, Document, Model } from 'mongoose'

// 商品状态枚举
export enum ProductStatus {
  DRAFT = 'draft',       // 草稿
  ACTIVE = 'active',     // 上架中
  SOLD = 'sold',         // 已售出
  REMOVED = 'removed',   // 已下架
}

// 交易方式枚举
export enum TradeMethod {
  SELF_PICKUP = 'self_pickup',  // 自提
  DELIVERY = 'delivery',        // 配送
  BOTH = 'both',                // 两者都可
}

// 商品接口
export interface IProduct extends Document {
  _id: mongoose.Types.ObjectId
  title: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  subcategory?: string
  condition: string
  location: string
  tradeMethod: TradeMethod
  pickupLocations?: string[]
  seller: mongoose.Types.ObjectId
  status: ProductStatus
  views: number
  favorites: number
  createdAt: Date
  updatedAt: Date
}

// 商品Schema
const ProductSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: [true, '请输入商品标题'],
      trim: true,
      maxlength: [50, '标题最多50个字符'],
    },
    description: {
      type: String,
      required: [true, '请输入商品描述'],
      maxlength: [2000, '描述最多2000个字符'],
    },
    price: {
      type: Number,
      required: [true, '请输入商品价格'],
      min: [0, '价格不能为负数'],
    },
    originalPrice: {
      type: Number,
      min: [0, '原价不能为负数'],
    },
    images: {
      type: [String],
      required: [true, '请上传至少一张图片'],
      validate: {
        validator: (v: string[]) => v.length > 0 && v.length <= 9,
        message: '图片数量应在1-9张之间',
      },
    },
    category: {
      type: String,
      required: [true, '请选择商品分类'],
      enum: ['数码产品', '服装鞋帽', '图书教材', '家居用品', '美妆个护', '运动户外', '游戏娱乐', '汽车配件', '其他'],
    },
    subcategory: {
      type: String,
    },
    condition: {
      type: String,
      required: [true, '请选择商品成色'],
      enum: ['全新', '99新', '95新', '9成新', '8成新', '7成新及以下'],
    },
    location: {
      type: String,
      required: [true, '请输入商品位置'],
    },
    tradeMethod: {
      type: String,
      required: [true, '请选择交易方式'],
      enum: Object.values(TradeMethod),
      default: TradeMethod.BOTH,
    },
    pickupLocations: {
      type: [String],
      default: [],
    },
    seller: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(ProductStatus),
      default: ProductStatus.ACTIVE,
    },
    views: {
      type: Number,
      default: 0,
    },
    favorites: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
)

// 创建索引
ProductSchema.index({ title: 'text', description: 'text' }) // 文本搜索索引
ProductSchema.index({ category: 1 })
ProductSchema.index({ seller: 1 })
ProductSchema.index({ status: 1 })
ProductSchema.index({ price: 1 })
ProductSchema.index({ createdAt: -1 })

// 导出模型
const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema)

export default Product
