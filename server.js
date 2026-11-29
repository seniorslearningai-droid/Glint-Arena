// Serves Glint Arena at http://localhost:8792 (only on this computer).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8792;
const file = path.join(__dirname, 'index.html');

http.createServer((req, res) => {
  if (req.url === '/' || req.url.startsWith('/?') || req.url === '/index.html') {
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(500); res.end('Could not read index.html'); return; }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end(data);
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Glint Arena running at http://localhost:${PORT}`));
