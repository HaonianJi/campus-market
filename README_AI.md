# AI客服功能使用指南

## 功能介绍

本项目集成了基于 SiliconFlow API 的 AI 客服功能，支持多种大语言模型，包括：
- Kimi-K2-Thinking（月之暗面推理模型）
- Qwen2.5-7B-Instruct（阿里通义千问）
- DeepSeek-V3（深度求索）
- 等多种开源模型

## 快速开始

### 1. 获取 API Key

访问 [SiliconFlow 官网](https://cloud.siliconflow.cn) 注册账号并获取 API Key。

新用户赠送免费额度，足够测试使用。

### 2. 配置环境变量

在 `.env.local` 文件中添加：

```bash
SILICONFLOW_API_KEY=your-api-key-here
```

### 3. 访问 AI 客服

- 方式1：访问 `/ai-assistant` 页面
- 方式2：在消息页面 `/messages` 点击顶部的"AI客服助手"卡片

## 支持的模型

### 推荐模型

**Qwen/Qwen2.5-7B-Instruct**（默认）
- 速度快，响应及时
- 免费额度充足
- 适合日常客服对话

**moonshotai/Kimi-K2-Thinking**
- 推理能力强
- 适合复杂问题
- 需要更多token

### 切换模型

编辑 `app/api/ai/chat/route.ts` 文件，修改 `model` 参数：

```typescript
const completion = await client.chat.completions.create({
  model: 'moonshotai/Kimi-K2-Thinking', // 更换为其他模型
  messages: messages as any,
  temperature: 0.7,
  max_tokens: 1000,
})
```

## API 参数说明

### 基础参数

- `model`: 模型名称
- `messages`: 对话历史
- `temperature`: 随机性（0-1，越高越随机）
- `max_tokens`: 最大生成token数

### 高级参数（可选）

- `enable_thinking`: 是否启用推理模式（部分模型支持）
- `thinking_budget`: 推理token预算（128-32768）
- `top_p`: 核采样参数
- `stream`: 是否流式输出

## 功能特点

### 1. 智能对话
- 支持多轮对话
- 自动保存对话历史（最近3轮）
- 实时响应

### 2. 快捷问题
- 预设常见问题
- 一键发送
- 快速获得答案

### 3. 降级处理
- API 失败时自动降级
- 提供友好错误提示
- 引导用户联系人工客服

## 成本优化

### 免费模型推荐

1. **Qwen/Qwen2.5-7B-Instruct** - 首选
2. **THUDM/glm-4-9b-chat** - 备选
3. **internlm/internlm2_5-7b-chat** - 备选

### 节省token技巧

1. 限制对话历史长度（当前为3轮）
2. 设置合理的 `max_tokens`
3. 使用较小的模型处理简单问题

## 自定义客服

编辑 `app/api/ai/chat/route.ts` 中的系统提示词：

```typescript
{
  role: 'system',
  content: `你是校园二手交易平台的AI客服助手。你的职责是：
1. 回答用户关于平台使用的问题
2. 帮助用户解决交易中的问题
3. 提供友好、专业的服务
...
`,
}
```

## 常见问题

### Q: API Key 无效？
A: 检查 `.env.local` 文件是否正确配置，重启开发服务器。

### Q: 响应太慢？
A: 尝试切换到更小的模型，如 Qwen2.5-7B。

### Q: 超出token限制？
A: 减少 `max_tokens` 或清空对话历史。

### Q: 如何启用流式输出？
A: 设置 `stream: true`，需要修改前端代码支持 SSE。

## 技术架构

```
用户 → AI客服页面 → Next.js API Route → SiliconFlow API → AI模型
                ↓
            对话历史管理
```

## 相关文件

- `/app/ai-assistant/page.tsx` - AI客服页面
- `/app/api/ai/chat/route.ts` - AI对话API
- `/app/messages/page.tsx` - 消息页面（含入口）
- `.env.local` - 环境变量配置

## 更多资源

- [SiliconFlow 文档](https://docs.siliconflow.cn)
- [OpenAI SDK 文档](https://github.com/openai/openai-node)
- [支持的模型列表](https://cloud.siliconflow.cn/models)
