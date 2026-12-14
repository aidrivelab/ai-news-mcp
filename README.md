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

## Today's Top AI Highlights (2026/12/15)

- [OpenAI 证明 π 与 e 代数独立，仅用 21 页](https://ainews.pcfox.cn/items/z41o178bj8sjjymj9ibt459gt)
- [OpenAI 公开 145 页论文，以自研张量几何理论证明扩展黎曼猜想](https://ainews.pcfox.cn/items/tisebmecvfidlvp6cv3sl38sb)
- [如何为多智能体编码构建可靠护栏](https://ainews.pcfox.cn/items/cny12qlxuhcr3iurq9z61k6ho)
- [OpenAI 发布 GPT-6.3 Astra](https://ainews.pcfox.cn/items/tnk3me9crpil9pda6e6il6n93)
- [Mozilla 如何用 GPT-6 Cyber 发现 146 个 Firefox 漏洞](https://ainews.pcfox.cn/items/vayzbkkroblzgt89m1akdxtbo)

👉 [View Full Daily Briefing & All Hot Topics](https://ainews.pcfox.cn/daily)

## Developer Deployment & Cost-Saving Guides

- [99 RMB Cloud Server 10-Min OpenClaw / AI Agent Deployment Guide](https://ainews.pcfox.cn/guides/openclaw-99-cloud-deploy)
- [2026 LLM API Pricing & Free Token Quotas Summary](https://ainews.pcfox.cn/guides/llm-api-free-quota-2026)
- [MCP Server Quickstart for AI Coding Assistants](https://ainews.pcfox.cn/guides/mcp-server-quickstart)
