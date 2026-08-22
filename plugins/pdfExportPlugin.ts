import type { Plugin } from 'vite';
import puppeteer, { type Browser } from 'puppeteer-core';
import { buildPresentationDocumentHtml } from './pdfDocumentHtml';

async function launchBrowser(): Promise<Browser> {
  const attempts: Array<{ channel?: string; executablePath?: string }> = [
    { channel: 'chrome' },
    { channel: 'chrome-headless-shell' },
  ];

  if (process.platform === 'win32') {
    attempts.push({
      executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    });
    attempts.push({
      executablePath: 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    });
    attempts.push({
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    });
  }

  let lastError: unknown;
  for (const opts of attempts) {
    try {
      return await puppeteer.launch({
        ...opts,
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--font-render-hinting=none',
          '--force-color-profile=srgb',
        ],
      } as Parameters<typeof puppeteer.launch>[0]);
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(
    `Chromium/Chrome پیدا نشد. Chrome یا Edge را نصب کنید. (${String(lastError)})`
  );
}

async function buildTypedPdf(): Promise<Uint8Array> {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1240, height: 1754, deviceScaleFactor: 1 });
    await page.emulateMediaType('print');

    const html = buildPresentationDocumentHtml();
    await page.setContent(html, { waitUntil: 'load', timeout: 120_000 });
    // Wait for Google Fonts
    await page.evaluate(async () => {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
    });
    await new Promise((r) => setTimeout(r, 900));

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: '10mm',
        right: '10mm',
        bottom: '10mm',
        left: '10mm',
      },
    });

    return pdf;
  } finally {
    await browser.close();
  }
}

export function pdfExportPlugin(): Plugin {
  return {
    name: 'arvica-chromium-pdf-export',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/export-pdf')) {
          next();
          return;
        }

        if (req.method !== 'GET' && req.method !== 'POST') {
          res.statusCode = 405;
          res.end('Method Not Allowed');
          return;
        }

        try {
          const bytes = await buildTypedPdf();

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader(
            'Content-Disposition',
            'attachment; filename="ARVICA_Presentation.pdf"'
          );
          res.setHeader('Cache-Control', 'no-store');
          res.end(Buffer.from(bytes));
        } catch (err) {
          console.error('[pdf-export]', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'PDF export failed',
            })
          );
        }
      });
    },
  };
}
