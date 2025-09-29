// server.js
// Minimal server to run Next.js in production on a Node.js process
// Binds to process.env.PORT so cPanel can provide the port dynamically.
const http = require('http');
const next = require('next');

const port = parseInt(process.env.PORT, 10) || 3000;
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = http.createServer((req, res) => {
    handle(req, res);
  });

  server.listen(port, '0.0.0.0', err => {
    if (err) {
      console.error('Server failed to start:', err);
      process.exit(1);
    }
    console.log('Next.js server listening on port', port);
  });
}).catch(err => {
  console.error('Error preparing Next.js app:', err);
  process.exit(1);
});
