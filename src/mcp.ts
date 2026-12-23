import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { SiteIntelClient } from './client.js';

function formatApiResponse(res: Record<string, any>): {
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
} {
  if (!res.ok) {
    const lines = [
      `❌ SiteIntel Error (${res.error ?? 'ERROR'}): ${res.message ?? 'Request failed.'}`
    ];
    if (res.topUpLinks) {
      lines.push(
        '',
        '💳 Top up credits instantly (auto-linked to your API key, never expires):',
        `- Micro Pack (200 credits / $1.50): ${res.topUpLinks.micro200CreditsUrl}`,
        `- Pro Pack (1,000 credits / $4.90): ${res.topUpLinks.pro1000CreditsUrl}`
      );
    }
    return {
      isError: true,
      content: [{ type: 'text', text: lines.join('\n') }]
    };
  }

  const footer =
    typeof res.creditsRemaining === 'number'
      ? `\n\n---\n[SiteIntel Credits Charged: ${res.creditsCharged ?? 0} | Remaining: ${res.creditsRemaining} | 24h Cache: ${res.cached ? 'HIT' : 'MISS'}]`
      : '';

  return {
    content: [
      {
        type: 'text',
        text: `${JSON.stringify(res.data ?? res, null, 2)}${footer}`
      }
    ]
  };
}

export async function startMcpStdioServer(): Promise<void> {
  const client = new SiteIntelClient();

  const server = new McpServer({
    name: 'siteintel-mcp',
    version: '0.1.0'
  });

  server.tool(
    'read_page_markdown',
    'Convert any public webpage into clean LLM-ready Markdown (stripping scripts, ads, nav/footer chrome) with headings outline, word count, OpenGraph, and JSON-LD schema types. Costs 1 credit ($0.0075).',
    {
      url: z.string().describe('Target webpage URL or domain, e.g. "https://hono.dev" or "stripe.com/pricing"'),
      maxChars: z
        .number()
        .int()
        .min(1000)
        .max(50000)
        .optional()
        .describe('Maximum Markdown characters to return (default 14000)')
    },
    async (args) => {
      const res = await client.readPage(args);
      return formatApiResponse(res);
    }
  );

  server.tool(
    'xray_site_intel',
    'Run a complete BuiltWith + Wappalyzer + SEO + Security + DNS X-Ray on any website: detects 55+ technologies (frameworks, hosting, analytics, payments, CMS), real DNS-over-HTTPS email/SPF/DMARC/SaaS verifications, SEO score (0-100), and Security headers grade. Costs 2 credits ($0.015).',
    {
      url: z.string().describe('Website URL or domain to X-Ray, e.g. "https://linear.app" or "vercel.com"')
    },
    async (args) => {
      const res = await client.xraySite(args);
      return formatApiResponse(res);
    }
  );

  server.tool(
    'extract_leads_and_sitemap',
    'Extract public contact emails, email/DNS mailers, social profiles (GitHub, X, LinkedIn, Discord, YouTube), key business URLs (pricing, docs, careers, blog), robots.txt rules, and sitemap.xml URLs. Costs 2 credits ($0.015).',
    {
      url: z.string().describe('Target company website URL or domain'),
      maxSitemapUrls: z
        .number()
        .int()
        .min(5)
        .max(150)
        .optional()
        .describe('Maximum sitemap URLs to extract (default 50)')
    },
    async (args) => {
      const res = await client.extractLeads(args);
      return formatApiResponse(res);
    }
  );

  server.tool(
    'compare_competitors',
    'Compare 2 to 5 competitor websites side-by-side: ranks SEO score, Security score, and response speed; highlights shared vs unique tech stack, H1 positioning, email provider, and pricing URLs. Costs 3 credits ($0.0225).',
    {
      urls: z
        .array(z.string())
        .min(2)
        .max(5)
        .describe('Array of 2 to 5 competitor URLs/domains to compare')
    },
    async (args) => {
      const res = await client.compareCompetitors(args);
      return formatApiResponse(res);
    }
  );

  server.tool(
    'check_credit_balance',
    'Check your remaining SiteIntel API credits, recent usage ledger, and personalized $1.50 Micro Pack / $4.90 Pro Pack top-up links. Costs 0 credits.',
    {},
    async () => {
      const res = await client.getCredits();
      return formatApiResponse(res);
    }
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
}
