# 🚀 快速部署到Vercel（5分钟）

## 步骤1：准备MongoDB数据库（2分钟）

### 使用MongoDB Atlas（推荐）

1. **访问** https://www.mongodb.com/cloud/atlas/register
2. **注册/登录** 账号
3. **创建集群**
   - 选择 "Free" 免费版
   - 选择离你最近的区域（如：Hong Kong）
   - 点击 "Create Cluster"
4. **创建数据库用户**
   - 点击 "Database Access"
   - 点击 "Add New Database User"
   - 用户名：`admin`
   - 密码：生成强密码（保存好）
   - 权限：`Atlas Admin`
5. **配置网络访问**
   - 点击 "Network Access"
   - 点击 "Add IP Address"
   - 选择 "Allow Access from Anywhere" (0.0.0.0/0)
6. **获取连接字符串**
   - 点击 "Database" → "Connect"
   - 选择 "Connect your application"
   - 复制连接字符串，格式如：
     ```
     mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - 将 `<password>` 替换为你的实际密码
   - 在末尾添加数据库名：`/campus-market`

**最终连接字符串示例：**
```
mongodb+srv://admin:YourPassword123@cluster0.xxxxx.mongodb.net/campus-market?retryWrites=true&w=majority
```

---

## 步骤2：部署到Vercel（3分钟）

### 2.1 访问Vercel
1. 打开 https://vercel.com/signup
2. 点击 "Continue with GitHub" 使用GitHub登录

### 2.2 导入项目
1. 点击 "Add New..." → "Project"
2. 找到你的仓库 `campus-market`
3. 点击 "Import"

### 2.3 配置环境变量
在 "Environment Variables" 部分添加：

```bash
# MongoDB连接
MONGODB_URI=mongodb+srv://admin:YourPassword123@cluster0.xxxxx.mongodb.net/campus-market?retryWrites=true&w=majority

# JWT密钥（随机字符串）
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345

# AI API密钥
SILICONFLOW_API_KEY=sk-oslphuyaowpoqhwnsjshituxctanqsubpcyaivwumipwnfds

# 应用URL（先留空，部署后再填）
NEXT_PUBLIC_APP_URL=
```

**重要：** 
- 点击每个环境变量右侧的 "Add to all environments" 确保所有环境都有
- `NEXT_PUBLIC_APP_URL` 先留空，部署完成后再更新

### 2.4 开始部署
1. 确认配置：
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: `npm run build`
2. 点击 **"Deploy"** 按钮
3. 等待2-3分钟...

### 2.5 部署完成
1. 部署成功后，你会看到 🎉 Congratulations!
2. 点击 "Visit" 访问你的网站
3. 复制URL（如：`https://campus-market-xxx.vercel.app`）

### 2.6 更新APP_URL
1. 回到Vercel项目页面
2. 点击 "Settings" → "Environment Variables"
3. 找到 `NEXT_PUBLIC_APP_URL`
4. 点击 "Edit"，填入你的Vercel URL
5. 点击 "Save"
6. 回到 "Deployments"，点击最新部署右侧的 "..." → "Redeploy"

---

## 步骤3：验证部署（1分钟）

访问你的网站，测试以下功能：

- ✅ 首页加载正常
- ✅ 点击"注册"按钮
- ✅ 创建测试账号
- ✅ 登录成功
- ✅ 浏览商品页面
- ✅ 访问组件展示系统：`/components-showcase`

---

## 🎉 完成！

你的网站已经成功部署到：
```
https://your-project.vercel.app
```

---

## 常见问题

### Q1: 部署失败，显示 "Build Error"
**A:** 检查构建日志，通常是TypeScript错误或缺少依赖

### Q2: 网站打开显示 "500 Internal Server Error"
**A:** 检查环境变量是否正确配置，特别是 `MONGODB_URI`

### Q3: MongoDB连接失败
**A:** 
1. 确认IP白名单设置为 `0.0.0.0/0`
2. 确认连接字符串中的密码正确
3. 确认数据库用户权限为 `Atlas Admin`

### Q4: AI功能不工作
**A:** 确认 `SILICONFLOW_API_KEY` 已正确配置

---

## 下一步

### 配置自定义域名
1. 在Vercel项目中点击 "Settings" → "Domains"
2. 添加你的域名
3. 按照提示配置DNS

### 启用分析
1. 在Vercel项目中点击 "Analytics"
2. 启用 "Web Analytics"

### 配置图片存储
推荐使用 Cloudinary 或 Vercel Blob Storage

---

## 需要帮助？

查看完整文档：`VERCEL_DEPLOYMENT.md`

---

**祝部署顺利！🚀**
