const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3456;
const ROOT_DIR = path.resolve(__dirname, '..');
const CHATBOX_DIR = path.join(ROOT_DIR, 'chatbox-right');
const PREVIEW_HTML = path.join(__dirname, 'index.html');

const clients = new Set();

function resolveCssPath() {
  const standardPath = path.join(CHATBOX_DIR, 'style.css');
  const legacyPath = path.join(CHATBOX_DIR, 'stlye.css');
  if (fs.existsSync(standardPath)) return standardPath;
  if (fs.existsSync(legacyPath)) return legacyPath;
  return standardPath;
}

function safeRead(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    return '';
  }
}

function getBundle() {
  const cssPath = resolveCssPath();
  return {
    html: safeRead(path.join(CHATBOX_DIR, 'index.html')),
    css: safeRead(cssPath),
    cssFile: path.basename(cssPath),
    js: safeRead(path.join(CHATBOX_DIR, 'main.js')),
    timestamp: Date.now()
  };
}

function broadcast(payload) {
  const data = `data: ${JSON.stringify(payload)}\n\n`;
  for (const res of clients) {
    try {
      res.write(data);
    } catch (_) {
      clients.delete(res);
    }
  }
}

// Watch chatbox-right with a short debounce for Windows editor save bursts
let debounceTimer = null;
const pendingFiles = new Set();

if (fs.existsSync(CHATBOX_DIR)) {
  fs.watch(CHATBOX_DIR, { persistent: true }, (_eventType, filename) => {
    if (filename) pendingFiles.add(filename);
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const changed = Array.from(pendingFiles);
      pendingFiles.clear();
      broadcast({ type: 'update', changed, timestamp: Date.now() });
    }, 80);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/' || urlPath === '/index.html') {
    const html = safeRead(PREVIEW_HTML);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
    return;
  }

  if (urlPath === '/api/bundle') {
    const bundle = getBundle();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(bundle));
    return;
  }

  if (urlPath === '/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive'
    });
    res.write(`data: ${JSON.stringify({ type: 'connected', timestamp: Date.now() })}\n\n`);
    clients.add(res);
    req.on('close', () => {
      clients.delete(res);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(PORT, 'localhost', () => {
  console.log(`Streamlabs Chatbox Live Preview running at http://localhost:${PORT}`);
  console.log(`Watching: ${CHATBOX_DIR}`);
});
