#!/usr/bin/env node
import { saveConfig, SiteIntelClient } from './client.js';
import { startMcpStdioServer } from './mcp.js';

function printHelp() {
  console.log(`
SiteIntel MCP & CLI (v0.1.0) — $1.50 Web Reader, Tech-Stack X-Ray & Lead Intel for AI Agents

Usage:
  npx siteintel-mcp                         Start MCP stdio server (Claude Desktop / Cursor / Antigravity)
  npx siteintel-mcp auth <email>            Claim 20 FREE credits and save API key locally
  npx siteintel-mcp credits                 Check remaining balance & $1.50 top-up links
  npx siteintel-mcp read <url>              Convert webpage to clean LLM-ready Markdown (1 credit)
  npx siteintel-mcp xray <url>              Full Tech-Stack, SEO, Security & DNS X-Ray (2 credits)
  npx siteintel-mcp leads <url>             Extract emails, socials, business pages & sitemap (2 credits)
  npx siteintel-mcp compare <u1> <u2> ...   Compare 2-5 competitor websites side-by-side (3 credits)

Environment Variables:
  SITEINTEL_API_KEY   Your si_live_... API key
  SITEINTEL_API_URL   Optional custom Cloud API base URL
`);
}

async function runCli() {
  const args = process.argv.slice(2);
  const cmd = args[0];

  if (!cmd || cmd === 'mcp' || cmd === 'serve') {
    await startMcpStdioServer();
    return;
  }

  if (cmd === '--help' || cmd === '-h' || cmd === 'help') {
    printHelp();
    return;
  }

  const client = new SiteIntelClient();

  if (cmd === 'auth') {
    const email = args[1];
    if (!email) {
      console.error('❌ Usage: siteintel-mcp auth <your@email.com>');
      process.exit(1);
    }
    const res = await client.signup(email);
    if (!res.ok) {
      console.error('❌ Signup failed:', res.message ?? res.error);
      process.exit(1);
    }
    const savedPath = saveConfig({
      apiKey: res.apiKey,
      apiUrl: client.baseUrl,
      email
    });
    console.log(`✅ API Key created & saved to ${savedPath}`);
    console.log(`   Key:     ${res.apiKey}`);
    console.log(`   Credits: ${res.account?.credits ?? 20} free credits ready!`);
    console.log(`   Top-up ($1.50 / 200 credits): ${res.topUpLinks?.micro200CreditsUrl}`);
    return;
  }

  if (cmd === 'credits') {
    const res = await client.getCredits();
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exit(1);
    return;
  }

  if (cmd === 'read') {
    const url = args[1];
    if (!url) {
      console.error('❌ Usage: siteintel-mcp read <url>');
      process.exit(1);
    }
    const res = await client.readPage({ url });
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exit(1);
    return;
  }

  if (cmd === 'xray') {
    const url = args[1];
    if (!url) {
      console.error('❌ Usage: siteintel-mcp xray <url>');
      process.exit(1);
    }
    const res = await client.xraySite({ url });
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exit(1);
    return;
  }

  if (cmd === 'leads') {
    const url = args[1];
    if (!url) {
      console.error('❌ Usage: siteintel-mcp leads <url>');
      process.exit(1);
    }
    const res = await client.extractLeads({ url });
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exit(1);
    return;
  }

  if (cmd === 'compare') {
    const urls = args.slice(1);
    if (urls.length < 2) {
      console.error('❌ Usage: siteintel-mcp compare <url1> <url2> [url3...]');
      process.exit(1);
    }
    const res = await client.compareCompetitors({ urls });
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exit(1);
    return;
  }

  console.error(`❌ Unknown command: ${cmd}`);
  printHelp();
  process.exit(1);
}

runCli().catch((err) => {
  console.error('❌ SiteIntel error:', err?.message ?? err);
  process.exit(1);
});
