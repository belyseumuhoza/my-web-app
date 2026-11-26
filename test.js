const assert = require('assert');
const http = require('http');
const server = require('./index');

server.listen(0, () => {
  const port = server.address().port;
  http.get(`http://127.0.0.1:${port}/`, (res) => {
    let data = '';
    res.on('data', (chunk) => (data += chunk));
    res.on('end', () => {
      assert.strictEqual(res.statusCode, 200);
      assert.ok(data.includes('Goodbye'));
      console.log('All tests passed');
      server.close();
    });
  });
});
