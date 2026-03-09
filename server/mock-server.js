// Simple mock API server (no dependencies)
// Run: node server/mock-server.js
const http = require('http');
const url = require('url');

const PORT = 4000;

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'POST' && parsed.pathname === '/api/login') {
    const body = await parseBody(req);
    const { role, email, password, code } = body;

    // Simple mock credentials
    if (role === 'student') {
      // accept any email, password must be at least 6 chars
      if (typeof password === 'string' && password.length >= 6) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({ success: true, user: { uid: 'student-' + Date.now(), email, displayName: email.split('@')[0], role: 'student' } })
        );
        return;
      }
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Invalid student credentials' }));
      return;
    }

    if (role === 'teacher') {
      // require special code for first-time: TEACH-2026
      const verifiedKey = 'teacherVerified_' + email;
      // server does not store persistent verification; client handles localStorage. Accept any password >=6
      if (typeof password === 'string' && password.length >= 6) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({ success: true, user: { uid: 'teacher-' + Date.now(), email, displayName: email.split('@')[0], role: 'teacher' } })
        );
        return;
      }
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Invalid teacher credentials' }));
      return;
    }

    if (role === 'principal' || role === 'admin') {
      // principal handled locally; reject here
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Principal login is local only' }));
      return;
    }

    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: false, message: 'Unknown role' }));
    return;
  }

  if (req.method === 'GET' && parsed.pathname === '/api/dashboard') {
    // return some mock dashboard data
    const role = parsed.query.role || 'student';
    const data = {
      student: {
        name: 'Rahul Kumar',
        rollNo: '2026001',
        class: '10-A',
        attendance: 92,
        feesPaid: 45000,
        feesTotal: 50000,
      },
      teacher: {
        totalStudents: 120,
        class: '10-A',
        notices: [{ id: 1, title: 'Staff Meeting', date: '2026-02-15' }],
      },
      admin: {
        totalStudents: 480,
        totalTeachers: 34,
        feesCollected: 200000,
      },
    };
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: data[role] || data.student }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: false, message: 'Not found' }));
});

server.listen(PORT, () => {
  console.log('Mock API server running on http://localhost:' + PORT);
});
