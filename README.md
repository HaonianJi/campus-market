# 校园二手交易平台

基于 Next.js 16 + React 19 + TypeScript + MongoDB 的现代化校园二手交易平台。

## 🎨 设计风格

**蓝色科技简约主题**
- 纯白背景，清爽干净
- 蓝色系主色调，专业可信
- 精致的阴影和过渡动画
- 响应式设计，支持移动端

## ✨ 核心功能

### 用户端功能
- ✅ 用户注册/登录（JWT认证）
- ✅ 商品浏览（分类、搜索、筛选、排序）
- ✅ 商品详情（图片查看器、卖家信息）
- ✅ 商品发布（4步流程、图片上传）
- ✅ 消息聊天（实时对话、AI智能回复）
- ✅ 订单管理（下单、确认、评价）
- ✅ 个人中心（资料编辑、我的商品、收藏）
- ✅ 钱包功能（余额、交易记录）
- ✅ AI客服助手（SiliconFlow API）

### 管理员功能
- ✅ 数据仪表盘（用户、商品、订单统计）
- ✅ 用户管理（认证、封禁、删除）
- ✅ 商品管理（审核、下架、删除）
- ✅ 订单管理（查看、处理）
- ✅ 举报处理（审核、处理）

## 🛠 技术栈

### 前端
- **框架**: Next.js 16.0.3 (App Router)
- **UI**: React 19.2.0
- **语言**: TypeScript 5.9.3
- **样式**: TailwindCSS 4.1.17
- **组件**: shadcn/ui (Radix UI)
- **图标**: Lucide React

### 后端
- **数据库**: MongoDB + Mongoose
- **认证**: JWT + bcryptjs
- **AI**: OpenAI SDK + SiliconFlow API

## 📦 安装

```bash
# 克隆项目
git clone <repository-url>
cd code

# 安装依赖
pnpm install

# 配置环境变量
cp .env.example .env.local
# 编辑 .env.local 填写配置

# 启动开发服务器
pnpm dev
```

## ⚙️ 环境配置

编辑 `.env.local` 文件：

```bash
# MongoDB 连接字符串
MONGODB_URI=mongodb://localhost:27017/campus-market

# JWT 密钥
JWT_SECRET=your-secret-key-change-in-production

# 应用URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# SiliconFlow AI API Key (可选)
SILICONFLOW_API_KEY=sk-your-api-key
```

### MongoDB 安装

**使用 Docker（推荐）：**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**或本地安装：**
- macOS: `brew install mongodb-community`
- Windows: 下载安装包
- Linux: `apt-get install mongodb`

### SiliconFlow API Key（可选）

1. 访问 https://cloud.siliconflow.cn
2. 注册账号（新用户有免费额度）
3. 获取 API Key
4. 填入 `.env.local`

## 🚀 快速开始

### 1. 启动 MongoDB

```bash
# Docker
docker start mongodb

# 或本地
mongod
```

### 2. 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:3000

### 3. 访问管理后台

访问 http://localhost:3000/admin

## 📱 页面路由

### 前台页面（38个）

| 路由 | 说明 |
|------|------|
| `/` | 首页 |
| `/browse` | 商品浏览 |
| `/product/[id]` | 商品详情 |
| `/product/[id]/order` | 下单页面 |
| `/post` | 发布商品 |
| `/profile` | 个人中心 |
| `/profile/edit` | 编辑资料 |
| `/wallet` | 我的钱包 |
| `/my-products` | 我的商品 |
| `/favorites` | 我的收藏 |
| `/addresses` | 地址管理 |
| `/orders` | 订单列表 |
| `/orders/[id]/review` | 评价页面 |
| `/messages` | 消息中心 |
| `/ai-assistant` | AI客服 |
| `/auth/login` | 登录 |
| `/auth/register` | 注册 |
| `/settings` | 设置 |
| `/seller/[id]` | 卖家主页 |
| `/seller/[id]/products` | 卖家商品 |
| `/about` | 关于我们 |
| `/terms` | 用户协议 |
| `/privacy` | 隐私政策 |
| `/help` | 帮助中心 |
| `/feedback` | 意见反馈 |
| `/merchant` | 商家入驻 |

### 管理后台（5个）

| 路由 | 说明 |
|------|------|
| `/admin` | 仪表盘 |
| `/admin/users` | 用户管理 |
| `/admin/products` | 商品管理 |
| `/admin/orders` | 订单管理 |
| `/admin/reports` | 举报处理 |

## 🔌 API 接口

### 认证
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录

### 用户
- `GET /api/users/me` - 获取当前用户
- `PUT /api/users/me` - 更新用户信息

### 商品
- `GET /api/products` - 商品列表（分页、搜索、筛选）
- `POST /api/products` - 创建商品
- `GET /api/products/[id]` - 商品详情
- `PUT /api/products/[id]` - 更新商品
- `DELETE /api/products/[id]` - 删除商品

### 管理员
- `GET /api/admin/users` - 用户列表
- `PUT /api/admin/users` - 批量操作用户
- `GET /api/admin/products` - 商品列表
- `PUT /api/admin/products` - 批量操作商品

### AI客服
- `POST /api/ai/chat` - AI对话

## 📊 数据模型

### User（用户）
- 学号、邮箱、密码、昵称
- 头像、手机、个人简介
- 认证状态、评分
- 销售/购买次数
- 收藏商品、地址列表

### Product（商品）
- 标题、描述、价格、图片
- 分类、成色、位置
- 交易方式、自提地点
- 状态（草稿/上架/售出/下架）
- 浏览量、收藏数

### Order（订单）
- 订单号、商品、买家、卖家
- 价格、状态
- 自提地点/时间、备注
- 评价信息

## 🎯 特色功能

### 1. 图片查看器
- 全屏查看
- 左右切换
- 缩略图导航
- 点击背景关闭

### 2. AI客服
- 24小时在线
- 智能回复
- 快捷问题
- 多模型支持

### 3. 消息聊天
- 实时对话
- AI智能建议
- 商品卡片展示
- 自动滚动

### 4. 管理后台
- 数据可视化
- 批量操作
- 实时统计
- 权限管理

## 🔧 开发命令

```bash
# 开发
pnpm dev

# 构建
pnpm build

# 启动生产服务器
pnpm start

# 类型检查
pnpm exec tsc --noEmit

# 代码格式化
pnpm format
```

## 📝 项目结构

```
code/
├── app/                    # Next.js App Router
│   ├── api/               # API 路由
│   │   ├── auth/         # 认证API
│   │   ├── products/     # 商品API
│   │   ├── admin/        # 管理员API
│   │   └── ai/           # AI客服API
│   ├── admin/            # 管理后台页面
│   ├── auth/             # 登录注册页面
│   ├── product/          # 商品相关页面
│   ├── messages/         # 消息页面
│   ├── ai-assistant/     # AI客服页面
│   └── ...               # 其他页面
├── components/            # React 组件
│   ├── ui/               # shadcn/ui 组件
│   ├── product-card.tsx  # 商品卡片
│   └── category-nav.tsx  # 分类导航
├── lib/                   # 工具函数
│   └── mongodb.ts        # MongoDB 连接
├── models/                # 数据模型
│   ├── User.ts           # 用户模型
│   ├── Product.ts        # 商品模型
│   └── Order.ts          # 订单模型
└── public/                # 静态资源
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 📞 联系方式

- 邮箱: support@campus-market.com
- 网站: https://campus-market.com
