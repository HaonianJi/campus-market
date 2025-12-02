# Vercel 部署指南

## 🚀 快速部署步骤

### 1. 准备工作

#### 1.1 确保代码已提交到Git
```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

#### 1.2 准备MongoDB数据库
**选项A：使用MongoDB Atlas（推荐）**
1. 访问 https://www.mongodb.com/cloud/atlas
2. 注册/登录账号
3. 创建免费集群（Free Tier）
4. 创建数据库用户
5. 获取连接字符串，格式如：
   ```
   mongodb+srv://username:password@cluster.mongodb.net/campus-market?retryWrites=true&w=majority
   ```

**选项B：使用Railway MongoDB**
1. 访问 https://railway.app
2. 创建新项目
3. 添加MongoDB服务
4. 获取连接字符串

---

### 2. 部署到Vercel

#### 2.1 访问Vercel
1. 打开 https://vercel.com
2. 使用GitHub账号登录

#### 2.2 导入项目
1. 点击 "Add New Project"
2. 选择你的GitHub仓库
3. 点击 "Import"

#### 2.3 配置环境变量
在 "Environment Variables" 部分添加以下变量：

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `MONGODB_URI` | `mongodb+srv://...` | MongoDB连接字符串 |
| `JWT_SECRET` | `your-secret-key-here` | JWT密钥（随机字符串） |
| `SILICONFLOW_API_KEY` | `sk-...` | AI API密钥 |
| `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` | 应用URL（部署后自动生成） |

**重要提示：**
- 所有环境变量都要添加到 Production、Preview、Development 三个环境
- JWT_SECRET 建议使用强随机字符串，可以用这个命令生成：
  ```bash
  openssl rand -base64 32
  ```

#### 2.4 部署设置
- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`
- **Node Version:** 18.x 或更高

#### 2.5 开始部署
点击 "Deploy" 按钮，等待部署完成（约2-3分钟）

---

### 3. 部署后配置

#### 3.1 更新APP_URL
1. 部署完成后，Vercel会给你一个URL，如：`https://campus-market.vercel.app`
2. 回到Vercel项目设置
3. 更新 `NEXT_PUBLIC_APP_URL` 环境变量为实际URL
4. 重新部署（点击 "Redeploy"）

#### 3.2 配置自定义域名（可选）
1. 在Vercel项目设置中点击 "Domains"
2. 添加你的域名
3. 按照提示配置DNS记录

---

### 4. 验证部署

访问你的Vercel URL，检查以下功能：

- ✅ 首页正常显示
- ✅ 用户注册/登录
- ✅ 商品浏览
- ✅ AI功能正常
- ✅ 图片上传（需要配置存储）

---

### 5. 常见问题

#### 5.1 MongoDB连接失败
**错误：** `MongooseError: Operation timed out`

**解决方案：**
1. 检查MongoDB Atlas的IP白名单
2. 在Atlas中添加 `0.0.0.0/0` 允许所有IP（或添加Vercel的IP）
3. 确认连接字符串正确

#### 5.2 环境变量未生效
**解决方案：**
1. 确认环境变量已添加到所有环境（Production/Preview/Development）
2. 重新部署项目
3. 检查变量名拼写是否正确

#### 5.3 构建失败
**常见原因：**
- TypeScript类型错误
- 缺少依赖包
- 环境变量未配置

**解决方案：**
```bash
# 本地测试构建
npm run build

# 检查TypeScript错误
npm run type-check
```

#### 5.4 图片上传问题
Vercel的Serverless函数有50MB限制，建议使用：
- **Cloudinary**（推荐）
- **Vercel Blob Storage**
- **AWS S3**
- **阿里云OSS**

---

### 6. 性能优化

#### 6.1 启用缓存
在 `next.config.js` 中配置：
```javascript
module.exports = {
  images: {
    domains: ['your-image-domain.com'],
  },
  // 启用SWC压缩
  swcMinify: true,
}
```

#### 6.2 配置CDN
Vercel自动提供全球CDN，无需额外配置

#### 6.3 数据库连接池
确保使用连接池，避免连接数过多：
```javascript
// lib/mongodb.ts 已配置
const options = {
  maxPoolSize: 10,
  minPoolSize: 5,
}
```

---

### 7. 监控和日志

#### 7.1 查看部署日志
1. 在Vercel项目页面点击 "Deployments"
2. 选择具体的部署
3. 查看 "Build Logs" 和 "Function Logs"

#### 7.2 配置错误追踪（可选）
推荐使用：
- **Sentry**：错误监控
- **LogRocket**：用户行为录制
- **Vercel Analytics**：性能分析

---

### 8. 持续部署

#### 8.1 自动部署
- 推送到 `main` 分支 → 自动部署到生产环境
- 推送到其他分支 → 自动创建预览部署

#### 8.2 回滚
如果新版本有问题：
1. 在Vercel项目页面找到之前的部署
2. 点击 "Promote to Production"

---

### 9. 安全检查清单

- ✅ 所有敏感信息都在环境变量中
- ✅ `.env.local` 已添加到 `.gitignore`
- ✅ MongoDB连接字符串使用强密码
- ✅ JWT_SECRET 使用强随机字符串
- ✅ API路由有适当的权限验证
- ✅ 输入验证和清理
- ✅ CORS配置正确

---

### 10. 成本估算

**Vercel免费版限制：**
- ✅ 100GB带宽/月
- ✅ 无限部署
- ✅ 自动HTTPS
- ✅ 全球CDN
- ⚠️ Serverless函数执行时间：10秒
- ⚠️ 函数大小：50MB

**MongoDB Atlas免费版：**
- ✅ 512MB存储
- ✅ 共享RAM
- ✅ 适合开发和小型项目

**升级建议：**
- 用户 > 1000：考虑Vercel Pro ($20/月)
- 数据 > 500MB：升级MongoDB Atlas ($9/月起)

---

## 🎯 一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/campus-market)

---

## 📞 需要帮助？

- Vercel文档：https://vercel.com/docs
- Next.js文档：https://nextjs.org/docs
- MongoDB Atlas文档：https://docs.atlas.mongodb.com

---

## ✅ 部署检查清单

部署前确认：
- [ ] 代码已推送到GitHub
- [ ] MongoDB数据库已创建
- [ ] 环境变量已准备好
- [ ] 本地构建成功 (`npm run build`)
- [ ] TypeScript无错误

部署后确认：
- [ ] 网站可以访问
- [ ] 用户注册/登录正常
- [ ] 数据库连接正常
- [ ] AI功能正常
- [ ] 所有页面无404错误

---

**祝部署顺利！🚀**
