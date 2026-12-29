const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 4179);
const HOST = process.env.HOST || '127.0.0.1';
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};
const ALLOWED_FILES = new Set([
  'index.html', 'styles.css', 'app.js', 'sw.js', 'questions.js', 'questions-extra.js',
  'questions-new.js', 'questions-coverage.js', 'questions-mysql.js', 'knowledge.js', 'knowledge.md', 'python-questions.js', 'python-practice.js'
]);
const SECURITY_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'none'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"
};

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method not allowed');
    return;
  }
  try {
    const requestUrl = new URL(req.url, `http://127.0.0.1:${PORT}`);
    const pathname = decodeURIComponent(requestUrl.pathname);
    const basename = path.basename(pathname === '/' ? 'index.html' : pathname);
    if (!ALLOWED_FILES.has(basename)) {
      res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const filename = path.join(ROOT, basename);
    const content = await fs.promises.readFile(filename);
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': MIME[path.extname(filename)] || 'application/octet-stream'
    });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (error) {
    const status = error.code === 'ENOENT' ? 404 : 500;
    console.error('Local file request failed:', error.message);
    res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(status === 404 ? 'Not found' : 'Local service error');
  }
});

server.on('error', error => {
  console.error(`鏈湴鏈嶅姟鍚姩澶辫触锛?{error.message}`);
  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log(`娴嬪鏈満鍦板潃锛歨ttp://127.0.0.1:${PORT}`);
  if (HOST === '0.0.0.0') {
    const os = require('node:os');
    for (const entries of Object.values(os.networkInterfaces())) {
      for (const item of entries || []) {
        if (item.family === 'IPv4' && !item.internal) console.log(`鎵嬫満鍙闂細http://${item.address}:${PORT}`);
      }
    }
    console.log(`Connect your phone to the same trusted Wi-Fi network to access the site.`);
  }
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}





