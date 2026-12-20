const http = require('http');
const { PORT } = require('./config');
const { route } = require('./router');
const { HttpError, sendJson } = require('./utils');

function logRequest(req, res, startedAt) {
  const duration = Date.now() - startedAt;
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
  );
}

function sendError(res, err) {
  if (res.headersSent) {
    res.end();
    return;
  }

  if (err instanceof HttpError) {
    const error = { status: err.status, message: err.message };
    if (err.details) error.details = err.details;
    sendJson(res, err.status, { error }, err.headers);
    return;
  }

  console.error(err);
  sendJson(res, 500, { error: { status: 500, message: 'Internal server error' } });
}

const server = http.createServer(async (req, res) => {
  const startedAt = Date.now();
  res.on('finish', () => logRequest(req, res, startedAt));

  try {
    const url = new URL(req.url, 'http://localhost');
    await route(req, res, url);
  } catch (err) {
    sendError(res, err);
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
