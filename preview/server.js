const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3456;
const ROOT_DIR = path.resolve(__dirname, '..');
const PREVIEW_HTML = path.join(__dirname, 'index.html');
const IGNORED_DIRS = new Set(['preview', 'node_modules', '.git', '.vscode']);

const clients = new Set();
const themeWatchers = new Map();

function listThemes() {
  try {
    const entries = fs.readdirSync(ROOT_DIR, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isDirectory()) return false;
        if (entry.name.startsWith('.') || IGNORED_DIRS.has(entry.name)) return false;
        const dirPath = path.join(ROOT_DIR, entry.name);
        return (
          fs.existsSync(path.join(dirPath, 'index.html')) &&
          (fs.existsSync(path.join(dirPath, 'style.css')) || fs.existsSync(path.join(dirPath, 'stlye.css')))
        );
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));
  } catch (_) {
    return [];
  }
}

function resolveThemeName(requested) {
  const themes = listThemes();
  if (requested && themes.includes(requested)) return requested;
  if (themes.includes('chatbox-right')) return 'chatbox-right';
  return themes[0] || 'chatbox-right';
}

function resolveCssPath(themeDir) {
  const standardPath = path.join(themeDir, 'style.css');
  const legacyPath = path.join(themeDir, 'stlye.css');
  if (fs.existsSync(standardPath)) return standardPath;
  if (fs.existsSync(legacyPath)) return legacyPath;
  return standardPath;
}

function safeRead(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (_) {
    return '';
  }
}

function getBundle(requestedTheme) {
  const themes = listThemes();
  const theme = resolveThemeName(requestedTheme);
  const themeDir = path.join(ROOT_DIR, theme);
  const cssPath = resolveCssPath(themeDir);

  return {
    theme,
    themes,
    html: safeRead(path.join(themeDir, 'index.html')),
    css: safeRead(cssPath),
    cssFile: path.basename(cssPath),
    js: safeRead(path.join(themeDir, 'main.js')),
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

function syncThemeWatchers() {
  const themes = listThemes();
  const activeSet = new Set(themes);

  // Remove stale watchers
  for (const [themeName, watcher] of themeWatchers.entries()) {
    if (!activeSet.has(themeName)) {
      try { watcher.close(); } catch (_) {}
      themeWatchers.delete(themeName);
    }
  }

  // Add watchers for new/existing theme folders
  for (const themeName of themes) {
    if (themeWatchers.has(themeName)) continue;
    const themeDir = path.join(ROOT_DIR, themeName);
    let debounceTimer = null;
    const pendingFiles = new Set();

    try {
      const watcher = fs.watch(themeDir, { persistent: true }, (_eventType, filename) => {
        if (filename) pendingFiles.add(filename);
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const changed = Array.from(pendingFiles);
          pendingFiles.clear();
          broadcast({ type: 'update', theme: themeName, changed, timestamp: Date.now() });
        }, 80);
      });
      themeWatchers.set(themeName, watcher);
    } catch (_) {}
  }
}

syncThemeWatchers();

let rootTimer = null;
if (fs.existsSync(ROOT_DIR)) {
  fs.watch(ROOT_DIR, { persistent: true }, () => {
    clearTimeout(rootTimer);
    rootTimer = setTimeout(() => {
      syncThemeWatchers();
      broadcast({ type: 'themes-changed', themes: listThemes(), timestamp: Date.now() });
    }, 150);
  });
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const urlPath = parsedUrl.pathname;

  if (urlPath === '/' || urlPath === '/index.html') {
    const html = safeRead(PREVIEW_HTML);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
    return;
  }

  if (urlPath === '/api/themes') {
    const themes = listThemes();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ themes, defaultTheme: resolveThemeName() }));
    return;
  }

  if (urlPath === '/api/bundle') {
    const requestedTheme = parsedUrl.searchParams.get('theme') || '';
    const bundle = getBundle(requestedTheme);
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
    res.write(`data: ${JSON.stringify({ type: 'connected', themes: listThemes(), timestamp: Date.now() })}\n\n`);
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
  console.log(`Detected themes: ${listThemes().join(', ') || '(none)'}`);
});
