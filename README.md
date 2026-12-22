# AIDriveLab AI News MCP Server

> Zero-auth, ready-to-use **Remote MCP Server** (`Streamable HTTP`) providing real-time bilingual AI industry news, multi-source hot-topic clusters, daily/weekly briefings, and structured developer summaries.

- **MCP Endpoint**: `https://ainews.pcfox.cn/api/mcp`
- **Docs & Interactive Guide**: https://ainews.pcfox.cn/agent
- **llms.txt**: https://ainews.pcfox.cn/llms.txt
- **Telegram Live Feed**: https://t.me/AIDriveLabNews

## Tools

All tools are read-only, require no API key, and return JSON.

| Tool | What it does |
| --- | --- |
| `myhot_get_latest` | Latest items for a 24h or 7d briefing (selected picks or all public items, optional category) |
| `myhot_search` | Search the last 7 days by topic, company, model, product or person |
| `myhot_get_hot_topics` | Current Top 10 with ranks and the public IDs needed by `myhot_get_story` |
| `myhot_get_story` | Timeline, latest development and related events for one story |
| `myhot_get_daily` | Edited daily overview: latest issue or a specific YYYY-MM-DD |
| `myhot_get_weekly` | Edited weekly report: latest or a given ISO week |
| `myhot_get_monthly` | Edited monthly report: latest or a given month |
| `myhot_get_pictures` | Latest curated AI visual gallery items (infographics, AI art with prompts, UI shots, memes) |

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

## Embed the Hot-Topic Card (1 line, any HTML page)

Drop this into any page you control (blog, docs, project homepage) to render the current Top 5 AI hot topics live. It calls `https://ainews.pcfox.cn/api/v1/hot-topics` (anonymous, `Access-Control-Allow-Origin: *`, 60s cache), falls back to a plain link if the API is unreachable, and keeps every style inline so nothing leaks into the host page. Clicks are tagged `utm_source=widget` so embeds are measurable.

```html
<div data-aidrivelab-hot data-limit="5"></div>
<script src="https://cdn.jsdelivr.net/gh/aidrivelab/ai-news-mcp@master/widget/aidrivelab-hot.js" defer></script>
```

`data-limit` is optional (default `5`). Script size ~4.7 KB, MIT licensed. (GitHub READMEs cannot execute scripts — paste the snippet into your own page.)

**Live demo:** https://aidrivelab.github.io/ai-news-mcp/ — same page rendered as real HTML (GitHub Pages), so the embed actually executes there.

## Official MCP Registry

This server is published in the [official MCP Registry](https://registry.modelcontextprotocol.io) as `io.github.aidrivelab/ai-news-mcp` (status: `active`). Clients and aggregators that read the registry can discover the endpoint without any manual configuration:

```bash
curl "https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.aidrivelab/ai-news-mcp"
```

## Today's Top AI Highlights (2026/12/22)

- [OpenAI 发布 GPT-6.2 Cyber 及 Daybreak 网络安全模型](https://ainews.pcfox.cn/items/cpynm7fibs1ytnm8xpt10vpas)
- [AWS 宣布 Claude Opus 5.6 与 Claude Sonnet 5.6 上线 Amazon Bedrock](https://ainews.pcfox.cn/items/w8djxj4db91re7nl7ylzubuig)
- [AWS 开源 macOS 端侧 AI 应用 cross-app-local-ai，整合文本改写、语音转写与 TTS](https://ainews.pcfox.cn/items/dl0w5ik75sogpizpwq8ej60s8)
- [Anthropic 发布 Claude Opus 5.6 和 Claude Sonnet 5.6](https://ainews.pcfox.cn/items/rig18jky65tikjqryj885ztnl)
- [开源工具 skyphone v0.1.0 发布：AI 编码智能体通过 ADB 实时操控手机屏幕](https://ainews.pcfox.cn/items/w9xfan8lrpbbhhzo2g2jvt41c)

👉 [View Full Daily Briefing & All Hot Topics](https://ainews.pcfox.cn/daily)

## Developer Deployment & Cost-Saving Guides

- [📚 Full tutorial index (7 guides, zh-CN)](https://aidrivelab.github.io/ai-news-mcp/guides.html) — cloud deploy, free API quotas, and per-client MCP setup in one page
- [99 RMB Cloud Server 10-Min OpenClaw / AI Agent Deployment Guide](https://ainews.pcfox.cn/guides/openclaw-99-cloud-deploy)
- [2026 LLM API Pricing & Free Token Quotas Summary](https://ainews.pcfox.cn/guides/llm-api-free-quota-2026)
- [MCP Server Quickstart for AI Coding Assistants](https://ainews.pcfox.cn/guides/mcp-server-quickstart)
