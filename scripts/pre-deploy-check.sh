#!/bin/bash

echo "🚀 Vercel部署前检查..."
echo ""

# 颜色定义
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查计数
PASSED=0
FAILED=0

# 1. 检查Node版本
echo "1️⃣  检查Node版本..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -ge 18 ]; then
    echo -e "${GREEN}✅ Node版本: $(node -v)${NC}"
    ((PASSED++))
else
    echo -e "${RED}❌ Node版本过低，需要18或更高${NC}"
    ((FAILED++))
fi
echo ""

# 2. 检查依赖安装
echo "2️⃣  检查依赖..."
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✅ 依赖已安装${NC}"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  依赖未安装，正在安装...${NC}"
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ 依赖安装成功${NC}"
        ((PASSED++))
    else
        echo -e "${RED}❌ 依赖安装失败${NC}"
        ((FAILED++))
    fi
fi
echo ""

# 3. 检查环境变量示例文件
echo "3️⃣  检查环境变量配置..."
if [ -f ".env.example" ]; then
    echo -e "${GREEN}✅ .env.example 存在${NC}"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  .env.example 不存在${NC}"
fi
echo ""

# 4. 检查.gitignore
echo "4️⃣  检查.gitignore..."
if grep -q ".env.local" .gitignore 2>/dev/null; then
    echo -e "${GREEN}✅ .env.local 已在.gitignore中${NC}"
    ((PASSED++))
else
    echo -e "${RED}❌ .env.local 未在.gitignore中${NC}"
    ((FAILED++))
fi
echo ""

# 5. TypeScript类型检查
echo "5️⃣  TypeScript类型检查..."
if npm run build > /dev/null 2>&1; then
    echo -e "${GREEN}✅ TypeScript类型检查通过${NC}"
    ((PASSED++))
else
    echo -e "${RED}❌ TypeScript类型检查失败${NC}"
    echo "运行 'npm run build' 查看详细错误"
    ((FAILED++))
fi
echo ""

# 6. 检查必要文件
echo "6️⃣  检查必要文件..."
REQUIRED_FILES=("package.json" "next.config.mjs" "tsconfig.json" "postcss.config.mjs")
for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✅ $file${NC}"
        ((PASSED++))
    else
        echo -e "${RED}❌ $file 缺失${NC}"
        ((FAILED++))
    fi
done
echo ""

# 7. 检查Git状态
echo "7️⃣  检查Git状态..."
if git rev-parse --git-dir > /dev/null 2>&1; then
    if [ -z "$(git status --porcelain)" ]; then
        echo -e "${GREEN}✅ 所有更改已提交${NC}"
        ((PASSED++))
    else
        echo -e "${YELLOW}⚠️  有未提交的更改${NC}"
        echo "运行以下命令提交："
        echo "  git add ."
        echo "  git commit -m 'Ready for deployment'"
        echo "  git push"
    fi
else
    echo -e "${YELLOW}⚠️  不是Git仓库${NC}"
fi
echo ""

# 总结
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 检查结果："
echo -e "${GREEN}✅ 通过: $PASSED${NC}"
if [ $FAILED -gt 0 ]; then
    echo -e "${RED}❌ 失败: $FAILED${NC}"
fi
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 所有检查通过！可以部署到Vercel了！${NC}"
    echo ""
    echo "📝 下一步："
    echo "1. 访问 https://vercel.com"
    echo "2. 导入你的GitHub仓库"
    echo "3. 配置环境变量（见VERCEL_DEPLOYMENT.md）"
    echo "4. 点击Deploy"
    exit 0
else
    echo -e "${RED}⚠️  请修复上述问题后再部署${NC}"
    exit 1
fi
