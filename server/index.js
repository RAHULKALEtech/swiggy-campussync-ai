/**
 * Optional Zero-Dependency Node.js Demo API Server for Swiggy CampusSync AI
 * Run with: npm run server
 * Serves mock REST endpoints on http://localhost:4000 for demonstrations
 * that prefer an external API boundary alongside the frontend app.
 */
import http from 'node:http';

const PORT = process.env.PORT || 4000;

const healthPayload = {
  service: 'swiggy-campussync-ai-demo-api',
  status: 'ok',
  mode: 'SIMULATED_DEMO',
  swiggyMcpConnected: false,
  note: 'Demonstration server only. No live Swiggy backend or payment APIs are called.',
  timestamp: new Date().toISOString(),
};

let demoSquadLogs = [
  { code: '48291', name: 'CSE Lab Lunch Squad', members: 3, hub: 'CSE Department', status: 'OPEN' },
  { code: '73105', name: 'Hostel Block Midnight Cravings', members: 4, hub: 'Hostel Entrance', status: 'PREPARING' },
  { code: '90412', name: 'Library Study Fuel Crew', members: 3, hub: 'Library', status: 'PACKED' },
];

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/api/health' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(healthPayload));
    return;
  }

  if (req.url === '/api/squads' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ mode: 'SIMULATED_DEMO', squads: demoSquadLogs }));
    return;
  }

  if (req.url === '/api/squads' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const entry = {
          code: String(parsed.code || Math.floor(10000 + Math.random() * 90000)),
          name: String(parsed.name || 'New Campus Squad'),
          members: Number(parsed.members || 1),
          hub: String(parsed.hub || 'Main Gate'),
          status: String(parsed.status || 'OPEN'),
        };
        demoSquadLogs = [entry, ...demoSquadLogs];
        res.writeHead(201);
        res.end(JSON.stringify({ ok: true, squad: entry }));
      } catch {
        res.writeHead(400);
        res.end(JSON.stringify({ ok: false, error: 'Invalid JSON payload' }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found', endpoints: ['/api/health', '/api/squads'] }));
});

server.listen(PORT, () => {
  console.log(`[CampusSync AI Demo API] Listening on http://localhost:${PORT} (mode: SIMULATED_DEMO)`);
});
