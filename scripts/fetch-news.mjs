#!/usr/bin/env node
/**
 * Fetches latest public Google News RSS headlines for "Adilabad airport" OR "Adilabad",
 * filters out spam/unverified keywords, merges with pinned items in data/news-ticker.json,
 * and writes updated JSON only when content changes.
 */
import fs from 'node:fs';
import path from 'node:path';

const TICKER_PATH = path.resolve('data/news-ticker.json');
const RSS_URL =
  'https://news.google.com/rss/search?q=' +
  encodeURIComponent('"Adilabad airport" OR "Adilabad"') +
  '&hl=en-IN&gl=IN&ceid=IN:en';

const MAX_RSS_ITEMS = 6;
const BLOCKED_TERMS = [
  'casino',
  'betting',
  'rummy',
  'loan app',
  'instant loan',
  'crypto',
  'porn',
  'escort',
  'satta',
  'matka',
  'free iphone',
  'guaranteed job',
  'work from home earn',
];

function decodeXml(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .trim();
}

function parseRssItems(xml) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
    const rawLink = block.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? '';
    const rawPubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? '';
    const rawSource = block.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1] ?? '';

    const title = decodeXml(rawTitle).replace(/\s+-\s+[^-]+$/, '').trim();
    const link = decodeXml(rawLink);
    const source = decodeXml(rawSource);
    const lower = `${title} ${source}`.toLowerCase();

    if (!title || !link || !/^https?:\/\//i.test(link)) continue;
    if (!lower.includes('adilabad')) continue;
    if (BLOCKED_TERMS.some((term) => lower.includes(term))) continue;

    const dateObj = rawPubDate ? new Date(rawPubDate) : new Date();
    const isoDate = Number.isNaN(dateObj.getTime())
      ? new Date().toISOString().split('T')[0]
      : dateObj.toISOString().split('T')[0];

    const isAirport = /airport|iaf|runway|airfield|kachkanti|bangariguda/i.test(title);

    items.push({
      id: `rss-${Buffer.from(title).toString('base64url').slice(0, 10)}`,
      tag: isAirport ? 'AIRPORT NEWS' : 'NEWS',
      text: source ? `${title} (${source})` : title,
      url: isAirport ? '/adilabad-airport-updates/' : link,
      external: !isAirport,
      pinned: false,
      date: isoDate,
    });

    if (items.length >= MAX_RSS_ITEMS) break;
  }

  return items;
}

async function main() {
  const existingRaw = fs.existsSync(TICKER_PATH) ? fs.readFileSync(TICKER_PATH, 'utf8') : '[]';
  const existing = JSON.parse(existingRaw);
  const pinned = existing.filter((entry) => entry.pinned === true);

  let freshNews = [];
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const response = await fetch(RSS_URL, {
      signal: controller.signal,
      headers: { 'User-Agent': 'AdilabadHubNewsBot/1.0 (+https://adilabadhub.in)' },
    });
    clearTimeout(timer);

    if (!response.ok) {
      console.warn(`RSS fetch returned HTTP ${response.status}; keeping existing pinned items.`);
      return;
    }

    const xml = await response.text();
    freshNews = parseRssItems(xml);
    console.log(`Fetched ${freshNews.length} filtered Adilabad RSS headlines.`);
  } catch (err) {
    console.warn(`RSS fetch skipped (${err.message}); keeping existing ticker JSON untouched.`);
    return;
  }

  if (freshNews.length === 0) {
    console.log('No new headlines matched filter criteria; keeping existing file.');
    return;
  }

  // Deduplicate headlines against pinned item text
  const seenTexts = new Set(pinned.map((p) => p.text.toLowerCase()));
  const uniqueNews = freshNews.filter((item) => {
    const key = item.text.toLowerCase();
    if (seenTexts.has(key)) return false;
    seenTexts.add(key);
    return true;
  });

  const merged = [...pinned, ...uniqueNews];
  const nextRaw = `${JSON.stringify(merged, null, 2)}\n`;

  if (nextRaw === existingRaw) {
    console.log('data/news-ticker.json already up to date.');
    return;
  }

  fs.writeFileSync(TICKER_PATH, nextRaw, 'utf8');
  console.log(`Updated data/news-ticker.json (${pinned.length} pinned + ${uniqueNews.length} RSS).`);
}

main();
