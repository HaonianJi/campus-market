import mongoose, { Schema, Document, Model } from 'mongoose'

// 卖家AI配置接口
export interface ISellerAIConfig extends Document {
  _id: mongoose.Types.ObjectId
  seller: mongoose.Types.ObjectId
  enabled: boolean
  autoReply: boolean
  replyDelay: number // 延迟回复秒数，模拟真人
  
  // 个性化设置
  personality: {
    noBargin: boolean // 不接受砍价
    quickResponse: boolean // 快速响应
    friendlyTone: boolean // 友好语气
    professionalTone: boolean // 专业语气
  }
  
  // 自定义规则
  customRules: {
    priceRule?: string // 价格规则，如"最多降价5%"
    tradeRule?: string // 交易规则，如"仅支持自提"
    timeRule?: string // 时间规则，如"工作日14:00-18:00"
    locationRule?: string // 地点规则
  }
  
  // 常见问题自动回复
  faqReplies: {
    question: string
    answer: string
  }[]
  
  // AI回复模板
  templates: {
    greeting?: string // 打招呼
    priceInquiry?: string // 询价回复
    availability?: string // 是否在售
    meetup?: string // 见面交易
    closing?: string // 结束语
  }
  
  createdAt: Date
  updatedAt: Date
}

const SellerAIConfigSchema = new Schema<ISellerAIConfig>(
  {
    seller: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    autoReply: {
      type: Boolean,
      default: true,
    },
    replyDelay: {
      type: Number,
      default: 3, // 默认3秒延迟
      min: 0,
      max: 60,
    },
    personality: {
      noBargin: { type: Boolean, default: false },
      quickResponse: { type: Boolean, default: true },
      friendlyTone: { type: Boolean, default: true },
      professionalTone: { type: Boolean, default: false },
    },
    customRules: {
      priceRule: String,
      tradeRule: String,
      timeRule: String,
      locationRule: String,
    },
    faqReplies: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    templates: {
      greeting: String,
      priceInquiry: String,
      availability: String,
      meetup: String,
      closing: String,
    },
  },
  {
    timestamps: true,
  }
)

const SellerAIConfig: Model<ISellerAIConfig> =
  mongoose.models.SellerAIConfig ||
  mongoose.model<ISellerAIConfig>('SellerAIConfig', SellerAIConfigSchema)

export default SellerAIConfig
