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

## Today's Top AI Highlights (2026/12/11)

- [Hugging Face 开源 hf-s3ream：PB 级 S3 数据流式复制到 Buckets](https://ainews.pcfox.cn/items/ox5zxuzgc0xofro03rxnnwrdj)
- [Databricks 发布 Unity Gateway Smart Router，生产编码 Agent 成本降 50%](https://ainews.pcfox.cn/items/wrrzcflxx65881mtmbw801s3i)
- [Google Cloud 为 Gemini agent 推出 20+ 合作伙伴插件和 300+ MCP 连接器](https://ainews.pcfox.cn/items/ftvq4dynhk3jw9u1xyijovssn)
- [Google Cloud 发布 Gemini 平台治理、成本效率与沙箱执行新功能](https://ainews.pcfox.cn/items/cw56tkh8yz8l06p7f6dcgu4o8)
- [Google Cloud 全球开放 Gemini agent，新增 minis 分层代理与多模型编排](https://ainews.pcfox.cn/items/zid2rd4i4j069lyxert0q8or7)

👉 [View Full Daily Briefing & All Hot Topics](https://ainews.pcfox.cn/daily)

## Developer Deployment & Cost-Saving Guides

- [99 RMB Cloud Server 10-Min OpenClaw / AI Agent Deployment Guide](https://ainews.pcfox.cn/guides/openclaw-99-cloud-deploy)
- [2026 LLM API Pricing & Free Token Quotas Summary](https://ainews.pcfox.cn/guides/llm-api-free-quota-2026)
- [MCP Server Quickstart for AI Coding Assistants](https://ainews.pcfox.cn/guides/mcp-server-quickstart)
