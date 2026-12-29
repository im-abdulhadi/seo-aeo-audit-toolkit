#!/usr/bin/env node
/**
 * Zero-dependency Technical SEO Audit CLI.
 * Usage: node scripts/seo-audit.mjs https://example.com
 */

const rawUrl = process.argv[2];
if (!rawUrl) {
  console.error("Usage: node scripts/seo-audit.mjs https://example.com");
  process.exit(1);
}

let target;
try {
  target = new URL(rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`);
} catch {
  console.error(`Invalid URL: ${rawUrl}`);
  process.exit(1);
}

const results = [];
const record = (status, check, detail) => results.push({ status, check, detail });

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"));
  return m ? m[1].trim() : null;
};

async function safeFetch(url) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: { "User-Agent": "seo-aeo-audit-toolkit/1.0" },
  });
  return { res, text: await res.text() };
}

async function main() {
  console.log(`\nSEO Audit Scorecard -> ${target.href}\n`);

  const { res, text } = await safeFetch(target.href);
  record(res.ok ? "PASS" : "FAIL", "HTTP Status", `${res.status} ${res.statusText}`);

  const titleMatch = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "";
  if (!title) record("FAIL", "Title Tag", "Missing <title>");
  else if (title.length >= 30 && title.length <= 65) record("PASS", "Title Tag", `${title.length} chars — "${title}"`);
  else record("WARN", "Title Tag", `${title.length} chars (ideal 30-65) — "${title}"`);

  const metaTags = text.match(/<meta\b[^>]*>/gi) || [];
  const metaByName = (key) => {
    for (const tag of metaTags) {
      const n = attr(tag, "name") || attr(tag, "property");
      if (n && n.toLowerCase() === key.toLowerCase()) return attr(tag, "content") || "";
    }
    return null;
  };

  const desc = metaByName("description");
  if (!desc) record("FAIL", "Meta Description", "Missing meta description");
  else if (desc.length >= 70 && desc.length <= 160) record("PASS", "Meta Description", `${desc.length} chars`);
  else record("WARN", "Meta Description", `${desc.length} chars (ideal 70-160)`);

  const viewport = metaByName("viewport");
  record(viewport ? "PASS" : "FAIL", "Mobile Viewport", viewport || "Missing viewport meta tag");

  const linkTags = text.match(/<link\b[^>]*>/gi) || [];
  const canonical = linkTags.find((t) => (attr(t, "rel") || "").toLowerCase().split(/\s+/).includes("canonical"));
  record(canonical ? "PASS" : "WARN", "Canonical Tag", canonical ? attr(canonical, "href") || "present" : "Missing rel=canonical");

  const h1Count = (text.match(/<h1\b[^>]*>/gi) || []).length;
  if (h1Count === 1) record("PASS", "H1 Heading", "Exactly 1 <h1> found");
  else if (h1Count === 0) record("FAIL", "H1 Heading", "No <h1> found");
  else record("WARN", "H1 Heading", `${h1Count} <h1> tags found (prefer 1)`);

  const imgs = text.match(/<img\b[^>]*>/gi) || [];
  const missingAlt = imgs.filter((t) => attr(t, "alt") === null).length;
  if (imgs.length === 0) record("PASS", "Image Alt Text", "No <img> tags found");
  else if (missingAlt === 0) record("PASS", "Image Alt Text", `All ${imgs.length} images have alt attributes`);
  else record("WARN", "Image Alt Text", `${missingAlt} of ${imgs.length} images missing alt attribute`);

  const ogTitle = metaByName("og:title");
  const ogDesc = metaByName("og:description");
  const ogImg = metaByName("og:image");
  const ogCount = [ogTitle, ogDesc, ogImg].filter(Boolean).length;
  record(ogCount === 3 ? "PASS" : ogCount > 0 ? "WARN" : "FAIL", "Open Graph Tags", `${ogCount}/3 present (og:title, og:description, og:image)`);

  const ldBlocks = text.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>/gi) || [];
  record(ldBlocks.length > 0 ? "PASS" : "WARN", "JSON-LD Schema", ldBlocks.length > 0 ? `${ldBlocks.length} structured data block(s) found` : "No JSON-LD schema detected");

  try {
    const robots = await safeFetch(new URL("/robots.txt", target.origin).href);
    record(robots.res.ok ? "PASS" : "WARN", "robots.txt", robots.res.ok ? `Accessible (${robots.res.status})` : `HTTP ${robots.res.status}`);
  } catch (e) {
    record("WARN", "robots.txt", e.message);
  }

  try {
    const sm = await safeFetch(new URL("/sitemap.xml", target.origin).href);
    record(sm.res.ok ? "PASS" : "WARN", "sitemap.xml", sm.res.ok ? `Accessible (${sm.res.status})` : `HTTP ${sm.res.status}`);
  } catch (e) {
    record("WARN", "sitemap.xml", e.message);
  }

  for (const r of results) {
    const pad = r.status.padEnd(4);
    console.log(`[${pad}] ${r.check.padEnd(20)} ${r.detail}`);
  }

  const passed = results.filter((r) => r.status === "PASS").length;
  const warned = results.filter((r) => r.status === "WARN").length;
  const failed = results.filter((r) => r.status === "FAIL").length;
  console.log(`\nSummary: ${passed} PASS · ${warned} WARN · ${failed} FAIL\n`);
}

main().catch((err) => {
  console.error("Audit failed:", err.message);
  process.exit(1);
});
