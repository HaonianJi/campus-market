# 🚀 部署检查清单

## 你的信息

- **GitHub用户名：** HaonianJi
- **GitHub仓库：** https://github.com/HaonianJi/campus-market
- **项目路径：** /Users/haonianji/Downloads/code

---

## ✅ 部署前检查

### 1. 代码准备
- [ ] 所有功能已完成并测试
- [ ] 本地构建成功 (`npm run build`)
- [ ] 没有TypeScript错误
- [ ] 环境变量已配置（.env.local）

### 2. Git准备
- [ ] Git已初始化
- [ ] 所有文件已添加到Git
- [ ] 代码已提交
- [ ] .gitignore已配置（包含.env.local）

### 3. GitHub准备
- [ ] GitHub账号已登录
- [ ] 仓库已创建：campus-market
- [ ] 代码已推送到GitHub
- [ ] 仓库可以访问

### 4. 数据库准备
- [ ] MongoDB Atlas账号已创建
- [ ] 免费集群已创建
- [ ] 数据库用户已创建
- [ ] 网络访问已设置（0.0.0.0/0）
- [ ] 连接字符串已获取

### 5. API密钥准备
- [ ] SiliconFlow API Key已获取
- [ ] JWT Secret已生成

---

## 🚀 快速部署步骤

### 方法1：使用一键脚本（推荐）

```bash
cd /Users/haonianji/Downloads/code
./deploy.sh
```

这个脚本会自动：
1. ✅ 检查Git配置
2. ✅ 提交代码
3. ✅ 连接GitHub
4. ✅ 推送代码

### 方法2：手动部署

#### 步骤1：推送到GitHub

```bash
# 初始化Git
git init

# 配置用户信息
git config user.name "HaonianJi"
git config user.email "your-email@example.com"

# 添加并提交
git add .
git commit -m "Initial commit: 校园二手交易平台"

# 连接GitHub
git remote add origin https://github.com/HaonianJi/campus-market.git
git branch -M main

# 推送
git push -u origin main
```

#### 步骤2：部署到Vercel

1. 访问 https://vercel.com
2. 使用GitHub登录
3. 点击 "Add New..." → "Project"
4. 选择 `HaonianJi/campus-market`
5. 配置环境变量
6. 点击 "Deploy"

---

## 🔑 环境变量配置

在Vercel中添加以下环境变量：

```bash
# MongoDB连接（必填）
MONGODB_URI=mongodb+srv://admin:你的密码@cluster0.xxxxx.mongodb.net/campus-market?retryWrites=true&w=majority

# JWT密钥（必填）
JWT_SECRET=campus-market-secret-2024

# AI API密钥（必填）
SILICONFLOW_API_KEY=sk-oslphuyaowpoqhwnsjshituxctanqsubpcyaivwumipwnfds

# 应用URL（部署后填写）
NEXT_PUBLIC_APP_URL=
```

**重要：** 每个变量都要勾选 Production、Preview、Development 三个环境！

---

## 📋 部署后检查

### 1. 访问网站
- [ ] 网站可以正常访问
- [ ] 首页加载正常
- [ ] 没有404错误

### 2. 测试功能
- [ ] 用户注册功能
- [ ] 用户登录功能
- [ ] 商品浏览功能
- [ ] 商品发布功能
- [ ] 聊天功能
- [ ] AI客服功能
- [ ] 卖家AI功能
- [ ] 买家AI功能

### 3. 检查数据库
- [ ] MongoDB连接成功
- [ ] 数据可以正常保存
- [ ] 数据可以正常读取

### 4. 更新APP_URL
- [ ] 复制Vercel URL
- [ ] 更新环境变量 NEXT_PUBLIC_APP_URL
- [ ] 重新部署

---

## 🔧 故障排除

### 问题1：推送到GitHub失败

**错误：** `Permission denied`

**解决方案：**
1. 创建Personal Access Token
   - 访问 https://github.com/settings/tokens
   - 生成新Token，勾选 `repo` 权限
2. 推送时使用Token作为密码

**错误：** `Repository not found`

**解决方案：**
1. 在GitHub创建仓库：https://github.com/new
2. 仓库名：campus-market
3. 不要勾选任何初始化选项

### 问题2：Vercel部署失败

**错误：** `Build failed`

**解决方案：**
1. 检查本地构建：`npm run build`
2. 修复TypeScript错误
3. 重新推送代码

**错误：** `500 Internal Server Error`

**解决方案：**
1. 检查Vercel Function Logs
2. 确认环境变量已配置
3. 确认MongoDB连接字符串正确

### 问题3：MongoDB连接失败

**错误：** `MongooseError: Operation timed out`

**解决方案：**
1. 检查MongoDB Atlas网络访问
2. 确认设置为 `0.0.0.0/0`
3. 检查连接字符串格式

---

## 📚 相关文档

| 文档 | 说明 |
|------|------|
| `GITHUB_SETUP.md` | GitHub仓库设置详细指南 |
| `QUICK_DEPLOY.md` | 5分钟快速部署指南 |
| `VERCEL_DEPLOYMENT.md` | Vercel完整部署文档 |
| `DEPLOY_NOW.md` | 立即部署指南 |
| `deploy.sh` | 一键部署脚本 |

---

## 🎯 部署时间估算

| 步骤 | 时间 | 说明 |
|------|------|------|
| GitHub推送 | 1分钟 | 使用deploy.sh脚本 |
| MongoDB设置 | 2分钟 | 创建Atlas集群 |
| Vercel部署 | 3分钟 | 导入项目+配置 |
| **总计** | **6分钟** | 首次部署 |

---

## ✅ 部署成功标志

当你看到以下内容时，说明部署成功：

1. ✅ GitHub仓库有代码
   - https://github.com/HaonianJi/campus-market

2. ✅ Vercel显示 "Ready"
   - 部署状态为绿色

3. ✅ 网站可以访问
   - https://your-project.vercel.app

4. ✅ 功能正常工作
   - 可以注册、登录、浏览商品

---

## 🎉 部署完成后

### 1. 分享你的项目
```
🎉 我的校园二手交易平台上线了！

🔗 网站：https://your-project.vercel.app
💻 代码：https://github.com/HaonianJi/campus-market

功能特性：
✅ 用户系统
✅ 商品交易
✅ 实时聊天
✅ AI助手（平台客服、卖家助手、买家助手）
✅ 管理后台

技术栈：Next.js 16 + TypeScript + MongoDB + AI
```

### 2. 后续优化
- [ ] 配置自定义域名
- [ ] 启用Vercel Analytics
- [ ] 配置图片存储（Cloudinary）
- [ ] 添加更多功能
- [ ] 优化性能

### 3. 维护
- [ ] 定期检查日志
- [ ] 监控数据库使用量
- [ ] 更新依赖包
- [ ] 修复bug

---

**准备好了吗？运行 `./deploy.sh` 开始部署！🚀**
