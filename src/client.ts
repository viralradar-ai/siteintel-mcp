import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export const DEFAULT_API_BASE_URL = 'https://siteintel-cloud-api.viralradar-cloud-api.workers.dev';

interface SavedConfig {
  apiKey?: string;
  apiUrl?: string;
  email?: string;
}

function getConfigPath(): string {
  return join(homedir(), '.siteintel', 'config.json');
}

export function loadSavedConfig(): SavedConfig {
  const path = getConfigPath();
  if (!existsSync(path)) return {};
  try {
    return JSON.parse(readFileSync(path, 'utf8')) as SavedConfig;
  } catch {
    return {};
  }
}

export function saveConfig(next: SavedConfig): string {
  const dir = join(homedir(), '.siteintel');
  mkdirSync(dir, { recursive: true });
  const merged = { ...loadSavedConfig(), ...next };
  const path = getConfigPath();
  writeFileSync(path, JSON.stringify(merged, null, 2) + '\n', 'utf8');
  return path;
}

export class SiteIntelClient {
  public readonly baseUrl: string;
  public readonly apiKey: string;

  constructor(options?: { baseUrl?: string; apiKey?: string }) {
    const saved = loadSavedConfig();
    this.baseUrl = (
      options?.baseUrl ||
      process.env.SITEINTEL_API_URL ||
      saved.apiUrl ||
      DEFAULT_API_BASE_URL
    ).replace(/\/+$/, '');
    this.apiKey = (
      options?.apiKey ||
      process.env.SITEINTEL_API_KEY ||
      saved.apiKey ||
      ''
    ).trim();
  }

  private async request(path: string, init: RequestInit = {}): Promise<Record<string, any>> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(init.headers as Record<string, string> | undefined)
    };
    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    const res = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      headers
    });

    const text = await res.text();
    try {
      return JSON.parse(text) as Record<string, any>;
    } catch {
      return { ok: false, error: 'INVALID_RESPONSE', status: res.status, message: text.slice(0, 300) };
    }
  }

  async signup(email: string): Promise<Record<string, any>> {
    return this.request('/v1/keys/signup', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  }

  async getCredits(): Promise<Record<string, any>> {
    return this.request('/v1/credits', { method: 'GET' });
  }

  async readPage(args: { url: string; maxChars?: number }): Promise<Record<string, any>> {
    return this.request('/v1/read', {
      method: 'POST',
      body: JSON.stringify(args)
    });
  }

  async xraySite(args: { url: string }): Promise<Record<string, any>> {
    return this.request('/v1/xray', {
      method: 'POST',
      body: JSON.stringify(args)
    });
  }

  async extractLeads(args: { url: string; maxSitemapUrls?: number }): Promise<Record<string, any>> {
    return this.request('/v1/leads', {
      method: 'POST',
      body: JSON.stringify(args)
    });
  }

  async compareCompetitors(args: { urls: string[] }): Promise<Record<string, any>> {
    return this.request('/v1/compare', {
      method: 'POST',
      body: JSON.stringify(args)
    });
  }
}
