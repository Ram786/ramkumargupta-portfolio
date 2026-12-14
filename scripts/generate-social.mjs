import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(import.meta.dirname, '..');
const FONTS_DIR = path.join(ROOT, 'app', 'fonts');
const OUT_DIR = path.join(ROOT, 'public', 'social');

function fontDataUri(fileName) {
  const buf = fs.readFileSync(path.join(FONTS_DIR, fileName));
  return `data:font/woff2;base64,${buf.toString('base64')}`;
}

const FONT_CSS = `
@font-face {
  font-family: 'Fraunces';
  src: url('${fontDataUri('fraunces-latin-400-normal.woff2')}') format('woff2');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Fraunces';
  src: url('${fontDataUri('fraunces-latin-400-italic.woff2')}') format('woff2');
  font-weight: 400;
  font-style: italic;
}
@font-face {
  font-family: 'Inter';
  src: url('${fontDataUri('inter-latin-400-normal.woff2')}') format('woff2');
  font-weight: 400;
  font-style: normal;
}
@font-face {
  font-family: 'Inter';
  src: url('${fontDataUri('inter-latin-700-normal.woff2')}') format('woff2');
  font-weight: 700;
  font-style: normal;
}
@font-face {
  font-family: 'DM Mono';
  src: url('${fontDataUri('dm-mono-latin-400-normal.woff2')}') format('woff2');
  font-weight: 400;
  font-style: normal;
}
`;

const CARTON_SVG = `
<svg width="210" height="222" viewBox="-62 -91 124 131" fill="none">
  <g stroke="#173b3b" stroke-width="1.8" stroke-linejoin="round">
    <path fill="#c5e1d5" d="M-54-51 0-21 0 30 -54 0Z" />
    <path fill="#72a89d" d="M0-21 54-51 54 0 0 30Z" />
    <path fill="#fffdf5" d="M-54-51 0-81 54-51 0-21Z" />
    <path fill="#f1b98f" stroke="none" d="M-33-64 L-20-71 35-41 23-34 Z M23-34 L35-41 35-20 23-13 Z" />
    <path d="M-44-12l18 10m-18 -4 12 7" stroke-width="2.1" />
    <path d="M-53-50L0-21 53-50" fill="none" />
  </g>
</svg>
`;

const RESOLVE_SVG = `
<svg width="260" height="250" viewBox="0 0 340 323" fill="none">
  <defs>
    <marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path fill="#00675b" d="M0 0 6 3 0 6z" />
    </marker>
  </defs>
  <g stroke="#00675b" stroke-width="1.8" marker-end="url(#tip)">
    <path d="M170 44v25" />
    <path d="M65 89H30V24H64" />
    <path d="M170 109v25" />
    <path d="M170 174v25" />
    <path d="M170 239v18H78v21" />
    <path d="M170 239v18H262v21" />
  </g>
  <g stroke="#00675b" fill="#e0ede7">
    <rect x="65" y="4" width="210" height="40" />
    <rect x="65" y="69" width="210" height="40" />
    <rect x="65" y="134" width="210" height="40" />
    <rect x="65" y="199" width="210" height="40" />
    <rect x="5" y="278" width="146" height="40" fill="#fff6ea" stroke="#a63b17" />
    <rect x="189" y="278" width="146" height="40" />
  </g>
  <text x="170" y="29" font-family="Inter" font-size="14" fill="#142f32" text-anchor="middle">Retrieve passages</text>
  <text transform="translate(19,59) rotate(-90)" font-family="DM Mono" font-size="12" fill="#00675b" text-anchor="middle">Retry</text>
  <text x="170" y="94" font-family="Inter" font-size="14" fill="#142f32" text-anchor="middle">Grade evidence</text>
  <text x="170" y="159" font-family="Inter" font-size="14" fill="#142f32" text-anchor="middle">Check MCP diagnostics</text>
  <text x="170" y="224" font-family="Inter" font-size="14" fill="#142f32" text-anchor="middle">Draft and verify</text>
  <text x="78" y="303" font-family="Inter" font-size="14" fill="#142f32" text-anchor="middle">Abstain</text>
  <text x="262" y="303" font-family="Inter" font-size="14" fill="#142f32" text-anchor="middle">Return or review</text>
</svg>
`;

const CARDS = [
  {
    file: 'home.png',
    eyebrow: 'RAMKG.DEV &nbsp; / &nbsp; ENGINEERING FIELD NOTES',
    headlineHtml: 'Full-stack &amp;<br><em>distributed systems</em>',
    secondLine: 'Ramkumar Gupta · Lead Engineer',
    visual: CARTON_SVG,
    headlineSize: 74,
  },
  {
    file: 'storefront.png',
    eyebrow: 'RAMKG.DEV &nbsp; / &nbsp; 7-ELEVEN',
    headlineHtml: 'What needs to load before<br>a shopper can <em>start?</em>',
    secondLine: 'Professional work · Ramkumar Gupta',
    visual: '',
    headlineSize: 64,
  },
  {
    file: 'historical-data.png',
    eyebrow: 'RAMKG.DEV &nbsp; / &nbsp; QUANTIPHI',
    headlineHtml: 'When is a data migration<br>actually <em>finished?</em>',
    secondLine: 'Professional work · Ramkumar Gupta',
    visual: '',
    headlineSize: 64,
  },
  {
    file: 'event-order.png',
    eyebrow: 'RAMKG.DEV &nbsp; / &nbsp; TYPESCRIPT + POSTGRESQL',
    headlineHtml: 'The late event<br><em>still counts.</em>',
    secondLine: 'Independent experiment · Ramkumar Gupta',
    visual: CARTON_SVG,
    headlineSize: 74,
  },
  {
    file: 'resolve-ai.png',
    eyebrow: 'RAMKG.DEV &nbsp; / &nbsp; RESOLVEAI',
    headlineHtml: 'When should an incident<br>assistant <em>stay silent?</em>',
    secondLine: 'Independent experiment · Ramkumar Gupta',
    visual: RESOLVE_SVG,
    headlineSize: 60,
  },
];

function renderCardHtml(card) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    ${FONT_CSS}
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 1200px;
      height: 630px;
      background: #f8f6ef;
      color: #142f32;
      font-family: 'Inter', Arial, sans-serif;
    }
    .frame {
      width: 1200px;
      height: 630px;
      padding: 80px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #f8f6ef;
    }
    .eyebrow {
      font-family: 'DM Mono', monospace;
      font-size: 20px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #00675b;
    }
    .middle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 48px;
      flex: 1;
    }
    h1 {
      margin: 0;
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 400;
      font-size: ${card.headlineSize}px;
      line-height: 1.08;
      letter-spacing: -0.045em;
      color: #142f32;
      max-width: ${card.visual ? '740px' : '980px'};
    }
    h1 em {
      font-style: italic;
      color: #00675b;
    }
    .visual {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .footer {
      border-top: 2px solid #142f32;
      padding-top: 22px;
      font-family: 'Inter', Arial, sans-serif;
      font-weight: 700;
      font-size: 24px;
      letter-spacing: -0.02em;
      color: #142f32;
    }
  </style>
</head>
<body>
  <div class="frame">
    <div class="eyebrow">${card.eyebrow}</div>
    <div class="middle">
      <h1>${card.headlineHtml}</h1>
      ${card.visual ? `<div class="visual">${card.visual}</div>` : ''}
    </div>
    <div class="footer">${card.secondLine}</div>
  </div>
</body>
</html>`;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    for (const card of CARDS) {
      await page.setContent(renderCardHtml(card), { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const outPath = path.join(OUT_DIR, card.file);
      await page.screenshot({ path: outPath, type: 'png' });
      const stat = fs.statSync(outPath);
      console.log(`Generated ${card.file} (${stat.size} bytes)`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
