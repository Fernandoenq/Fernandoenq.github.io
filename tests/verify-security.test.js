const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

const HTML_FILES = [
  "index.html",
  "studio/index.html",
  "engineering/index.html",
  "demos/arena-3d/index.html",
  "demos/spatial-cpq/index.html",
  "demos/b2b-ai-erp/index.html",
];

async function main() {
  // 1. Discovery, health (/health, /ready), and RFC 9116 security files exist
  const requiredEndpoints = ["/health/index.json", "/ready/index.json"];
  for (const ep of requiredEndpoints) {
    const full = path.join(ROOT, ep.slice(1));
    assert.ok(fs.existsSync(full), `Missing health endpoint file: ${ep}`);
  }

  for (const rel of [
    "llms.txt",
    "robots.txt",
    "sitemap.xml",
    ".well-known/security.txt",
    ".fernando-arch.json",
  ]) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing required file: ${rel}`);
    assert.ok(fs.statSync(full).size > 40, `File unexpectedly empty: ${rel}`);
  }

  const healthPayload = JSON.parse(fs.readFileSync(path.join(ROOT, "health/index.json"), "utf8"));
  const readyPayload = JSON.parse(fs.readFileSync(path.join(ROOT, "ready/index.json"), "utf8"));
  assert.equal(healthPayload.status, "ok", "/health/index.json must report ok");
  assert.equal(readyPayload.status, "ready", "/ready/index.json must report ready");

  // 2. Every HTML entrypoint enforces CSP, strict referrer policy, noopener, and SHA-384 SRI on external scripts
  const externalScripts = new Map();
  for (const rel of HTML_FILES) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.match(html, /http-equiv=["']Content-Security-Policy["']/i, `${rel}: missing CSP meta tag`);
    assert.match(html, /name=["']referrer["']\s+content=["']strict-origin-when-cross-origin["']/i, `${rel}: missing referrer meta`);

    const scriptTags = html.match(/<script\b[^>]*\bsrc=["']https?:\/\/[^"']+["'][^>]*>/gi) || [];
    for (const tag of scriptTags) {
      const srcMatch = tag.match(/\bsrc=["'](https?:\/\/[^"']+)["']/i);
      const sriMatch = tag.match(/\bintegrity=["'](sha384-[A-Za-z0-9+/=]+)["']/i);
      assert.ok(srcMatch && sriMatch, `${rel}: external script missing sha384 SRI -> ${tag}`);
      assert.match(tag, /\bcrossorigin=["']anonymous["']/i, `${rel}: external script missing crossorigin="anonymous" -> ${tag}`);
      externalScripts.set(srcMatch[1], sriMatch[1]);
    }

    const blankLinks = html.match(/<a\b[^>]*\btarget=["']_blank["'][^>]*>/gi) || [];
    for (const a of blankLinks) {
      assert.match(a, /\brel=["'][^"']*noopener/i, `${rel}: target="_blank" missing rel="noopener" -> ${a}`);
    }
  }

  // 3. Cryptographically verify every external CDN script's live bytes match its pinned SHA-384 SRI digest
  if (process.env.VERIFY_LIVE_SRI === "1") {
    for (const [url, expectedSri] of externalScripts.entries()) {
      const res = await fetch(url);
      assert.equal(res.status, 200, `CDN fetch failed for ${url}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const actualSri = "sha384-" + crypto.createHash("sha384").update(buf).digest("base64");
      assert.equal(actualSri, expectedSri, `SRI mismatch for ${url}`);
    }
  }

  // 4. No raw document.querySelector(window.location.hash) DOMException sink
  const engApp = fs.readFileSync(path.join(ROOT, "assets/app.js"), "utf8");
  assert.ok(!engApp.includes("querySelector(window.location.hash)"), "Unsafe raw hash querySelector found in assets/app.js");

  console.log(`OK: Verified ${HTML_FILES.length} HTML entrypoints, ${externalScripts.size} unique CDN SRI hashes, CSP, /health, /ready, and llms.txt.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
