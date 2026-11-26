const http = require('http');
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  if (req.url === '/about') {
    res.end('About Page');
  } else if (req.url === '/login') {
    res.end('Login page - user authentication feature');
  } else {
    res.end('Hello, this is a basic web app!');
  }
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log('Hello, this is a basic web app!');
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = server;
