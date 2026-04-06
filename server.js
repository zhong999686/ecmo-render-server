const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 10000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('ECMO WebSocket relay server is running');
});

const wss = new WebSocket.Server({ server });

wss.on('connection', function connection(ws) {
  console.log('client connected');

  ws.on('message', function incoming(message) {
    const text = message.toString();
    console.log('received:', text);

    // 广播给所有连接上的客户端
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(text);
      }
    });
  });

  ws.on('close', () => {
    console.log('client disconnected');
  });

  ws.on('error', (err) => {
    console.error('ws error:', err);
  });

  ws.send(JSON.stringify({
    type: 'system',
    message: 'connected'
  }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`server listening on ${PORT}`);
});