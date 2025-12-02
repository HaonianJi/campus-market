# MongoDB 安装和使用指南

## 方式1：使用 Docker（推荐）

### 1. 安装 Docker Desktop
下载地址：https://www.docker.com/products/docker-desktop/

### 2. 启动 Docker Desktop
打开 Docker Desktop 应用程序

### 3. 运行 MongoDB 容器
```bash
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_DATABASE=campus-market \
  mongo:latest
```

### 4. 验证 MongoDB 运行
```bash
docker ps | grep mongodb
```

### 5. 停止/启动 MongoDB
```bash
# 停止
docker stop mongodb

# 启动
docker start mongodb

# 重启
docker restart mongodb
```

---

## 方式2：使用 Homebrew（macOS）

### 1. 安装 MongoDB
```bash
brew tap mongodb/brew
brew install mongodb-community
```

### 2. 启动 MongoDB
```bash
# 启动服务
brew services start mongodb-community

# 或手动启动
mongod --config /opt/homebrew/etc/mongod.conf
```

### 3. 停止 MongoDB
```bash
brew services stop mongodb-community
```

---

## 方式3：MongoDB Atlas（云端，免费）

### 1. 注册账号
访问 https://www.mongodb.com/cloud/atlas/register

### 2. 创建免费集群
- 选择 Free Tier (M0)
- 选择离你最近的区域

### 3. 创建数据库用户
- 设置用户名和密码
- 记录下来

### 4. 获取连接字符串
- 点击 "Connect"
- 选择 "Connect your application"
- 复制连接字符串

### 5. 更新 .env.local
```bash
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-market?retryWrites=true&w=majority
```

---

## 验证 MongoDB 连接

### 测试连接
```bash
# 使用 mongosh 连接
mongosh "mongodb://localhost:27017/campus-market"

# 或使用 MongoDB Compass（GUI工具）
# 下载：https://www.mongodb.com/products/compass
```

### 查看数据库
```javascript
// 在 mongosh 中执行
show dbs
use campus-market
show collections
```

---

## 项目中使用 MongoDB

### 1. 确保 MongoDB 运行
```bash
# Docker
docker start mongodb

# 或 Homebrew
brew services start mongodb-community
```

### 2. 启动项目
```bash
pnpm dev
```

### 3. 测试 API

**注册用户：**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "2021001",
    "email": "test@edu.cn",
    "password": "123456",
    "name": "测试用户"
  }'
```

**登录：**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@edu.cn",
    "password": "123456"
  }'
```

**获取商品列表：**
```bash
curl http://localhost:3000/api/products
```

---

## 常见问题

### Q: 连接失败 ECONNREFUSED
A: MongoDB 未启动，执行 `docker start mongodb` 或 `brew services start mongodb-community`

### Q: 认证失败
A: 检查 `.env.local` 中的 `MONGODB_URI` 是否正确

### Q: 数据库为空
A: 首次使用需要通过 API 创建数据，或导入测试数据

---

## 导入测试数据（可选）

创建文件 `seed-data.js`：

```javascript
// 连接 MongoDB
const { MongoClient } = require('mongodb')

const uri = 'mongodb://localhost:27017'
const client = new MongoClient(uri)

async function seedData() {
  await client.connect()
  const db = client.db('campus-market')
  
  // 插入测试用户
  await db.collection('users').insertMany([
    {
      studentId: '2021001',
      email: 'zhang@edu.cn',
      name: '张三',
      password: '$2a$10$...', // bcrypt hash
      verified: true,
      rating: 4.8,
      createdAt: new Date(),
    }
  ])
  
  console.log('测试数据导入成功！')
  await client.close()
}

seedData()
```

运行：
```bash
node seed-data.js
```

---

## 推荐工具

1. **MongoDB Compass** - 官方GUI工具
   https://www.mongodb.com/products/compass

2. **Studio 3T** - 功能强大的MongoDB IDE
   https://studio3t.com/

3. **mongosh** - 官方命令行工具
   ```bash
   brew install mongosh
   ```
