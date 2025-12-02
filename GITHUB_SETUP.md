# GitHub 仓库设置指南

## 📋 你的GitHub信息

- **GitHub用户名：** HaonianJi
- **GitHub主页：** https://github.com/HaonianJi
- **仓库地址：** https://github.com/HaonianJi/campus-market

---

## 🚀 创建GitHub仓库（2分钟）

### 方法1：通过GitHub网页创建

1. **访问GitHub**
   - 打开 https://github.com/new
   - 或访问 https://github.com/HaonianJi 点击 "New" 按钮

2. **填写仓库信息**
   ```
   Repository name: campus-market
   Description: 校园二手交易平台 - 基于Next.js 16 + AI功能
   Visibility: Public (或 Private)
   
   ❌ 不要勾选 "Add a README file"
   ❌ 不要勾选 "Add .gitignore"
   ❌ 不要勾选 "Choose a license"
   ```

3. **创建仓库**
   - 点击 "Create repository" 按钮

---

## 💻 推送代码到GitHub

### 步骤1：初始化本地Git仓库

```bash
cd /Users/haonianji/Downloads/code

# 初始化Git（如果还没有）
git init

# 配置用户信息（如果还没配置）
git config user.name "HaonianJi"
git config user.email "your-email@example.com"
```

### 步骤2：添加并提交所有文件

```bash
# 查看文件状态
git status

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 校园二手交易平台 - 完整功能实现"
```

### 步骤3：连接远程仓库并推送

```bash
# 添加远程仓库
git remote add origin https://github.com/HaonianJi/campus-market.git

# 设置主分支
git branch -M main

# 推送到GitHub
git push -u origin main
```

**如果推送需要认证：**
- 使用GitHub Personal Access Token
- 或配置SSH密钥

---

## 🔑 GitHub认证设置

### 方法1：使用Personal Access Token（推荐）

1. **创建Token**
   - 访问 https://github.com/settings/tokens
   - 点击 "Generate new token" → "Generate new token (classic)"
   - 勾选权限：`repo`（完整仓库访问）
   - 点击 "Generate token"
   - **立即复制Token**（只显示一次！）

2. **使用Token推送**
   ```bash
   # 推送时会要求输入用户名和密码
   # Username: HaonianJi
   # Password: 粘贴你的Token（不是GitHub密码）
   git push -u origin main
   ```

3. **保存Token（可选）**
   ```bash
   # macOS使用Keychain保存
   git config --global credential.helper osxkeychain
   ```

### 方法2：使用SSH密钥

1. **生成SSH密钥**
   ```bash
   ssh-keygen -t ed25519 -C "your-email@example.com"
   # 按Enter使用默认路径
   # 可以设置密码或直接Enter跳过
   ```

2. **添加到GitHub**
   ```bash
   # 复制公钥
   cat ~/.ssh/id_ed25519.pub
   
   # 访问 https://github.com/settings/keys
   # 点击 "New SSH key"
   # 粘贴公钥内容
   ```

3. **使用SSH推送**
   ```bash
   # 修改远程仓库URL为SSH
   git remote set-url origin git@github.com:HaonianJi/campus-market.git
   
   # 推送
   git push -u origin main
   ```

---

## ✅ 验证推送成功

推送完成后，访问：
```
https://github.com/HaonianJi/campus-market
```

你应该能看到：
- ✅ 所有代码文件
- ✅ README.md
- ✅ 最新提交记录

---

## 📝 后续操作

### 1. 添加仓库描述
在GitHub仓库页面点击 "About" 旁边的齿轮图标：
```
Description: 校园二手交易平台 - Next.js 16 + AI功能
Website: https://your-app.vercel.app (部署后填写)
Topics: nextjs, typescript, mongodb, ai, marketplace
```

### 2. 创建README徽章（可选）
在README.md顶部添加：
```markdown
![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)
```

### 3. 设置分支保护（可选）
- Settings → Branches → Add rule
- 保护 `main` 分支
- 要求PR审核

---

## 🚀 下一步：部署到Vercel

仓库创建完成后，按照以下文档部署：

1. **快速部署：** `QUICK_DEPLOY.md`
2. **详细指南：** `VERCEL_DEPLOYMENT.md`
3. **立即开始：** `DEPLOY_NOW.md`

---

## 🔧 常见问题

### Q1: 推送时显示 "Permission denied"
**A:** 
- 检查Token权限是否包含 `repo`
- 或配置SSH密钥

### Q2: 推送时显示 "fatal: remote origin already exists"
**A:**
```bash
# 删除现有remote
git remote remove origin

# 重新添加
git remote add origin https://github.com/HaonianJi/campus-market.git
```

### Q3: 文件太大无法推送
**A:**
```bash
# 检查大文件
find . -type f -size +50M

# 添加到.gitignore
echo "large-file.zip" >> .gitignore
```

### Q4: 想要修改提交信息
**A:**
```bash
# 修改最后一次提交
git commit --amend -m "新的提交信息"

# 强制推送
git push -f origin main
```

---

## 📚 Git常用命令

```bash
# 查看状态
git status

# 查看提交历史
git log --oneline

# 查看远程仓库
git remote -v

# 拉取最新代码
git pull origin main

# 创建新分支
git checkout -b feature/new-feature

# 切换分支
git checkout main

# 合并分支
git merge feature/new-feature
```

---

**GitHub仓库设置完成！现在可以部署到Vercel了！🚀**
