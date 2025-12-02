#!/bin/bash

echo "🚀 校园二手交易平台 - 一键部署脚本"
echo "=================================="
echo ""

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ 错误：请在项目根目录运行此脚本${NC}"
    exit 1
fi

echo -e "${BLUE}📋 你的GitHub信息：${NC}"
echo "   用户名: HaonianJi"
echo "   仓库: https://github.com/HaonianJi/campus-market"
echo ""

# 步骤1：检查Git
echo -e "${BLUE}步骤 1/4: 检查Git配置${NC}"
if git rev-parse --git-dir > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Git仓库已初始化${NC}"
else
    echo -e "${YELLOW}⚠️  初始化Git仓库...${NC}"
    git init
    echo -e "${GREEN}✅ Git初始化完成${NC}"
fi

# 检查Git用户配置
if [ -z "$(git config user.name)" ]; then
    echo -e "${YELLOW}⚠️  设置Git用户名...${NC}"
    git config user.name "HaonianJi"
fi

if [ -z "$(git config user.email)" ]; then
    echo -e "${YELLOW}⚠️  请设置Git邮箱：${NC}"
    read -p "   输入你的邮箱: " email
    git config user.email "$email"
fi

echo ""

# 步骤2：添加并提交代码
echo -e "${BLUE}步骤 2/4: 提交代码${NC}"
git add .

if [ -z "$(git status --porcelain)" ]; then
    echo -e "${GREEN}✅ 没有需要提交的更改${NC}"
else
    git commit -m "Initial commit: 校园二手交易平台 - 完整功能实现

功能特性：
- ✅ 用户注册/登录系统
- ✅ 商品发布和浏览
- ✅ 实时聊天系统
- ✅ 三大AI功能（平台客服、卖家助手、买家助手）
- ✅ 管理后台
- ✅ 组件展示系统
- ✅ 完整的UI/UX设计

技术栈：
- Next.js 16 + React 19
- TypeScript 5.9
- MongoDB + Mongoose
- TailwindCSS 4.1
- SiliconFlow AI API"
    
    echo -e "${GREEN}✅ 代码已提交${NC}"
fi

echo ""

# 步骤3：连接GitHub
echo -e "${BLUE}步骤 3/4: 连接GitHub仓库${NC}"

# 检查是否已有remote
if git remote | grep -q "origin"; then
    echo -e "${YELLOW}⚠️  检测到已存在的remote，是否要更新？ (y/n)${NC}"
    read -p "   " update_remote
    if [ "$update_remote" = "y" ]; then
        git remote remove origin
        git remote add origin https://github.com/HaonianJi/campus-market.git
        echo -e "${GREEN}✅ Remote已更新${NC}"
    else
        echo -e "${YELLOW}⚠️  保持现有remote${NC}"
    fi
else
    git remote add origin https://github.com/HaonianJi/campus-market.git
    echo -e "${GREEN}✅ Remote已添加${NC}"
fi

# 设置主分支
git branch -M main

echo ""

# 步骤4：推送到GitHub
echo -e "${BLUE}步骤 4/4: 推送到GitHub${NC}"
echo -e "${YELLOW}⚠️  准备推送到 https://github.com/HaonianJi/campus-market${NC}"
echo ""
echo "如果需要认证，请使用："
echo "  用户名: HaonianJi"
echo "  密码: 你的GitHub Personal Access Token"
echo ""
echo "还没有Token？访问: https://github.com/settings/tokens"
echo ""
read -p "按Enter继续推送..." 

if git push -u origin main; then
    echo ""
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${GREEN}🎉 代码已成功推送到GitHub！${NC}"
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo -e "${BLUE}📦 你的仓库地址：${NC}"
    echo "   https://github.com/HaonianJi/campus-market"
    echo ""
    echo -e "${BLUE}🚀 下一步：部署到Vercel${NC}"
    echo ""
    echo "1. 访问 https://vercel.com"
    echo "2. 使用GitHub登录"
    echo "3. 导入 HaonianJi/campus-market 仓库"
    echo "4. 配置环境变量（见 QUICK_DEPLOY.md）"
    echo "5. 点击 Deploy"
    echo ""
    echo -e "${BLUE}📚 详细文档：${NC}"
    echo "   - GITHUB_SETUP.md - GitHub设置指南"
    echo "   - QUICK_DEPLOY.md - 快速部署指南"
    echo "   - VERCEL_DEPLOYMENT.md - 完整部署文档"
    echo ""
else
    echo ""
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${RED}❌ 推送失败${NC}"
    echo -e "${RED}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
    echo -e "${YELLOW}常见问题：${NC}"
    echo ""
    echo "1. 认证失败"
    echo "   解决：使用Personal Access Token而不是密码"
    echo "   创建Token: https://github.com/settings/tokens"
    echo ""
    echo "2. 仓库不存在"
    echo "   解决：先在GitHub创建仓库"
    echo "   创建地址: https://github.com/new"
    echo ""
    echo "3. 权限被拒绝"
    echo "   解决：检查Token权限是否包含'repo'"
    echo ""
    echo -e "${BLUE}📚 查看详细帮助：${NC}"
    echo "   cat GITHUB_SETUP.md"
    echo ""
    exit 1
fi
