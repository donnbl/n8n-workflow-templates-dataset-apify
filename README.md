# n8n Workflow Templates Dataset — Node.js & MCP Client

Zero-dependency Node.js CLI & MCP server configuration for bulk-extracting **n8n** workflow templates, node metadata, categories, and views as clean JSON — powered by the live Pay-Per-Event Apify Actor:

- **Apify Store (Run Cloud or MCP):** https://apify.com/statuesque_mainland/n8n-workflow-templates-scraper
- **Self-Hosted AI + n8n Guide:** https://vrammeter.com/n8n-template/
- **All Diamond Prime Tools & APIs:** https://dprime.org/links/

## Quick Start (Node.js 18+)

```bash
export APIFY_TOKEN="your_apify_token"
node index.js --search "ai agent" --max 25
```

Preview payload without calling the API:

```bash
node index.js --dry-run --search "rag" --max 10
```

## Connect via MCP (Claude, Cursor, Antigravity)

Copy [`mcp-config.json`](./mcp-config.json) into your MCP client config and set `APIFY_TOKEN`.

## License

MIT
