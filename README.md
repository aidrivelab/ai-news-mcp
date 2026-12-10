# AIDriveLab AI News MCP Server

> Zero-auth, ready-to-use **Remote MCP Server** (`Streamable HTTP`) providing real-time bilingual AI industry news, multi-source hot-topic clusters, daily/weekly briefings, and structured developer summaries.

- **MCP Endpoint**: `https://ainews.pcfox.cn/api/mcp`
- **Docs & Interactive Guide**: https://ainews.pcfox.cn/agent
- **llms.txt**: https://ainews.pcfox.cn/llms.txt
- **Telegram Live Feed**: https://t.me/AIDriveLabNews

## Quick Connect (No API Key, No Local Install)

### Cursor / Claude Desktop / Trae (`mcp.json`)

```json
{
  "mcpServers": {
    "aidrivelab": {
      "url": "https://ainews.pcfox.cn/api/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http aidrivelab https://ainews.pcfox.cn/api/mcp
```

## Today's Top AI Highlights (2026/12/10)

- [OpenAI 报告 ChatGPT 与 Codex 单次查询电力及水资源消耗](https://ainews.pcfox.cn/items/i1ec0wl8wyw0l2ikjn2o095c7)
- [用 AgentCore payments 为 AI 购物智能体实现安全结账](https://ainews.pcfox.cn/items/q6dbjyd7a9ypxg6losx5vopnp)
- [CUGA 如何让智能体在无人提示时主动监听、执行并向团队聊天频道汇报](https://ainews.pcfox.cn/items/pdzdrhctw7kliafiynl4lqi3x)
- [Hugging Face 发布 recall-eval 编码智能体记忆评测基准](https://ainews.pcfox.cn/items/mmribbfrzgwu6hbe9yv5o6vnu)
- [Google DeepMind 发布 Nano Banana 3，支持精确图像编辑与图层拆分](https://ainews.pcfox.cn/items/w56ay4pgzk0w5ivz8jq3x1tu1)

👉 [View Full Daily Briefing & All Hot Topics](https://ainews.pcfox.cn/daily)

## Developer Deployment & Cost-Saving Guides

- [99 RMB Cloud Server 10-Min OpenClaw / AI Agent Deployment Guide](https://ainews.pcfox.cn/guides/openclaw-99-cloud-deploy)
- [2026 LLM API Pricing & Free Token Quotas Summary](https://ainews.pcfox.cn/guides/llm-api-free-quota-2026)
- [MCP Server Quickstart for AI Coding Assistants](https://ainews.pcfox.cn/guides/mcp-server-quickstart)
