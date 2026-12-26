#!/usr/bin/env node
/**
 * Zero-dependency client for the live Apify Actor:
 * https://apify.com/statuesque_mainland/n8n-workflow-templates-scraper
 */
const ACTOR_ID = "statuesque_mainland~n8n-workflow-templates-scraper";
const ENDPOINT = `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items`;

function parseArgs(argv) {
  const args = { help: false, dryRun: false, search: "", maxItems: 25 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") args.help = true;
    else if (a === "--dry-run") args.dryRun = true;
    else if (a === "--search" && argv[i + 1]) args.search = argv[++i];
    else if (a === "--max" && argv[i + 1]) args.maxItems = Number(argv[++i]) || 25;
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(`Usage: APIFY_TOKEN=<token> node index.js [--search <term>] [--max <n>] [--dry-run]

Extracts n8n workflow templates, node counts, categories & metadata as clean JSON
from the Pay-Per-Event Apify Actor:
  https://apify.com/statuesque_mainland/n8n-workflow-templates-scraper

Options:
  --search <term>  Optional keyword filter (e.g. "telegram", "rag", "slack")
  --max <n>        Maximum templates per run (default: 25)
  --dry-run        Print request payload without calling the API
  --help           Show this help text`);
    return;
  }

  const input = {
    search: args.search,
    maxItems: args.maxItems,
  };

  if (args.dryRun) {
    console.log(JSON.stringify({ endpoint: ENDPOINT, input }, null, 2));
    return;
  }

  const token = process.env.APIFY_TOKEN;
  if (!token) {
    console.error("Missing APIFY_TOKEN environment variable. Get one at https://console.apify.com/settings/integrations");
    process.exit(1);
  }

  const res = await fetch(`${ENDPOINT}?token=${encodeURIComponent(token)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error(`Apify API error (${res.status}): ${text.slice(0, 400)}`);
    process.exit(1);
  }

  const items = await res.json();
  console.log(JSON.stringify(items, null, 2));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
