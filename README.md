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

- [GitHub 发布 2026 年 5 月安全事件调查报告](https://ainews.pcfox.cn/items/k8v99ps0e1pycxpckvqwieaq0)
- [Nemotron 3 与 3.5 开放训练数据及合成数据构建方法](https://ainews.pcfox.cn/items/du8ssfr8jizr0jf34zkcinmvg)
- [开源模型的价值与定制时机：从 Prompt 到强化学习的技术选择指南](https://ainews.pcfox.cn/items/xgw5vxhoekce1vr3dli1heeyb)
- [Phonon TTS 支持语言扩展至 15 种](https://ainews.pcfox.cn/items/y4eyfsmjycpfb50jg9o9t99n6)
- [欧盟 AI 办公室危害操纵评测结果以标准化开放格式公开](https://ainews.pcfox.cn/items/ork3c5tddm11b8ff3vb6lkvj1)

👉 [View Full Daily Briefing & All Hot Topics](https://ainews.pcfox.cn/daily)

## Developer Deployment & Cost-Saving Guides

- [99 RMB Cloud Server 10-Min OpenClaw / AI Agent Deployment Guide](https://ainews.pcfox.cn/guides/openclaw-99-cloud-deploy)
- [2026 LLM API Pricing & Free Token Quotas Summary](https://ainews.pcfox.cn/guides/llm-api-free-quota-2026)
- [MCP Server Quickstart for AI Coding Assistants](https://ainews.pcfox.cn/guides/mcp-server-quickstart)
