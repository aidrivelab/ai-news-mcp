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

## Today's Top AI Highlights (2026/12/12)

- [如何为多智能体编码构建可靠护栏](https://ainews.pcfox.cn/items/cny12qlxuhcr3iurq9z61k6ho)
- [OpenAI 发布 GPT-6.3 Astra](https://ainews.pcfox.cn/items/tnk3me9crpil9pda6e6il6n93)
- [Mozilla 如何用 GPT-6 Cyber 发现 146 个 Firefox 漏洞](https://ainews.pcfox.cn/items/vayzbkkroblzgt89m1akdxtbo)
- [用 Gemini 4 Neon、Nano Banana 3 和 Claude Fable 5.2 搭配生成产品落地页](https://ainews.pcfox.cn/items/bxuzrjgf5flwy9wcmosc6jjzs)
- [AWS 详解 Claude Managed Agents for Amazon Bedrock 预览版的托管架构与配置流程](https://ainews.pcfox.cn/items/ds41v9jlhnd4uz04n09p6gt1w)

👉 [View Full Daily Briefing & All Hot Topics](https://ainews.pcfox.cn/daily)

## Developer Deployment & Cost-Saving Guides

- [99 RMB Cloud Server 10-Min OpenClaw / AI Agent Deployment Guide](https://ainews.pcfox.cn/guides/openclaw-99-cloud-deploy)
- [2026 LLM API Pricing & Free Token Quotas Summary](https://ainews.pcfox.cn/guides/llm-api-free-quota-2026)
- [MCP Server Quickstart for AI Coding Assistants](https://ainews.pcfox.cn/guides/mcp-server-quickstart)
