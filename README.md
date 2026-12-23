# 🔎 SiteIntel MCP — $1.50 Web Reader, Tech-Stack X-Ray & Lead Intel for AI Agents

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![MCP Compatible](https://img.shields.io/badge/MCP-Claude%20%7C%20Cursor%20%7C%20Windsurf-blue.svg)](https://modelcontextprotocol.io)
[![Live API](https://img.shields.io/badge/Cloud%20API-Online%2024%2F7-brightgreen)](https://siteintel-cloud-api.viralradar-cloud-api.workers.dev)
[![viralradar-ai/siteintel-mcp MCP server](https://glama.ai/mcp/servers/viralradar-ai/siteintel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/viralradar-ai/siteintel-mcp)
[![Pricing](https://img.shields.io/badge/Micro%20Pack-%241.50%20%2F%20200%20credits-brightgreen.svg)](#pricing)

Give **Claude Desktop, Claude Code, Cursor, Windsurf, and Antigravity** instant access to clean LLM-ready webpage Markdown, 55+ tech-stack detection, real DNS/Email infrastructure (MX, SPF, DMARC, SaaS TXT verifications), SEO & Security audits, and public lead + sitemap extraction — **starting at $1.50 one-time** (no $99/mo subscriptions).

| Capability | BuiltWith / Wappalyzer | Firecrawl | **SiteIntel MCP** |
| :--- | :---: | :---: | :---: |
| **Starting Price** | $250–$295 / month | $16 / month | **$1.50 one-time (never expires)** |
| Clean Webpage → LLM Markdown | ❌ | ✅ | ✅ (**1 credit = $0.0075**) |
| 55+ Tech Stack + DNS/Email X-Ray | ✅ | ❌ | ✅ (**2 credits = $0.015**) |
| SEO + Security Headers Grade | ❌ | ❌ | ✅ (Included in X-Ray) |
| Public Leads + Sitemap + Pricing URLs | Partial | Partial | ✅ (**2 credits = $0.015**) |
| 2–5 Competitor Comparison Matrix | ❌ | ❌ | ✅ (**3 credits = $0.0225**) |
| Free Trial (No Credit Card) | Limited | 500 | **20 Free Credits** |

---

## ⚡ Quick Start (30 Seconds)

### Step 1: Claim your free API key (20 Free Credits)
Get an instant key on the web at **[https://siteintel-cloud-api.viralradar-cloud-api.workers.dev](https://siteintel-cloud-api.viralradar-cloud-api.workers.dev)** or in 1 terminal command:

```bash
npx -y github:viralradar-ai/siteintel-mcp auth you@domain.com
```

This grants **20 free credits** immediately and saves your `si_live_...` key to `~/.siteintel/config.json`.

### Step 2: Connect to Claude Desktop / Cursor / Windsurf / Antigravity

Add to your MCP config (`claude_desktop_config.json`, `.cursor/mcp.json`, or `mcp_config.json`):

```json
{
  "mcpServers": {
    "siteintel": {
      "command": "npx",
      "args": ["-y", "github:viralradar-ai/siteintel-mcp"],
      "env": {
        "SITEINTEL_API_KEY": "si_live_YOUR_KEY_HERE"
      }
    }
  }
}
```

### Step 3: Try these prompts in your AI Agent

- *"X-Ray `stripe.com` and tell me their tech stack, email/DNS providers, and SEO/security gaps."*
- *"Read `https://hono.dev` as clean Markdown and summarize its routing API."*
- *"Extract public contacts, social links, pricing URL, and sitemap URLs from `linear.app`."*
- *"Compare `vercel.com`, `netlify.com`, and `cloudflare.com` side-by-side on SEO, security, speed, and tech stack."*

---

## 🧰 MCP Tools Included

| Tool Name | Credits | Cost (@ $1.50 pack) | What it returns |
| :--- | :---: | :---: | :--- |
| `read_page_markdown` | **1** | **$0.0075** | Clean LLM-ready Markdown, headings outline, word count, OpenGraph, JSON-LD |
| `xray_site_intel` | **2** | **$0.015** | 55+ Tech Stack, DNS-over-HTTPS MX/SPF/DMARC/SaaS verifications, SEO (0–100) & Security (0–100) |
| `extract_leads_and_sitemap` | **2** | **$0.015** | Public emails, social links, Pricing/Docs/Careers URLs, `robots.txt`, `sitemap.xml` |
| `compare_competitors` | **3** | **$0.0225** | Parallel comparison matrix for 2–5 competitor domains |
| `check_credit_balance` | **0** | **Free** | Balance, usage ledger, and instant top-up links |

---

## 💻 Standalone CLI Usage

```bash
npx -y github:viralradar-ai/siteintel-mcp read https://hono.dev
npx -y github:viralradar-ai/siteintel-mcp xray https://github.com
npx -y github:viralradar-ai/siteintel-mcp leads https://linear.app
npx -y github:viralradar-ai/siteintel-mcp compare https://vercel.com https://netlify.com
npx -y github:viralradar-ai/siteintel-mcp credits
```

---

## 🔍 Glama MCP Directory & Online Inspector

Inspect all 5 MCP tool schemas and test **SiteIntel MCP** directly in your browser on **[Glama (`glama.ai/mcp/servers/viralradar-ai/siteintel-mcp`)](https://glama.ai/mcp/servers/viralradar-ai/siteintel-mcp)**:

<a href="https://glama.ai/mcp/servers/viralradar-ai/siteintel-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/viralradar-ai/siteintel-mcp/badges/card.svg" alt="SiteIntel MCP server" />
</a>

---

## 💳 Pricing (Pay-As-You-Go — Credits Never Expire)

- **Free Tier:** **20 credits** — `$0` (No credit card required)
- **Micro Pack:** **200 credits** — **`$1.50` one-time** (`$0.0075/credit` • Instant top-up via Polar.sh)
- **Pro Pack:** **1,000 credits** — **`$4.90` one-time** (`$0.0049/credit` • Save 35%)

---

## 🧰 More MCP Tools by ViralRadar AI

- **[ViralRadar MCP](https://github.com/viralradar-ai/viralradar-mcp)** — Spy viral YouTube Shorts/TikTok/Reels outliers, extract clean transcripts, and mine 3-second hook templates for AI agents.

---

## 📄 License

MIT License — Open-source MCP client, CLI, and Agent Skill (`skill/SKILL.md`).
