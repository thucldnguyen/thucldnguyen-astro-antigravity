import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const origin = 'https://thucldnguyen.com';
const args = process.argv.slice(2);
assert(args.length === 0 || (args.length === 2 && args[0] === '--live'),
    'Usage: node scripts/check-published-urls.mjs [--live https://preview-or-production-host]');
const liveOrigin = args[1] && new URL(args[1]).origin;
const outputDir = resolve('dist');

async function read(path) {
    if (liveOrigin) {
        const response = await fetch(new URL(path, liveOrigin), {
            redirect: 'manual',
            signal: AbortSignal.timeout(30_000),
        });
        assert.equal(response.status, 200, path + ': HTTP ' + response.status);
        return response.text();
    }
    const file = decodeURIComponent(path).slice(1) + (path.endsWith('/') ? 'index.html' : '');
    return readFile(resolve(outputDir, file), 'utf8');
}

function xmlValues(xml, name) {
    return [...xml.matchAll(new RegExp('<' + name + '>([^<]+)</' + name + '>', 'g'))]
        .map((match) => match[1].trim().replace(/&amp;/g, '&'));
}

function urlAtProduction(value) {
    const url = new URL(value);
    assert.equal(url.origin, origin, 'Unexpected origin: ' + value);
    assert.equal(url.href, origin + url.pathname, 'Noncanonical URL: ' + value);
    return url.pathname;
}

function canonicalLinks(html) {
    return [...html.matchAll(/<link\b[^>]*>/gi)]
        .filter(([tag]) => /\brel=["']canonical["']/i.test(tag))
        .map(([tag]) => tag.match(/\bhref=["']([^"']+)["']/i)?.[1]);
}

const sitemapFiles = xmlValues(await read('/sitemap-index.xml'), 'loc');
assert(sitemapFiles.length > 0, 'No sitemap files');
const siteUrls = (await Promise.all(sitemapFiles.map(async (file) =>
    xmlValues(await read(urlAtProduction(file)), 'loc')))).flat();
const sitemap = new Set(siteUrls);
assert.equal(sitemap.size, siteUrls.length, 'Duplicate sitemap URLs');
assert(sitemap.size > 0, 'Empty sitemap');

const feed = await read('/rss.xml');
const feedLinks = [...feed.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)]
    .map((match) => {
        const links = xmlValues(match[1], 'link');
        assert.equal(links.length, 1, 'RSS item without exactly one article URL');
        return links[0];
    });
assert(feedLinks.length > 0, 'Empty RSS');
assert.equal(new Set(feedLinks).size, feedLinks.length, 'Duplicate RSS URLs');
const articles = siteUrls.filter((url) => /^\/blog\/.+\/$/.test(urlAtProduction(url)));
assert.deepEqual([...feedLinks].sort(), articles.sort(), 'RSS and sitemap article URLs disagree');

for (let i = 0; i < siteUrls.length; i += 8) {
    await Promise.all(siteUrls.slice(i, i + 8).map(async (url) => {
        const path = urlAtProduction(url);
        assert(path.endsWith('/') && !path.includes('//') && !path.startsWith('/blog/blog/'), 'Noncanonical page path: ' + path);
        const html = await read(path);
        assert.deepEqual(canonicalLinks(html), [url], 'Sitemap and page canonical disagree for ' + path);
    }));
}

console.log('Verified ' + sitemap.size + ' sitemap page canonicals and ' + feedLinks.length + ' RSS article URLs' + (liveOrigin ? ' on ' + liveOrigin : ' in dist') + '.');
