// Renders public/og-image.png (1200x630) with Playwright in the site's Timeless fonts and palette.
// Run: npm run og-image
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const font = (f) => 'data:font/woff2;base64,' + readFileSync(path.join(root, 'src/assets/fonts', f)).toString('base64');
const wordmark = readFileSync(path.join(root, 'src/assets/wordmark.svg'), 'utf8').replace(/ width="\d+" height="176"/, ' height="64"');
const html = `<!doctype html><html><head><style>
@font-face{font-family:Serif;src:url(${font('timeless-serif.woff2')}) format('woff2');font-weight:200 700}
@font-face{font-family:Serif;src:url(${font('timeless-serif-italic.woff2')}) format('woff2');font-weight:300 700;font-style:italic}
@font-face{font-family:Sans;src:url(${font('timeless-sans.woff2')}) format('woff2');font-weight:300 800}
html,body{margin:0;width:1200px;height:630px;background:#e7e5df;color:#1c1917}
.wrap{height:100%;padding:72px 80px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between}
.logo{color:#1c1917;--t-mark:#973c00}
.eyebrow{font:500 18px/1 Sans;letter-spacing:.14em;text-transform:uppercase;color:#973c00;font-variation-settings:"STYL" 100}
h1{margin:20px 0 0;font:400 84px/1.02 Serif;letter-spacing:-.025em}
h1 em{color:#973c00}
.foot{display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #d0cecb;padding-top:28px;font:400 22px/1.4 Sans;color:#57534e;font-variation-settings:"STYL" 100}
</style></head><body><div class="wrap">
<div class="logo">${wordmark}</div>
<div><div class="eyebrow">Elite AI Native Services Partner</div>
<h1>Architecting AI Systems<br><em>at Enterprise Scale</em></h1></div>
<div class="foot"><span>Enterprise AI &amp; LLMOps · Agentic Workflows · Model Fine-Tuning</span><span>cverse.ai</span></div>
</div></body></html>`;

const cached = path.join(homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch(existsSync(cached) ? { executablePath: cached } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, 'public/og-image.png'), type: 'png' });
await browser.close();
console.log('wrote public/og-image.png');
